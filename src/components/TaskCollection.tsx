"use client";

import { useState } from "react";
import Link from "next/link";
import { KanbanBoard, type BoardTask } from "@/components/KanbanBoard";
import { TaskRow } from "@/components/TaskRow";
import { ReorderableSubtasks, type SubtaskItem } from "@/components/ReorderableSubtasks";
import { HierarchyEditor, type HierarchyScope } from "@/components/HierarchyEditor";
import { TypeIcon } from "@/components/TypeIcon";
import { HintBubble } from "@/components/HintBubble";
import { setTaskView, setStructureDepth } from "@/lib/actions/view";
import { STRUCTURE_DEPTH_CHOICES, type StructureDepth } from "@/lib/structure-depth";
import type { HintAnchor } from "@/lib/discovery";
import type { TaskNode } from "@/lib/task-tree";
import { STATUS_ORDER, formatDate, isOverdue } from "@/lib/labels";
import { useT, useLocale } from "@/lib/i18n/context";

// Pas d'indentation (px) par niveau dans la vue Structure.
const STRUCTURE_INDENT_PX = 20;

// Présentation d'une collection de tâches (les « projets » d'un espace, ou les
// sous-tâches d'une tâche) avec bascule Tableau / Liste / Arborescence / Structure — comme
// l'ancienne page projet. `roots` sont les tâches de 1er niveau de cette collection.
export function TaskCollection({
  roots,
  view,
  structureDepth,
  toggleBase,
  newTaskHref,
  newTaskLabel,
  emptyLabel,
  workspaceId,
  reorderScope,
  canPromoteToProject,
  manageableProjectIds,
  followedIds,
  newHint,
}: {
  roots: TaskNode[];
  view: "liste" | "tableau" | "arborescence" | "structure";
  // Profondeur mémorisée de la vue Structure (cookie tf_niveaux).
  structureDepth: StructureDepth;
  toggleBase: string;
  newTaskHref?: string | null;
  newTaskLabel?: string;
  emptyLabel: string;
  // Ancre d'aide « ? » du bouton de création (nouvelle-tache côté projets,
  // sous-tache côté fiche de tâche). Absente = pas de bulle sur ce bouton.
  newHint?: HintAnchor;
  // Espace de la collection (nécessaire pour réordonner les projets racine).
  workspaceId: string;
  // Si fourni, active le mode « édition de la hiérarchie » (réordonner, et pour
  // les sous-tâches remonter / rattacher). `parentId` null = projets racine.
  reorderScope?: HierarchyScope;
  // Sur un projet racine : l'utilisateur peut-il transformer une tâche de 1er
  // niveau en projet (admin du projet / OWNER d'espace) ? Débloque le bouton
  // « Remonter » dans ce cas précis (sinon il reste indisponible).
  canPromoteToProject?: boolean;
  // Sur une liste de PROJETS racine (espace) : identifiants des projets que
  // l'utilisateur ADMINISTRE. Active, par ligne, l'action « Rattacher à un
  // projet… » de l'éditeur de hiérarchie (gating par projet, cf. page espace).
  manageableProjectIds?: string[];
  // Identifiants des tâches auxquelles l'utilisateur est abonné (œil 👁).
  followedIds?: Set<string>;
}) {
  const t = useT();
  const locale = useLocale();
  const [editing, setEditing] = useState(false);

  // Bascule l'édition de hiérarchie.
  const toggleEditing = () => setEditing((v) => !v);

  // Lien d'export CSV des sous-tâches de cette collection. Le scope découle du
  // parent réordonné : null = tous les projets de l'espace, sinon les descendants
  // de la tâche (ou du projet) courante. Un simple <a download> suffit.
  const exportHref = reorderScope
    ? reorderScope.parentId === null
      ? `/api/workspaces/${workspaceId}/export`
      : `/api/tasks/${reorderScope.parentId}/export`
    : null;

  // Éléments de la fratrie au format liste (réutilisé par la vue Liste et par
  // l'éditeur de hiérarchie).
  const siblingItems = (): SubtaskItem[] =>
    roots.map((n) => ({
      id: n.id,
      title: n.title,
      description: n.description,
      status: n.status,
      priority: n.priority,
      assignee: n.assignee,
      due: formatDate(n.dueDate, locale),
      overdue: isOverdue(n.dueDate) && n.status !== "DONE",
      childCount: n.children.length,
      attachmentCount: n.attachmentCount,
      followed: followedIds?.has(n.id) ?? false,
    }));
  const boardTasks: BoardTask[] = roots.map((n) => ({
    id: n.id,
    title: n.title,
    isProject: n.parentId === null,
    description: n.description,
    priority: n.priority,
    status: n.status,
    assignee: n.assignee,
    due: formatDate(n.dueDate, locale),
    overdue: isOverdue(n.dueDate),
    subtaskCount: n.children.length,
  }));

  // Vue Structure : plafond d'AFFICHAGE À L'ÉCRAN fixé à 5 niveaux. Au-delà, la
  // hiérarchie reste accessible via l'export CSV (non plafonné — colonne
  // « Niveau »). L'ancienne valeur « tous » (cookie historique) est ramenée au
  // plafond ; le sélecteur n'offre plus que 1..5.
  const SCREEN_DEPTH_CAP = 5;
  const shownDepth =
    structureDepth === "tous" ? SCREEN_DEPTH_CAP : Math.min(structureDepth, SCREEN_DEPTH_CAP);

  // Arbre aplati en profondeur d'abord. L'ordre de `children` est déjà l'ordre
  // d'affichage personnel (buildTaskIndex) : on le conserve tel quel.
  // « N niveaux » = profondeurs 0..N-1.
  const structureRows: { node: TaskNode; depth: number }[] = [];
  if (view === "structure") {
    const walk = (nodes: TaskNode[], depth: number) => {
      if (depth >= shownDepth) return;
      for (const n of nodes) {
        structureRows.push({ node: n, depth });
        walk(n.children, depth + 1);
      }
    };
    walk(roots, 0);
  }

  // Pastille de compte pour la vue Arborescence : mise en avant si > 0, grisée à 0.
  const countBadge = (n: number) => (
    <span
      className={`inline-flex min-w-[1.75rem] justify-center rounded-full px-2 py-0.5 text-xs font-semibold ${
        n > 0
          ? "bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300"
          : "text-zinc-400 dark:text-zinc-500"
      }`}
    >
      {n}
    </span>
  );

  // Classe commune des boutons-icônes d'action (ghost, bordé).
  const iconBtn =
    "inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-300 text-zinc-600 transition hover:bg-zinc-100 hover:text-indigo-600 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800";

  // Classe commune des droplists (Vue / Niveaux affichés). `appearance-none`
  // masque la flèche native (coins droits sur Chrome/Windows) pour que le
  // `rounded-lg` s'applique ; un chevron custom est ajouté par-dessus.
  const selectClass =
    "appearance-none rounded-lg border border-zinc-300 bg-white py-1.5 pl-2.5 pr-8 text-sm font-medium text-zinc-800 transition hover:border-zinc-400 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100";

  // Chevron custom superposé au `<select>` (le select reste un vrai select
  // cliquable/clavier dessous — le chevron ne capte pas les clics).
  const selectChevron = (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="pointer-events-none absolute right-2 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400 dark:text-zinc-500"
    >
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );

  const canEditHierarchy = reorderScope && roots.length > 0;

  return (
    <div className="space-y-4">
      {/* Barre d'outils compacte — UNE SEULE LIGNE (hors édition) : à gauche la
          vue (+ « Niveaux affichés » si Structure), à droite les 3 actions en
          icônes (Exporter / Modifier la hiérarchie / Nouvelle tâche). La recherche
          vit sur la barre d'onglets, pas ici. En édition : bannière + « Terminé »
          (les autres contrôles masqués). */}
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        {editing ? (
          <>
            <span className="mr-auto inline-flex items-center gap-2 text-sm font-medium text-zinc-600 dark:text-zinc-300">
              <span aria-hidden>↕</span>
              {t.hierarchy.editingBanner}
            </span>
            <button
              type="button"
              onClick={toggleEditing}
              className="rounded-lg border border-indigo-300 bg-indigo-50 px-3 py-1.5 text-sm font-medium text-indigo-600 transition hover:bg-indigo-100 dark:border-indigo-700 dark:bg-indigo-950/40 dark:text-indigo-400 dark:hover:bg-indigo-950/60"
            >
              {t.hierarchy.editDone}
            </button>
          </>
        ) : (
          <>
            {/* GAUCHE — droplist « Vue » (4 modes) */}
            <span className="inline-flex items-center gap-1.5">
              <form action={setTaskView} className="inline-flex items-center gap-1.5">
                <input type="hidden" name="back" value={toggleBase} />
                <label htmlFor="tf-view" className="text-sm text-zinc-500 dark:text-zinc-400">
                  {t.task.viewLabel}
                </label>
                <span className="relative inline-flex">
                  <select
                    id="tf-view"
                    name="view"
                    defaultValue={view}
                    onChange={(e) => e.currentTarget.form?.requestSubmit()}
                    className={selectClass}
                  >
                    <option value="tableau">{t.task.viewBoard}</option>
                    <option value="liste">{t.task.viewList}</option>
                    <option value="arborescence">{t.task.viewTree}</option>
                    <option value="structure">{t.task.viewStructure}</option>
                  </select>
                  {selectChevron}
                </span>
              </form>
              <HintBubble anchor="vues" />
            </span>

            {/* GAUCHE — droplist « Niveaux affichés » (uniquement en Structure) */}
            {view === "structure" && (
              <form action={setStructureDepth} className="inline-flex items-center gap-1.5">
                <input type="hidden" name="back" value={toggleBase} />
                <label htmlFor="tf-depth" className="text-sm text-zinc-500 dark:text-zinc-400">
                  {t.task.structureDepthLabel}
                </label>
                <span className="relative inline-flex">
                  <select
                    id="tf-depth"
                    name="depth"
                    defaultValue={String(shownDepth)}
                    onChange={(e) => e.currentTarget.form?.requestSubmit()}
                    className={selectClass}
                  >
                    {STRUCTURE_DEPTH_CHOICES.map((n) => (
                      <option key={n} value={n}>
                        {n}
                      </option>
                    ))}
                  </select>
                  {selectChevron}
                </span>
              </form>
            )}

            {/* DROITE — 3 actions en icônes compactes (title + aria-label) */}
            <div className="ml-auto flex items-center gap-2">
              {exportHref && roots.length > 0 && (
                <a
                  href={exportHref}
                  download
                  title={t.export.button}
                  aria-label={t.export.button}
                  className={iconBtn}
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className="h-4 w-4"
                  >
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="7 10 12 15 17 10" />
                    <line x1="12" y1="15" x2="12" y2="3" />
                  </svg>
                </a>
              )}
              {canEditHierarchy && (
                <span className="inline-flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={toggleEditing}
                    aria-pressed={false}
                    title={t.hierarchy.editToggle}
                    aria-label={t.hierarchy.editToggle}
                    className={iconBtn}
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      className="h-4 w-4"
                    >
                      <rect x="9" y="3" width="6" height="5" rx="1" />
                      <rect x="3" y="16" width="6" height="5" rx="1" />
                      <rect x="15" y="16" width="6" height="5" rx="1" />
                      <path d="M12 8v3M6 16v-1.5a1.5 1.5 0 0 1 1.5-1.5h9a1.5 1.5 0 0 1 1.5 1.5V16" />
                    </svg>
                  </button>
                  <HintBubble anchor="reordonner" />
                </span>
              )}
              {newTaskHref && (
                <span className="inline-flex items-center gap-1.5">
                  <Link
                    href={newTaskHref}
                    title={newTaskLabel}
                    aria-label={newTaskLabel}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-600 text-white transition hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-1 dark:focus:ring-offset-zinc-900"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2.5}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      className="h-4 w-4"
                    >
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </Link>
                  {newHint && <HintBubble anchor={newHint} placement="left" />}
                </span>
              )}
            </div>
          </>
        )}
      </div>

      {roots.length === 0 ? (
        <p className="rounded-xl border border-dashed border-zinc-300 p-8 text-center text-sm text-zinc-500 dark:text-zinc-400 dark:border-zinc-700">
          {emptyLabel}
        </p>
      ) : editing && reorderScope ? (
        <HierarchyEditor
          scope={reorderScope}
          workspaceId={workspaceId}
          items={siblingItems()}
          canPromoteToProject={canPromoteToProject ?? false}
          manageableProjectIds={manageableProjectIds}
        />
      ) : view === "arborescence" ? (
        <div className="overflow-x-auto rounded-xl border border-zinc-200 dark:border-zinc-800">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-zinc-200 text-left text-xs font-medium uppercase tracking-wide text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
                <th className="px-4 py-2">{t.task.treeTaskCol}</th>
                <th className="px-4 py-2 text-center">{t.task.treeOpenSubtasks}</th>
                <th className="px-4 py-2 text-center">{t.task.treeOpenSubSubtasks}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
              {roots.map((node) => {
                // Sous-tâches (niveau direct) et sous-sous-tâches (niveau suivant)
                // non terminées, par rapport à la tâche affichée sur la ligne.
                const openSub = node.children.filter((c) => c.status !== "DONE").length;
                const openSubSub = node.children.reduce(
                  (sum, c) => sum + c.children.filter((g) => g.status !== "DONE").length,
                  0,
                );
                return (
                  <tr key={node.id} className="hover:bg-zinc-50 dark:hover:bg-zinc-800/50">
                    <td className="px-4 py-2">
                      <Link
                        href={`/app/tasks/${node.id}`}
                        className="inline-flex items-center gap-2 font-medium hover:underline"
                      >
                        <TypeIcon
                          isProject={node.parentId === null}
                          label={node.parentId === null ? t.task.prefixProject : t.task.prefixTask}
                          className="h-4 w-4 shrink-0"
                        />
                        <span
                          className={node.status === "DONE" ? "text-zinc-400 line-through dark:text-zinc-500" : ""}
                        >
                          {node.title}
                        </span>
                      </Link>
                    </td>
                    <td className="px-4 py-2 text-center">{countBadge(openSub)}</td>
                    <td className="px-4 py-2 text-center">{countBadge(openSubSub)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : view === "structure" ? (
        <ul className="divide-y divide-zinc-200 overflow-hidden rounded-xl border border-zinc-200 dark:divide-zinc-800 dark:border-zinc-800">
          {structureRows.map(({ node, depth }) => (
            <li
              key={node.id}
              className="flex items-center gap-3 px-4 py-2 text-sm hover:bg-zinc-50 dark:hover:bg-zinc-800/50"
            >
              <Link
                href={`/app/tasks/${node.id}`}
                className="flex min-w-0 flex-1 items-center gap-2 font-medium hover:underline"
                style={{ paddingLeft: depth * STRUCTURE_INDENT_PX }}
              >
                <TypeIcon
                  isProject={node.parentId === null}
                  label={node.parentId === null ? t.task.prefixProject : t.task.prefixTask}
                  className="h-4 w-4 shrink-0"
                />
                <span
                  className={`truncate ${node.status === "DONE" ? "text-zinc-400 line-through dark:text-zinc-500" : ""}`}
                >
                  {node.title}
                </span>
              </Link>
              <span className="shrink-0 text-xs tabular-nums text-zinc-500 dark:text-zinc-400">
                {formatDate(node.dueDate, locale) ?? "—"}
              </span>
            </li>
          ))}
        </ul>
      ) : view === "tableau" ? (
        <KanbanBoard tasks={boardTasks} />
      ) : reorderScope ? (
        <ReorderableSubtasks
          parentId={reorderScope.parentId}
          workspaceId={workspaceId}
          items={siblingItems()}
        />
      ) : (
        <div className="space-y-6">
          {STATUS_ORDER.map((status) => {
            const rootsOfStatus = roots.filter((n) => n.status === status);
            return (
              <section key={status} className="space-y-2">
                <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                  {t.status[status]}
                  <span className="rounded-full bg-zinc-100 px-2 py-0.5 text-xs font-normal text-zinc-500 dark:text-zinc-400 dark:bg-zinc-800">
                    {rootsOfStatus.length}
                  </span>
                </h3>
                {rootsOfStatus.length === 0 ? (
                  <p className="px-1 text-xs italic text-zinc-400 dark:text-zinc-500">{t.task.noTasks}</p>
                ) : (
                  <ul className="divide-y divide-zinc-200 overflow-hidden rounded-xl border border-zinc-200 dark:divide-zinc-800 dark:border-zinc-800">
                    {rootsOfStatus.map((node) => (
                      <TaskRow
                        key={node.id}
                        node={node}
                        followed={followedIds?.has(node.id) ?? false}
                      />
                    ))}
                  </ul>
                )}
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
