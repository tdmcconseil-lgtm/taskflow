// Génération du CSV d'export des sous-tâches (fiche tâche, projet ou espace).
//
// 6 colonnes, dans cet ordre : Nom · Niveau · Importance (priorité) · Date de
// fin (échéance) · Responsable (assigné) · Statut. En-têtes et libellés de
// priorité / statut sont pris dans le dictionnaire de la langue de
// l'utilisateur. La hiérarchie est aplatie dans l'ordre d'affichage déjà porté
// par `children` (ordre personnel appliqué par buildTaskIndex).
//
// Le « Niveau » est la profondeur ABSOLUE dans l'arbre depuis le projet racine
// (racine `parentId = null` = niveau 1), pas une profondeur relative au nœud
// exporté : c'est l'appelant qui fournit le niveau de départ (cf. routes).
import type { TaskNode } from "@/lib/task-tree";
import type { Dictionary } from "@/lib/i18n/dictionaries/fr";
import { buildCsv } from "@/lib/csv";

// Une tâche aplatie avec son niveau absolu dans l'arbre (1 = projet racine).
export type FlatTask = { node: TaskNode; level: number };

// Date d'échéance au format ISO AAAA-MM-JJ (cellule vide si pas d'échéance).
// Cohérent avec le formulaire d'édition (dueDate.toISOString().slice(0, 10)).
function isoDate(date: Date | null): string {
  return date ? date.toISOString().slice(0, 10) : "";
}

// Aplatit un ou plusieurs sous-arbres en profondeur d'abord, en conservant
// l'ordre des `children` (déjà trié par buildTaskIndex) et en portant le niveau
// absolu de chaque tâche. `startDepth` est le niveau des `nodes` reçus ; il
// augmente de 1 à chaque descente. L'appelant passe le niveau absolu correct
// (1 pour les projets racine ; niveau du nœud exporté + 1 pour ses enfants).
export function flattenTasksWithDepth(
  nodes: TaskNode[],
  startDepth: number,
): FlatTask[] {
  const out: FlatTask[] = [];
  const walk = (list: TaskNode[], level: number) => {
    for (const node of list) {
      out.push({ node, level });
      walk(node.children, level + 1);
    }
  };
  walk(nodes, startDepth);
  return out;
}

// Construit le texte CSV (BOM + « ; » + RFC 4180) pour une liste de tâches
// déjà aplatie et ordonnée, chacune portant son niveau absolu.
export function tasksToCsv(tasks: FlatTask[], t: Dictionary): string {
  const header = [
    t.export.colName,
    t.export.colLevel,
    t.export.colPriority,
    t.export.colDueDate,
    t.export.colAssignee,
    t.export.colStatus,
  ];
  const rows = tasks.map(({ node, level }) => [
    node.title,
    String(level),
    t.priority[node.priority],
    isoDate(node.dueDate),
    node.assignee?.name ?? "",
    t.status[node.status],
  ]);
  return buildCsv([header, ...rows]);
}
