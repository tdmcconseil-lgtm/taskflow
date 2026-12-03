// Recherche SERVEUR dans TOUT un espace : tous les projets racine VISIBLES par
// l'utilisateur + l'intégralité de leurs sous-arbres (profondeur complète).
//
// Périmètre (TEXTE uniquement) : titres + descriptions des tâches, discussions
// (Comment.body), décisions (Decision.content) et noms/liens de documents
// (Document.name/fileName/url — PAS le contenu des fichiers, cf. PR 3).
// Insensible à la casse ET aux accents. Résultats = extraits surlignables +
// lien profond direct vers l'élément. Même forme de résultat que la recherche
// tâche (/api/tasks/[taskId]/search).
//
// GARDE D'ACCÈS — différence clé avec la recherche tâche : un espace contient
// PLUSIEURS projets racine à visibilités différentes. On calcule d'abord les
// RACINES VISIBLES (OWNER = toutes ; sinon nonAdminProjectVisibility), puis on
// restreint tout le périmètre à ces racines + leurs descendants. Un projet
// restreint non visible — et tout son sous-arbre — n'est jamais parcouru, donc
// jamais renvoyé (pas de fuite inter-projets).
import { prisma } from "@/lib/prisma";
import { requireUser, getMembership } from "@/lib/auth/dal";
import { nonAdminProjectVisibility } from "@/lib/access";
import { fold, snippetAround, type Snippet } from "@/lib/search";

type Kind = "subtask" | "comment" | "decision" | "document";
type Tab = "sous" | "chat" | "decisions" | "docs";

type Hit = Snippet & {
  kind: Kind;
  // Tâche de rattachement (icône + titre affichés sur le résultat).
  taskId: string;
  taskTitle: string;
  isProject: boolean;
  // Onglet à ouvrir et élément à surligner (null pour une tâche : on ouvre
  // simplement sa fiche).
  tab: Tab | null;
  targetId: string | null;
};

const MAX_RESULTS = 60;

export async function GET(
  req: Request,
  { params }: { params: Promise<{ workspaceId: string }> },
) {
  const user = await requireUser();
  const { workspaceId } = await params;
  const q = (new URL(req.url).searchParams.get("q") ?? "").trim();

  // Garde d'accès : appartenance à l'espace obligatoire.
  const membership = await getMembership(user.id, workspaceId);
  if (!membership) return new Response("Accès refusé", { status: 403 });

  const needle = fold(q);
  if (!needle) return Response.json({ results: [] });

  // Toutes les tâches de l'espace (id/parent/titre/description).
  const allTasks = await prisma.task.findMany({
    where: { workspaceId },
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

  // Racines VISIBLES : l'OWNER voit tout ; sinon on ne garde que les projets
  // racine accessibles (ouverts à l'espace, créés par lui, ou via ProjectAccess).
  let visibleRootIds: string[];
  if (membership.role === "OWNER") {
    visibleRootIds = allTasks.filter((tk) => tk.parentId === null).map((tk) => tk.id);
  } else {
    const allowed = await prisma.task.findMany({
      where: { workspaceId, parentId: null, ...nonAdminProjectVisibility(user.id) },
      select: { id: true },
    });
    visibleRootIds = allowed.map((r) => r.id);
  }

  // Périmètre = racines visibles + TOUS leurs descendants (parcours en largeur).
  // Les projets restreints non visibles et leurs sous-arbres en sont absents.
  const inScope = new Set<string>(visibleRootIds);
  const queue = [...visibleRootIds];
  while (queue.length) {
    const id = queue.shift()!;
    const kids = childrenByParent.get(id);
    if (!kids) continue;
    for (const k of kids) {
      if (inScope.has(k.id)) continue;
      inScope.add(k.id);
      queue.push(k.id);
    }
  }
  const scopeIds = [...inScope];
  const taskInfo = (id: string) => {
    const tk = byId.get(id);
    return tk ? { title: tk.title, isProject: tk.parentId === null } : null;
  };

  const results: Hit[] = [];

  // 1) Tâches (projets + sous-tâches) du périmètre visible — titre ou description.
  for (const id of scopeIds) {
    const tk = byId.get(id);
    if (!tk) continue;
    const s = snippetAround(tk.title, needle) ?? snippetAround(tk.description ?? "", needle);
    if (s) {
      results.push({
        kind: "subtask",
        taskId: tk.id,
        taskTitle: tk.title,
        isProject: tk.parentId === null,
        tab: null,
        targetId: null,
        ...s,
      });
    }
  }

  // 2) Discussions (Comment.body) attachées à une tâche du périmètre.
  const comments = await prisma.comment.findMany({
    where: { taskId: { in: scopeIds } },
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

  // 3) Décisions (Decision.content) attachées à une tâche du périmètre.
  const decisions = await prisma.decision.findMany({
    where: { taskId: { in: scopeIds } },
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

  // 4) Documents liés à une tâche du périmètre — nom / nom de fichier / URL
  // (pas le contenu binaire). Dédupliqué par document.
  const links = await prisma.documentLink.findMany({
    where: { taskId: { in: scopeIds } },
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
