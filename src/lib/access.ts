// Contrôle d'accès aux projets (tâches racine) et à leurs données.
//
// Règles (confidentialité stricte) :
//  - L'OWNER de l'espace garde un accès de plein droit à tous les projets
//    (secours anti-blocage : il peut toujours se rajouter comme admin de projet).
//  - Tout autre membre, y compris un ADMIN d'espace, accède à un projet
//    seulement s'il en est le créateur, s'il figure dans ProjectAccess, ou si le
//    projet est ouvert à tout l'espace (visibility WORKSPACE).
//  - Les sous-tâches et données héritent de l'accès de leur projet racine.
//  - Un membre désactivé (ou non-membre) n'a aucun accès.
import { prisma } from "@/lib/prisma";
import type { Prisma } from "@/generated/prisma/client";

type Role = "OWNER" | "ADMIN" | "MEMBER";

export function isAdminRole(role: Role | null | undefined): boolean {
  return role === "OWNER" || role === "ADMIN";
}

type ProjectAccessFields = {
  id: string;
  workspaceId: string;
  createdById: string;
  visibility: "WORKSPACE" | "RESTRICTED";
};

const PROJECT_ACCESS_SELECT = {
  id: true,
  parentId: true,
  workspaceId: true,
  createdById: true,
  visibility: true,
} as const;

type ProjectRow = {
  id: string;
  parentId: string | null;
  workspaceId: string;
  createdById: string;
  visibility: "WORKSPACE" | "RESTRICTED";
};

// Filtre Prisma des projets (tâches racine) visibles par un membre NON-admin.
// Pour un admin, renvoyer {} (tout visible). À combiner avec { parentId: null }.
export function nonAdminProjectVisibility(userId: string): Prisma.TaskWhereInput {
  return {
    OR: [
      { visibility: "WORKSPACE" },
      { createdById: userId },
      { access: { some: { userId } } },
    ],
  };
}

// Projet racine d'une tâche (remonte la hiérarchie des parents).
export async function getRootProject(taskId: string): Promise<ProjectAccessFields | null> {
  const first: ProjectRow | null = await prisma.task.findUnique({
    where: { id: taskId },
    select: PROJECT_ACCESS_SELECT,
  });
  if (!first) return null;

  let current: ProjectRow = first;
  let guard = 0;
  while (current.parentId && guard++ < 20) {
    const parent: ProjectRow | null = await prisma.task.findUnique({
      where: { id: current.parentId },
      select: PROJECT_ACCESS_SELECT,
    });
    if (!parent) break;
    current = parent;
  }

  return {
    id: current.id,
    workspaceId: current.workspaceId,
    createdById: current.createdById,
    visibility: current.visibility,
  };
}

// Un membre peut-il accéder à ce projet (tâche racine) ?
export async function canAccessProject(
  userId: string,
  project: ProjectAccessFields,
): Promise<boolean> {
  const membership = await prisma.membership.findFirst({
    where: { userId, workspaceId: project.workspaceId, deactivatedAt: null },
    select: { role: true },
  });
  if (!membership) return false;
  // Seul l'OWNER conserve un accès de plein droit (les ADMIN d'espace non).
  if (membership.role === "OWNER") return true;
  if (project.createdById === userId) return true;
  if (project.visibility === "WORKSPACE") return true;
  const entry = await prisma.projectAccess.findUnique({
    where: { taskId_userId: { taskId: project.id, userId } },
    select: { id: true },
  });
  return !!entry;
}

// Un membre peut-il accéder à cette tâche (ou sous-tâche) ? Contrôle le projet racine.
export async function canAccessTask(userId: string, taskId: string): Promise<boolean> {
  const root = await getRootProject(taskId);
  if (!root) return false;
  return canAccessProject(userId, root);
}

// Parmi un ensemble de tâches (projets ou sous-tâches, à n'importe quelle
// profondeur), renvoie celles auxquelles l'utilisateur a RÉELLEMENT accès, en
// résolvant le projet racine puis en appliquant les mêmes règles que
// `canAccessProject` (OWNER d'espace, créateur, visibilité WORKSPACE, entrée
// ProjectAccess). Conçu pour le filtrage à la lecture (discussions, événements) :
// l'accès est résolu EN BATCH (quelques requêtes, quel que soit le nombre de
// tâches) pour éviter tout N+1.
export async function filterAccessibleTaskIds(
  userId: string,
  taskIds: string[],
): Promise<Set<string>> {
  const unique = [...new Set(taskIds)];
  if (unique.length === 0) return new Set();

  // 1. Remonter la hiérarchie des parents par paliers groupés (BFS) pour
  //    déterminer la racine de chaque tâche candidate sans requête par tâche.
  const parentById = new Map<string, string | null>();
  let frontier = unique;
  let guard = 0;
  while (frontier.length && guard++ < 25) {
    const missing = frontier.filter((id) => !parentById.has(id));
    if (missing.length === 0) break;
    const rows = await prisma.task.findMany({
      where: { id: { in: missing } },
      select: { id: true, parentId: true },
    });
    for (const r of rows) parentById.set(r.id, r.parentId);
    frontier = rows
      .map((r) => r.parentId)
      .filter((p): p is string => !!p && !parentById.has(p));
  }

  const rootOf = (id: string): string | null => {
    let cur: string | undefined = id;
    let g = 0;
    while (cur && g++ < 25) {
      const parent = parentById.get(cur);
      if (parent === undefined) return null; // tâche (ou ancêtre) introuvable
      if (parent === null) return cur; // racine atteinte
      cur = parent;
    }
    return null;
  };

  const rootByTask = new Map<string, string>();
  const rootIds = new Set<string>();
  for (const id of unique) {
    const root = rootOf(id);
    if (root) {
      rootByTask.set(id, root);
      rootIds.add(root);
    }
  }
  if (rootIds.size === 0) return new Set();

  // 2. Charger les projets racine + l'éventuelle entrée d'accès de l'utilisateur,
  //    et ses rôles d'espace, en batch.
  const roots = await prisma.task.findMany({
    where: { id: { in: [...rootIds] } },
    select: {
      id: true,
      workspaceId: true,
      createdById: true,
      visibility: true,
      access: { where: { userId }, select: { id: true } },
    },
  });
  const workspaceIds = [...new Set(roots.map((r) => r.workspaceId))];
  const memberships = await prisma.membership.findMany({
    where: { userId, workspaceId: { in: workspaceIds }, deactivatedAt: null },
    select: { workspaceId: true, role: true },
  });
  const roleByWorkspace = new Map(memberships.map((m) => [m.workspaceId, m.role]));

  // 3. Projets racine réellement accessibles (même logique que canAccessProject).
  const accessibleRoots = new Set<string>();
  for (const root of roots) {
    const role = roleByWorkspace.get(root.workspaceId);
    if (!role) continue; // non-membre ou membre désactivé
    if (
      role === "OWNER" ||
      root.createdById === userId ||
      root.visibility === "WORKSPACE" ||
      root.access.length > 0
    ) {
      accessibleRoots.add(root.id);
    }
  }

  // 4. Tâches candidates dont la racine est accessible.
  const result = new Set<string>();
  for (const [taskId, rootId] of rootByTask) {
    if (accessibleRoots.has(rootId)) result.add(taskId);
  }
  return result;
}

// Parmi un ensemble d'utilisateurs, renvoie ceux qui ont RÉELLEMENT accès à UNE
// tâche donnée (via son projet racine), en appliquant les mêmes règles que
// `canAccessProject`. Pensé pour la résolution de destinataires de notifications
// (une activité porte sur une tâche, plusieurs destinataires) : l'accès est
// résolu EN BATCH pour l'ensemble des utilisateurs, sans requête par destinataire.
export async function filterUsersWithTaskAccess(
  taskId: string,
  userIds: string[],
): Promise<Set<string>> {
  const unique = [...new Set(userIds)];
  if (unique.length === 0) return new Set();

  const root = await getRootProject(taskId);
  if (!root) return new Set();

  const memberships = await prisma.membership.findMany({
    where: { userId: { in: unique }, workspaceId: root.workspaceId, deactivatedAt: null },
    select: { userId: true, role: true },
  });
  const roleByUser = new Map(memberships.map((m) => [m.userId, m.role]));

  // Entrées ProjectAccess utiles seulement si le projet est restreint.
  let accessUserIds = new Set<string>();
  if (root.visibility === "RESTRICTED") {
    const entries = await prisma.projectAccess.findMany({
      where: { taskId: root.id, userId: { in: unique } },
      select: { userId: true },
    });
    accessUserIds = new Set(entries.map((e) => e.userId));
  }

  const result = new Set<string>();
  for (const userId of unique) {
    const role = roleByUser.get(userId);
    if (!role) continue; // non-membre ou membre désactivé
    if (
      role === "OWNER" ||
      root.createdById === userId ||
      root.visibility === "WORKSPACE" ||
      accessUserIds.has(userId)
    ) {
      result.add(userId);
    }
  }
  return result;
}

// Peut-il GÉRER les membres d'un projet ? L'OWNER de l'espace (secours), ou un
// membre du projet ayant le rôle ADMIN (le créateur en fait partie).
export async function canManageProject(
  userId: string,
  project: ProjectAccessFields,
): Promise<boolean> {
  const membership = await prisma.membership.findFirst({
    where: { userId, workspaceId: project.workspaceId, deactivatedAt: null },
    select: { role: true },
  });
  if (!membership) return false;
  if (membership.role === "OWNER") return true;
  const entry = await prisma.projectAccess.findUnique({
    where: { taskId_userId: { taskId: project.id, userId } },
    select: { role: true },
  });
  return entry?.role === "ADMIN";
}
