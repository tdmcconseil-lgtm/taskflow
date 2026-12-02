// Génération du CSV d'export des sous-tâches (fiche tâche, projet ou espace).
//
// 5 colonnes, dans cet ordre : Nom · Importance (priorité) · Date de fin
// (échéance) · Responsable (assigné) · Statut. En-têtes et libellés de priorité
// / statut sont pris dans le dictionnaire de la langue de l'utilisateur. La
// hiérarchie est aplatie dans l'ordre d'affichage déjà porté par `children`
// (ordre personnel appliqué par buildTaskIndex).
import type { TaskNode } from "@/lib/task-tree";
import type { Dictionary } from "@/lib/i18n/dictionaries/fr";
import { buildCsv } from "@/lib/csv";

// Date d'échéance au format ISO AAAA-MM-JJ (cellule vide si pas d'échéance).
// Cohérent avec le formulaire d'édition (dueDate.toISOString().slice(0, 10)).
function isoDate(date: Date | null): string {
  return date ? date.toISOString().slice(0, 10) : "";
}

// Aplatit un ou plusieurs sous-arbres en profondeur d'abord, en conservant
// l'ordre des `children` (déjà trié par buildTaskIndex).
export function flattenTasks(nodes: TaskNode[]): TaskNode[] {
  const out: TaskNode[] = [];
  const walk = (list: TaskNode[]) => {
    for (const node of list) {
      out.push(node);
      walk(node.children);
    }
  };
  walk(nodes);
  return out;
}

// Construit le texte CSV (BOM + « ; » + RFC 4180) pour une liste de tâches
// déjà aplatie et ordonnée.
export function tasksToCsv(tasks: TaskNode[], t: Dictionary): string {
  const header = [
    t.export.colName,
    t.export.colPriority,
    t.export.colDueDate,
    t.export.colAssignee,
    t.export.colStatus,
  ];
  const rows = tasks.map((task) => [
    task.title,
    t.priority[task.priority],
    isoDate(task.dueDate),
    task.assignee?.name ?? "",
    t.status[task.status],
  ]);
  return buildCsv([header, ...rows]);
}
