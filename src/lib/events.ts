import { prisma } from "@/lib/prisma";
import { filterAccessibleTaskIds } from "@/lib/access";
import { ASSIGNEE_SELECT, toAssigneeInfo, type AssigneeInfo, type RawTask } from "@/lib/task-tree";
import { describeActivity, aspectLabel, joinWithAnd } from "@/lib/activity-text";
import { tabForActivityType } from "@/lib/urls";
import type { Prisma, TaskActivityType } from "@/generated/prisma/client";
import type { TaskTab } from "@/lib/view";
import type { Dictionary } from "@/lib/i18n/dictionaries/fr";
import type { SortState } from "@/lib/sort";

type ActorInfo = NonNullable<RawTask["assignee"]>;

type EventRow = {
  id: string;
  type: TaskActivityType;
  fromValue: string | null;
  toValue: string | null;
  targetName: string | null;
  targetId: string | null;
  groupId: string | null;
  createdAt: Date;
  actor: ActorInfo;
  task: { id: string; title: string; workspace: { name: string } };
};

export type EventGroup = {
  key: string;
  actor: AssigneeInfo;
  actorName: string;
  task: { id: string; title: string; workspace: string };
  createdAt: Date;
  summary: string;
  unread: boolean;
  // Ciblage : onglet à ouvrir et élément exact à surligner sur la fiche de tâche.
  tab: TaskTab;
  targetId: string | null;
};

const EVENT_SELECT = {
  id: true,
  type: true,
  fromValue: true,
  toValue: true,
  targetName: true,
  targetId: true,
  groupId: true,
  createdAt: true,
  actor: { select: ASSIGNEE_SELECT },
  task: { select: { id: true, title: true, workspace: { select: { name: true } } } },
} as const;

type VisibleTasks = { followed: string[]; mentioned: string[] };

// Tâches dont l'utilisateur peut voir les événements : celles qu'il suit (★) et
// celles où il est mentionné, INTERSECTÉES avec ce à quoi il a réellement accès
// (projet racine + règles d'accès). Confidentialité : un suivi conservé après
// perte d'accès, ou une ancienne mention sur un projet devenu inaccessible, ne
// doivent plus faire apparaître d'événement. L'accès est résolu en batch.
async function visibleTaskIds(userId: string, workspaceId?: string): Promise<VisibleTasks> {
  const taskScope = workspaceId ? { task: { workspaceId } } : {};
  const [followRows, mentionRows] = await Promise.all([
    prisma.taskFollow.findMany({
      where: { userId, following: true, ...taskScope },
      select: { taskId: true },
    }),
    prisma.taskActivity.findMany({
      where: { targetUserId: userId, ...taskScope },
      select: { taskId: true },
      distinct: ["taskId"],
    }),
  ]);
  const followed = followRows.map((r) => r.taskId);
  const mentioned = mentionRows.map((r) => r.taskId);
  const accessible = await filterAccessibleTaskIds(userId, [...followed, ...mentioned]);
  return {
    followed: followed.filter((id) => accessible.has(id)),
    mentioned: mentioned.filter((id) => accessible.has(id)),
  };
}

// Un événement est visible s'il porte sur une tâche suivie (événement de tâche)
// ou s'il m'est adressé (mention) — dans les deux cas limité aux tâches dont
// l'accès projet m'est ouvert. `includeOwn` : inclure ou non mes propres actions
// (masquées par défaut).
function whereForUser(
  userId: string,
  vis: VisibleTasks,
  includeOwn: boolean,
  workspaceId?: string,
) {
  const base = {
    ...(workspaceId ? { task: { workspaceId } } : {}),
    OR: [
      { taskId: { in: vis.followed }, targetUserId: null },
      { targetUserId: userId, taskId: { in: vis.mentioned } },
    ],
  };
  return includeOwn ? base : { actorId: { not: userId }, ...base };
}

// Résumé d'un groupe d'événements (sans le nom de l'auteur), traduit.
function summarize(events: EventRow[], t: Dictionary): string {
  if (events.some((e) => e.type === "MENTIONED")) {
    return t.activity.mentionedYou;
  }
  if (events.length === 1) {
    return describeActivity(events[0], t);
  }
  // Plusieurs changements d'une même sauvegarde → une seule ligne.
  const aspects = events.map((e) => aspectLabel(e.type, t)).filter((x): x is string => !!x);
  if (aspects.length === 0) return t.activity.updatedTask;
  return `${t.activity.updatedTaskWith} ${joinWithAnd(aspects, t.activity.and)}`;
}

// Regroupe les événements partageant un groupId (sauvegarde multi-champs,
// commentaire + mentions) ; ceux sans groupId restent individuels.
function groupEvents(rows: EventRow[], readAt: Date | null, t: Dictionary): EventGroup[] {
  const map = new Map<string, EventRow[]>();
  const order: string[] = [];
  for (const r of rows) {
    const key = r.groupId ?? r.id;
    if (!map.has(key)) {
      map.set(key, []);
      order.push(key);
    }
    map.get(key)!.push(r);
  }
  return order.map((key) => {
    const evs = map.get(key)!;
    const createdAt = evs.reduce((max, e) => (e.createdAt > max ? e.createdAt : max), evs[0].createdAt);
    const head = evs[0];
    return {
      key,
      actor: toAssigneeInfo(head.actor)!,
      actorName: head.actor.name,
      task: { id: head.task.id, title: head.task.title, workspace: head.task.workspace.name },
      createdAt,
      summary: summarize(evs, t),
      unread: !readAt || createdAt > readAt,
      tab: tabForActivityType(head.type),
      targetId: head.targetId,
    };
  });
}

// Ordonnancement SQL du flux d'activité selon le critère de tri demandé. Les
// événements sont le flux d'activité (modèle TaskActivity) : ils n'ont qu'une
// date (celle de l'activité) et le titre de la tâche concernée.
//
// IMPORTANT : ce tri est poussé dans la requête, donc appliqué AVANT le `take`,
// pour que la fenêtre récupérée soit bien celle que le tri réclame. En triant en
// mémoire après un `take` figé sur « createdAt desc », « date ascendante » ou
// « titre » ne réordonnaient que les N activités les plus récentes, sans jamais
// faire remonter les vraies plus anciennes (résultat faux dès que l'espace
// dépasse la limite).
function activityOrderBy(
  sort: SortState,
): Prisma.TaskActivityOrderByWithRelationInput[] {
  if (sort.key === "titre") {
    // Tri par titre de la tâche concernée ; date en critère secondaire stable.
    return [{ task: { title: sort.dir } }, { createdAt: "desc" }];
  }
  return [{ createdAt: sort.dir }];
}

// Flux d'événements de l'utilisateur, groupé. Le tri demandé (date, du plus
// récent au plus ancien par défaut) détermine la fenêtre des `limit` activités
// récupérées. Le flux reste par nature plafonné à `limit` éléments, quel que
// soit le tri.
export async function getEventFeed(
  userId: string,
  readAt: Date | null,
  t: Dictionary,
  includeOwn = false,
  limit = 100,
  workspaceId?: string,
  sort: SortState = { key: "date", dir: "desc" },
): Promise<EventGroup[]> {
  const vis = await visibleTaskIds(userId, workspaceId);
  const rows = await prisma.taskActivity.findMany({
    where: whereForUser(userId, vis, includeOwn, workspaceId),
    orderBy: activityOrderBy(sort),
    take: limit,
    select: EVENT_SELECT,
  });
  // Les lignes arrivent déjà dans l'ordre demandé ; le regroupement (par groupId)
  // peut légèrement décaler l'ordre au niveau des groupes, d'où ce tri final qui
  // réordonne les groupes selon le même critère, au sein de la fenêtre récupérée.
  const groups = groupEvents(rows as EventRow[], readAt, t);
  const dir = sort.dir === "asc" ? 1 : -1;
  groups.sort((a, b) => {
    switch (sort.key) {
      case "titre":
        return a.task.title.localeCompare(b.task.title) * dir;
      case "date":
      default:
        return (a.createdAt.getTime() - b.createdAt.getTime()) * dir;
    }
  });
  return groups;
}

// Nombre de lignes d'événements nouvelles depuis la dernière consultation.
// Le badge ne compte que ce que les autres ont fait (actions propres exclues).
export async function countNewEventGroups(userId: string, readAt: Date | null): Promise<number> {
  const vis = await visibleTaskIds(userId);
  const rows = await prisma.taskActivity.findMany({
    where: {
      ...whereForUser(userId, vis, false),
      ...(readAt ? { createdAt: { gt: readAt } } : {}),
    },
    orderBy: { createdAt: "desc" },
    take: 200,
    select: { id: true, groupId: true },
  });
  const keys = new Set(rows.map((r) => r.groupId ?? r.id));
  return keys.size;
}
