// Export CSV des sous-tâches (tous les descendants) d'une tâche ou d'un projet
// (une tâche racine est un « projet »). Garde d'accès AVANT toute lecture :
// l'utilisateur doit être membre de l'espace ET avoir accès au projet racine.
import { prisma } from "@/lib/prisma";
import { requireUser, getMembership } from "@/lib/auth/dal";
import { canAccessTask } from "@/lib/access";
import { getDictionary } from "@/lib/i18n/server";
import { buildTaskIndex, getNodeDepth, type RawTask, ASSIGNEE_SELECT } from "@/lib/task-tree";
import { getUserOrder } from "@/lib/task-order";
import { flattenTasksWithDepth, tasksToCsv } from "@/lib/task-export";
import { csvDownloadResponse, slugify } from "@/lib/csv";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ taskId: string }> },
) {
  const user = await requireUser();
  const { taskId } = await params;

  const task = await prisma.task.findUnique({
    where: { id: taskId },
    select: { id: true, title: true, workspaceId: true },
  });
  if (!task) return new Response("Introuvable", { status: 404 });

  // Garde d'accès : membre de l'espace + accès au projet racine (confidentialité).
  if (!(await getMembership(user.id, task.workspaceId))) {
    return new Response("Accès refusé", { status: 403 });
  }
  if (!(await canAccessTask(user.id, task.id))) {
    return new Response("Accès refusé", { status: 403 });
  }

  // Toutes les tâches de l'espace, puis arbre + ordre d'affichage personnel.
  const allTasks = await prisma.task.findMany({
    where: { workspaceId: task.workspaceId },
    orderBy: [{ position: "asc" }, { createdAt: "asc" }],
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
  const { byId } = buildTaskIndex(allTasks as RawTask[], userOrder);

  // Descendants de la tâche (récursif, à plat, dans l'ordre d'affichage).
  // La tâche elle-même n'est pas incluse : on exporte « ses sous-tâches ».
  // Le niveau est ABSOLU depuis le projet racine : on calcule le niveau du nœud
  // exporté (racine = 1) puis on démarre ses enfants à niveau + 1. Partir de 1
  // donnerait un niveau relatif, faux dès que l'export part d'une sous-tâche.
  const node = byId.get(task.id);
  const nodeDepth = getNodeDepth(byId, task.id);
  const descendants = node
    ? flattenTasksWithDepth(node.children, nodeDepth + 1)
    : [];

  const t = await getDictionary();
  const csv = tasksToCsv(descendants, t);
  return csvDownloadResponse(csv, `getrida-${slugify(task.title)}`);
}
