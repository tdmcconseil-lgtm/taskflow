// Export CSV de toutes les tâches d'un espace visibles par l'utilisateur
// (projets racine inclus + tous leurs descendants). Garde d'accès AVANT toute
// lecture : membre de l'espace ; les projets RESTRICTED non visibles sont
// filtrés (seul l'OWNER voit tout), avec tout leur sous-arbre.
import { prisma } from "@/lib/prisma";
import { requireUser, getMembership } from "@/lib/auth/dal";
import { nonAdminProjectVisibility } from "@/lib/access";
import { getDictionary } from "@/lib/i18n/server";
import { buildTaskIndex, type RawTask, ASSIGNEE_SELECT } from "@/lib/task-tree";
import { getUserOrder } from "@/lib/task-order";
import { flattenTasksWithDepth, tasksToCsv } from "@/lib/task-export";
import { csvDownloadResponse, slugify } from "@/lib/csv";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ workspaceId: string }> },
) {
  const user = await requireUser();
  const { workspaceId } = await params;

  // Garde d'accès : appartenance à l'espace obligatoire.
  const membership = await getMembership(user.id, workspaceId);
  if (!membership) return new Response("Accès refusé", { status: 403 });

  const workspace = await prisma.workspace.findUnique({
    where: { id: workspaceId },
    select: { id: true, name: true },
  });
  if (!workspace) return new Response("Introuvable", { status: 404 });

  // Toutes les tâches de l'espace, puis arbre + ordre d'affichage personnel.
  const allTasks = await prisma.task.findMany({
    where: { workspaceId },
    orderBy: [{ position: "asc" }, { createdAt: "desc" }],
    select: {
      id: true,
      title: true,
      description: true,
      status: true,
      priority: true,
      dueDate: true,
      parentId: true,
      assignee: { select: ASSIGNEE_SELECT },
    },
  });
  const userOrder = await getUserOrder(
    user.id,
    allTasks.map((rt) => rt.id),
  );
  const { roots } = buildTaskIndex(allTasks as RawTask[], userOrder);

  // Confidentialité : seul l'OWNER voit tous les projets ; sinon on ne garde que
  // les projets racine accessibles (ouverts à l'espace, créés par lui, ou via
  // ProjectAccess), ce qui exclut aussi leurs descendants.
  let visibleRoots = roots;
  if (membership.role !== "OWNER") {
    const allowed = await prisma.task.findMany({
      where: { workspaceId, parentId: null, ...nonAdminProjectVisibility(user.id) },
      select: { id: true },
    });
    const allowedIds = new Set(allowed.map((r) => r.id));
    visibleRoots = roots.filter((r) => allowedIds.has(r.id));
  }

  // Les racines visibles sont les projets = niveau absolu 1 ; la descente porte
  // 2, 3, etc.
  const tasks = flattenTasksWithDepth(visibleRoots, 1);

  const t = await getDictionary();
  const csv = tasksToCsv(tasks, t);
  return csvDownloadResponse(csv, `getrida-${slugify(workspace.name)}`);
}
