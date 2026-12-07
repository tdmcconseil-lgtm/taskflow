import { prisma } from "@/lib/prisma";
import { filterAccessibleTaskIds } from "@/lib/access";
import type { SortState } from "@/lib/sort";

export type DiscussionRow = {
  id: string;
  title: string;
  workspace: string;
  following: boolean;
  unread: boolean;
  // Date de création de la tâche (= de la discussion), pour le tri par création.
  createdAt: Date;
  // `preview` = corps du dernier message avec les tokens résolus en texte lisible
  // (@[id] → @Nom Prénom, $[id] → nom du document), pour l'aperçu de la liste.
  last: { createdAt: Date; body: string; preview: string; author: { name: string } };
};

// Tokens de mention : @[userId] (personne) et $[documentId] (document).
const TOKEN_RE = /([@$])\[([^\]]+)\]/g;

// Remplace les tokens d'un corps par du texte lisible (aperçu en clair, non
// cliquable — le rendu riche cliquable reste CommentBody côté fiche de tâche).
function resolvePreview(
  body: string,
  names: Map<string, string>,
  docNames: Map<string, string>,
): string {
  return body.replace(TOKEN_RE, (_full, sigil: string, id: string) =>
    sigil === "$" ? (docNames.get(id) ?? "document") : `@${names.get(id) ?? "inconnu"}`,
  );
}

// Discussions des tâches suivies (ou suivies par le passé), triées par message
// le plus récent. Filtrables par espace.
export async function getDiscussionRows(
  userId: string,
  workspaceId?: string,
  sort: SortState = { key: "activite", dir: "desc" },
): Promise<DiscussionRow[]> {
  const follows = await prisma.taskFollow.findMany({
    where: { userId, ...(workspaceId ? { task: { workspaceId } } : {}) },
    select: {
      following: true,
      lastReadAt: true,
      task: {
        select: {
          id: true,
          title: true,
          createdAt: true,
          workspace: { select: { name: true } },
          comments: {
            orderBy: { createdAt: "desc" },
            take: 1,
            select: { createdAt: true, body: true, author: { select: { name: true } } },
          },
        },
      },
    },
  });

  // Confidentialité : ne montrer que les discussions des tâches réellement
  // accessibles. Un ancien suivi (following=false) ou un suivi conservé après
  // perte d'accès au projet ne doit PAS exposer la discussion. Filtrage à la
  // lecture (on n'affiche pas le contenu inaccessible, sans désabonner).
  const accessible = await filterAccessibleTaskIds(
    userId,
    follows.map((f) => f.task.id),
  );

  const base = follows
    .filter((f) => f.task.comments.length > 0 && accessible.has(f.task.id))
    .map((f) => {
      const last = f.task.comments[0];
      const unread = f.following && (!f.lastReadAt || last.createdAt > f.lastReadAt);
      return {
        id: f.task.id,
        title: f.task.title,
        workspace: f.task.workspace.name,
        following: f.following,
        unread,
        createdAt: f.task.createdAt,
        last,
      };
    });

  // Résolution des tokens de mention/document référencés par les derniers
  // messages, en une passe groupée, pour afficher l'aperçu en clair.
  const userIds = new Set<string>();
  const docIds = new Set<string>();
  for (const r of base) {
    TOKEN_RE.lastIndex = 0;
    let m: RegExpExecArray | null;
    while ((m = TOKEN_RE.exec(r.last.body))) (m[1] === "$" ? docIds : userIds).add(m[2]);
  }
  const [users, docs] = await Promise.all([
    userIds.size
      ? prisma.user.findMany({ where: { id: { in: [...userIds] } }, select: { id: true, name: true } })
      : Promise.resolve([]),
    docIds.size
      ? prisma.document.findMany({ where: { id: { in: [...docIds] } }, select: { id: true, name: true } })
      : Promise.resolve([]),
  ]);
  const nameById = new Map(users.map((u) => [u.id, u.name]));
  const docNameById = new Map(docs.map((d) => [d.id, d.name]));

  const dir = sort.dir === "asc" ? 1 : -1;
  return base
    .map((r) => ({
      ...r,
      last: { ...r.last, preview: resolvePreview(r.last.body, nameById, docNameById) },
    }))
    .sort((a, b) => {
      switch (sort.key) {
        case "titre":
          return a.title.localeCompare(b.title) * dir;
        case "creation":
          return (a.createdAt.getTime() - b.createdAt.getTime()) * dir;
        case "activite":
        default:
          return (a.last.createdAt.getTime() - b.last.createdAt.getTime()) * dir;
      }
    });
}
