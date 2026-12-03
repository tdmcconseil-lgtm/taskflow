"use client";

import { useState } from "react";
import Link from "next/link";
import { ButtonLink } from "@/components/Button";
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
  // Recherche INLINE (filtre client instantané). `searchOpen` = la loupe est
  // déployée en champ pleine largeur (masque les autres actions de la ligne 1) ;
  // `search` = terme saisi. Filtre purement local sur l'arbre déjà chargé —
  // aucune requête serveur (le module serveur complet est la PR 2).
  const [searchOpen, setSearchOpen] = useState(false);
  const [search, setSearch] = useState("");

  // Réduit la recherche (croix) : referme le champ et vide le terme.
  const closeSearch = () => {
    setSearchOpen(false);
    setSearch("");
  };
  // Bascule l'édition de hiérarchie ; on ferme toujours la recherche au passage
  // (recherche et édition sont mutuellement exclusives dans la barre).
  const toggleEditing = () => {
    setEditing((v) => !v);
    closeSearch();
  };

  // Lien d'export CSV des sous-tâches de cette collection. Le scope découle du
  // parent réordonné : null = tous les projets de l'espace, sinon les descendants
  // de la tâche (ou du projet) courante. Un simple <a download> suffit.
  const exportHref = reorderScope
    ? reorderScope.parentId === null
      ? `/api/workspaces/${workspaceId}/export`
      : `/api/tasks/${reorderScope.parentId}/export`
    : null;

  // Filtre de recherche inline : insensible à la casse ET aux accents.
  const normalize = (s: string) =>
    s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  const query = search.trim();
  const searching = query.length > 0;
  const needle = normalize(query);
  const nodeMatches = (n: TaskNode) =>
    normalize(n.title).includes(needle) ||
    normalize(n.description ?? "").includes(needle);
  // Garde récursivement un nœud si lui-même OU un de ses descendants correspond,
  // en conservant le chemin (ancêtres) pour que les vues arbre/structure restent
  // cohérentes. Les enfants sont réduits aux seuls sous-arbres correspondants.
  const filterNodes = (nodes: TaskNode[]): TaskNode[] =>
    nodes.reduce<TaskNode[]>((acc, n) => {
      const kids = filterNodes(n.children);
      if (nodeMatches(n) || kids.length > 0) acc.push({ ...n, children: kids });
      return acc;
    }, []);
  // Racines effectivement affichées : filtrées pendant une recherche, sinon
  // l'arbre complet. L'édition de hiérarchie et le réordonnancement opèrent
  // TOUJOURS sur `roots` (non filtré) — la recherche est désactivée en édition.
  const displayRoots = searching ? filterNodes(roots) : roots;

  // Éléments de la fratrie au format liste (réutilisé par la vue Liste et par
  // l'éditeur de hiérarchie) — toujours sur l'arbre complet (réordonnancement).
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
  const boardTasks: BoardTask[] = displayRoots.map((n) => ({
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

  // Vue Structure : arbre aplati en profondeur d'abord. L'ordre de `children` est
  // déjà l'ordre d'affichage personnel (buildTaskIndex) : on le conserve tel quel.
  // « N niveaux » = profondeurs 0..N-1 ; « tous » = illimité.
  const structureRows: { node: TaskNode; depth: number }[] = [];
  if (view === "structure") {
    const maxDepth = structureDepth === "tous" ? Infinity : structureDepth;
    const walk = (nodes: TaskNode[], depth: number) => {
      if (depth >= maxDepth) return;
      for (const n of nodes) {
        structureRows.push({ node: n, depth });
        walk(n.children, depth + 1);
      }
    };
    walk(displayRoots, 0);
  }

  const tabClass = (active: boolean) =>
    `rounded-md px-3 py-1 text-sm font-medium transition ${
      active
        ? "bg-white text-zinc-900 shadow-sm dark:bg-zinc-700 dark:text-white"
        : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-200"
    }`;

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

  // Bouton « Éditer la hiérarchie » / « Terminé » — réutilisé ligne 1 (hors
  // édition) et dans la barre d'édition. Null si le réordonnancement n'a pas lieu
  // d'être (pas de scope, ou collection vide).
  const editToggleButton =
    reorderScope && roots.length > 0 ? (
      <span className="inline-flex items-center gap-1.5">
        <button
          type="button"
          onClick={toggleEditing}
          className={`rounded-lg border px-3 py-1.5 text-sm font-medium transition ${
            editing
              ? "border-indigo-300 bg-indigo-50 text-indigo-600 dark:border-indigo-700 dark:bg-indigo-950/40 dark:text-indigo-400"
              : "border-zinc-300 text-zinc-600 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
          }`}
        >
          {editing ? t.hierarchy.editDone : t.hierarchy.editToggle}
        </button>
        {!editing && <HintBubble anchor="reordonner" />}
      </span>
    ) : null;

  return (
    <div className="space-y-4">
      {/* Ligne 1 — ACTIONS : recherche (loupe/champ déployé) + export + éditer + nouveau.
          En édition : bannière + bouton « Terminé » (les autres actions sont masquées). */}
      <div className="flex flex-wrap items-center gap-2">
        {editing ? (
          <>
            <span className="mr-auto inline-flex items-center gap-2 text-sm font-medium text-zinc-600 dark:text-zinc-300">
              <span aria-hidden>↕</span>
              {t.hierarchy.editingBanner}
            </span>
            {editToggleButton}
          </>
        ) : searchOpen ? (
          // Champ de recherche déployé sur toute la ligne : masque export/éditer/nouveau.
          <div className="flex w-full items-center gap-2 rounded-lg border border-zinc-300 bg-white px-3 py-1.5 dark:border-zinc-700 dark:bg-zinc-900">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="h-4 w-4 shrink-0 text-zinc-400"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            <input
              type="text"
              autoFocus
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              // Entrée = no-op explicite en PR 1 (le module serveur ouvert par
              // Entrée est la PR 2 ; aucune route à câbler ici).
              onKeyDown={(e) => {
                if (e.key === "Enter") e.preventDefault();
                if (e.key === "Escape") closeSearch();
              }}
              placeholder={t.search.placeholder}
              aria-label={t.search.open}
              className="min-w-0 flex-1 bg-transparent text-sm text-zinc-900 outline-none placeholder:text-zinc-400 dark:text-white"
            />
            <button
              type="button"
              onClick={closeSearch}
              title={t.search.close}
              aria-label={t.search.close}
              className="shrink-0 rounded p-1 text-zinc-400 transition hover:text-zinc-700 dark:hover:text-zinc-200"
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
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            </button>
          </div>
        ) : (
          <>
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              title={t.search.open}
              aria-label={t.search.open}
              className="inline-flex items-center rounded-lg border border-zinc-300 px-2.5 py-1.5 text-zinc-600 transition hover:bg-zinc-100 hover:text-indigo-600 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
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
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
            </button>
            <div className="ml-auto flex items-center gap-2">
              {exportHref && roots.length > 0 && (
                <a
                  href={exportHref}
                  download
                  title={t.export.button}
                  aria-label={t.export.button}
                  className="inline-flex items-center rounded-lg border border-zinc-300 px-2.5 py-1.5 text-zinc-600 transition hover:bg-zinc-100 hover:text-indigo-600 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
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
              {editToggleButton}
              {newTaskHref && (
                <span className="inline-flex items-center gap-1.5">
                  <ButtonLink href={newTaskHref} variant="primary">
                    {newTaskLabel}
                  </ButtonLink>
                  {newHint && <HintBubble anchor={newHint} placement="left" />}
                </span>
              )}
            </div>
          </>
        )}
      </div>

      {/* Ligne 2 — AFFICHAGE : sélecteur de vues (masqué en édition). */}
      {!editing && (
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-1.5">
            <form
              action={setTaskView}
              className="inline-flex items-center gap-1 rounded-lg bg-zinc-100 p-1 dark:bg-zinc-800"
            >
              <input type="hidden" name="back" value={toggleBase} />
              <button type="submit" name="view" value="tableau" className={tabClass(view === "tableau")}>
                {t.task.viewBoard}
              </button>
              <button type="submit" name="view" value="liste" className={tabClass(view === "liste")}>
                {t.task.viewList}
              </button>
              <button type="submit" name="view" value="arborescence" className={tabClass(view === "arborescence")}>
                {t.task.viewTree}
              </button>
              <button type="submit" name="view" value="structure" className={tabClass(view === "structure")}>
                {t.task.viewStructure}
              </button>
            </form>
            <HintBubble anchor="vues" />
          </span>
        </div>
      )}

      {/* Ligne 3 — NIVEAUX : conditionnelle à la vue Structure (et hors édition). */}
      {!editing && view === "structure" && (
        <div className="flex flex-wrap items-center gap-3">
          <form
            action={setStructureDepth}
            className="inline-flex items-center gap-1 rounded-lg bg-zinc-100 p-1 dark:bg-zinc-800"
          >
            <input type="hidden" name="back" value={toggleBase} />
            <span className="px-2 text-sm text-zinc-500 dark:text-zinc-400">
              {t.task.structureDepthLabel}
            </span>
            {STRUCTURE_DEPTH_CHOICES.map((n) => (
              <button
                key={n}
                type="submit"
                name="depth"
                value={n}
                aria-pressed={structureDepth === n}
                className={tabClass(structureDepth === n)}
              >
                {n}
              </button>
            ))}
            <button
              type="submit"
              name="depth"
              value="tous"
              aria-pressed={structureDepth === "tous"}
              className={tabClass(structureDepth === "tous")}
            >
              {t.task.structureDepthAll}
            </button>
          </form>
        </div>
      )}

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
      ) : searching && displayRoots.length === 0 ? (
        <p className="rounded-xl border border-dashed border-zinc-300 p-8 text-center text-sm text-zinc-500 dark:text-zinc-400 dark:border-zinc-700">
          {t.search.noResults}
        </p>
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
              {displayRoots.map((node) => {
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
        // `key` lié au terme : KanbanBoard copie ses `tasks` dans un state local
        // (maj optimiste du glisser-déposer) et ne resynchronise pas sur
        // changement de prop → on le remonte quand le filtre change pour qu'il
        // reflète les cartes filtrées. Hors recherche, la clé est stable.
        <KanbanBoard key={searching ? `q:${query}` : "all"} tasks={boardTasks} />
      ) : reorderScope && !searching ? (
        <ReorderableSubtasks
          parentId={reorderScope.parentId}
          workspaceId={workspaceId}
          items={siblingItems()}
        />
      ) : (
        <div className="space-y-6">
          {STATUS_ORDER.map((status) => {
            const rootsOfStatus = displayRoots.filter((n) => n.status === status);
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
