// Recherche SERVEUR récursive dans une tâche et tout son sous-arbre.
//
// Périmètre (TEXTE uniquement) : titres + descriptions des sous-tâches,
// discussions (Comment.body), décisions (Decision.content) et noms/liens de
// documents (Document.name/fileName/url — PAS le contenu des fichiers, cf. PR 3).
// Insensible à la casse ET aux accents. Résultats = extraits surlignables +
// lien profond direct vers l'élément.
//
// Garde d'accès AVANT toute lecture : membre de l'espace + accès au projet
// racine. La visibilité est portée par la racine et héritée → tout le sous-arbre
// partage le même accès (pas de fuite interne).
import { prisma } from "@/lib/prisma";
import { requireUser, getMembership } from "@/lib/auth/dal";
import { canAccessTask } from "@/lib/access";
import { fold, snippetAround, type Snippet } from "@/lib/search";

type Kind = "subtask" | "comment" | "decision" | "document";
type Tab = "sous" | "chat" | "decisions" | "docs";

type Hit = Snippet & {
  kind: Kind;
  // Tâche de rattachement (icône + titre affichés sur le résultat).
  taskId: string;
  taskTitle: string;
  isProject: boolean;
  // Onglet à ouvrir et élément à surligner (null pour une sous-tâche : on ouvre
  // simplement sa fiche).
  tab: Tab | null;
  targetId: string | null;
};

const MAX_RESULTS = 60;

export async function GET(
  req: Request,
  { params }: { params: Promise<{ taskId: string }> },
) {
  const user = await requireUser();
  const { taskId } = await params;
  const q = (new URL(req.url).searchParams.get("q") ?? "").trim();

  const task = await prisma.task.findUnique({
    where: { id: taskId },
    select: { id: true, workspaceId: true },
  });
  if (!task) return new Response("Introuvable", { status: 404 });
  if (!(await getMembership(user.id, task.workspaceId))) {
    return new Response("Accès refusé", { status: 403 });
  }
  if (!(await canAccessTask(user.id, task.id))) {
    return new Response("Accès refusé", { status: 403 });
  }

  const needle = fold(q);
  if (!needle) return Response.json({ results: [] });

  // Toutes les tâches de l'espace (id/parent/titre/description), puis sous-arbre
  // de la tâche courante par parcours en largeur. On ne cherche QUE les
  // descendants ; les autres projets de l'espace ne sont jamais parcourus.
  const allTasks = await prisma.task.findMany({
    where: { workspaceId: task.workspaceId },
    select: { id: true, title: true, description: true, parentId: true },
  });
  const byId = new Map(allTasks.map((tk) => [tk.id, tk]));
  const childrenByParent = new Map<string, typeof allTasks>();
  for (const tk of allTasks) {
    if (!tk.parentId) continue;
    const arr = childrenByParent.get(tk.parentId) ?? [];
    arr.push(tk);
    childrenByParent.set(tk.parentId, arr);
  }
  const descendants: typeof allTasks = [];
  const queue = [...(childrenByParent.get(task.id) ?? [])];
  while (queue.length) {
    const n = queue.shift()!;
    descendants.push(n);
    const kids = childrenByParent.get(n.id);
    if (kids) queue.push(...kids);
  }
  // Sous-arbre = tâche courante + descendants (pour discussions/décisions/docs
  // attachés à la tâche elle-même ou à une sous-tâche).
  const subtreeIds = [task.id, ...descendants.map((d) => d.id)];
  const taskInfo = (id: string) => {
    const tk = byId.get(id);
    return tk ? { title: tk.title, isProject: tk.parentId === null } : null;
  };

  const results: Hit[] = [];

  // 1) Sous-tâches (descendants) — titre ou description.
  for (const n of descendants) {
    const s = snippetAround(n.title, needle) ?? snippetAround(n.description ?? "", needle);
    if (s) {
      results.push({
        kind: "subtask",
        taskId: n.id,
        taskTitle: n.title,
        isProject: n.parentId === null,
        tab: null,
        targetId: null,
        ...s,
      });
    }
  }

  // 2) Discussions (Comment.body).
  const comments = await prisma.comment.findMany({
    where: { taskId: { in: subtreeIds } },
    select: { id: true, body: true, taskId: true },
    orderBy: { createdAt: "desc" },
  });
  for (const c of comments) {
    const s = snippetAround(c.body, needle);
    const info = taskInfo(c.taskId);
    if (s && info) {
      results.push({
        kind: "comment",
        taskId: c.taskId,
        taskTitle: info.title,
        isProject: info.isProject,
        tab: "chat",
        targetId: c.id,
        ...s,
      });
    }
  }

  // 3) Décisions (Decision.content).
  const decisions = await prisma.decision.findMany({
    where: { taskId: { in: subtreeIds } },
    select: { id: true, content: true, taskId: true },
    orderBy: { createdAt: "desc" },
  });
  for (const d of decisions) {
    const s = snippetAround(d.content, needle);
    const info = taskInfo(d.taskId);
    if (s && info) {
      results.push({
        kind: "decision",
        taskId: d.taskId,
        taskTitle: info.title,
        isProject: info.isProject,
        tab: "decisions",
        targetId: d.id,
        ...s,
      });
    }
  }

  // 4) Documents liés à une tâche du sous-arbre — nom / nom de fichier / URL
  // (pas le contenu binaire). Dédupliqué par document.
  const links = await prisma.documentLink.findMany({
    where: { taskId: { in: subtreeIds } },
    select: {
      taskId: true,
      document: { select: { id: true, name: true, fileName: true, url: true } },
    },
  });
  const seenDoc = new Set<string>();
  for (const l of links) {
    const doc = l.document;
    if (seenDoc.has(doc.id)) continue;
    const s =
      snippetAround(doc.name, needle) ??
      snippetAround(doc.fileName ?? "", needle) ??
      snippetAround(doc.url ?? "", needle);
    const info = taskInfo(l.taskId);
    if (s && info) {
      seenDoc.add(doc.id);
      results.push({
        kind: "document",
        taskId: l.taskId,
        taskTitle: info.title,
        isProject: info.isProject,
        tab: "docs",
        targetId: doc.id,
        ...s,
      });
    }
  }

  return Response.json({ results: results.slice(0, MAX_RESULTS) });
}
