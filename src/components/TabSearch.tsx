"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { TypeIcon } from "@/components/TypeIcon";
import { useT } from "@/lib/i18n/context";

// Bloc de recherche partagé par la fiche de tâche (TaskTabs) et la page d'espace
// (WorkspaceTabs). Une loupe au bout de la ligne d'onglets bascule celle-ci en
// champ de recherche SERVEUR ; les résultats s'affichent « en place nette » à la
// place du panneau actif. Seuls l'endpoint interrogé et le libellé de périmètre
// changent d'un contexte à l'autre ; l'UI et la logique sont identiques.

// Résultat de recherche serveur (cf. routes /api/tasks/[taskId]/search et
// /api/workspaces/[workspaceId]/search — même forme).
export type SearchKind = "subtask" | "comment" | "decision" | "document";
export type SearchTab = "sous" | "chat" | "decisions" | "docs";
export type SearchHit = {
  kind: SearchKind;
  taskId: string;
  taskTitle: string;
  isProject: boolean;
  tab: SearchTab | null;
  targetId: string | null;
  pre: string;
  hit: string;
  post: string;
};

const BADGE_CLASS: Record<SearchKind, string> = {
  subtask: "bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300",
  comment: "bg-sky-100 text-sky-700 dark:bg-sky-950 dark:text-sky-300",
  decision: "bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300",
  document: "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300",
};

export function TabSearch({
  endpoint,
  scopeLabel,
  tabs,
  renderPanels,
  currentTaskId,
  onSwitchTab,
}: {
  // Endpoint de recherche serveur (reçoit ?q=…).
  endpoint: string;
  // Ligne de périmètre déjà interpolée (« Recherche dans X et ses sous-niveaux »
  // ou « Recherche dans l'espace X et tout son contenu »).
  scopeLabel: string;
  // Les onglets à afficher quand la recherche est fermée (rendu par le parent).
  tabs: ReactNode;
  // Panneaux : rendus par le parent, qui combine son onglet actif avec l'état
  // `searchOpen` (place nette = tous masqués pendant la recherche).
  renderPanels: (searchOpen: boolean) => ReactNode;
  // Optionnel : tâche courante. Si un résultat pointe vers elle, on bascule
  // l'onglet en place (sans recharger la page) au lieu de renaviguer.
  currentTaskId?: string;
  onSwitchTab?: (tab: SearchTab) => void;
}) {
  const router = useRouter();
  const dict = useT();

  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchHit[] | null>(null);
  const [loading, setLoading] = useState(false);

  // Valeur courante du champ, lisible par l'écouteur clavier au niveau document
  // sans se réabonner à chaque frappe (on lit toujours la dernière valeur).
  const queryRef = useRef(query);
  queryRef.current = query;

  // Recherche serveur débouncée : relancée à chaque frappe tant que le champ est
  // ouvert. Annule la requête précédente pour éviter les réponses en désordre.
  useEffect(() => {
    if (!searchOpen) return;
    const q = query.trim();
    if (!q) {
      setResults(null);
      setLoading(false);
      return;
    }
    setLoading(true);
    const ctrl = new AbortController();
    const timer = window.setTimeout(async () => {
      try {
        const res = await fetch(`${endpoint}?q=${encodeURIComponent(q)}`, {
          signal: ctrl.signal,
        });
        const data = res.ok ? await res.json() : { results: [] };
        setResults(data.results ?? []);
      } catch (err) {
        if ((err as { name?: string }).name !== "AbortError") setResults([]);
      } finally {
        setLoading(false);
      }
    }, 250);
    return () => {
      window.clearTimeout(timer);
      ctrl.abort();
    };
  }, [query, searchOpen, endpoint]);

  function closeSearch() {
    setSearchOpen(false);
    setQuery("");
    setResults(null);
    setLoading(false);
  }

  // Échap sur la recherche (demande directe) :
  //  - champ NON vide → on efface le texte seulement ; la recherche reste
  //    ouverte (résultats vidés, le champ garde le focus) ;
  //  - champ VIDE → on ferme et on restaure le panneau d'avant (closeSearch),
  //    comme si la loupe n'avait jamais été cliquée.
  // Appelé uniquement par l'écouteur document (une fois par frappe).
  function handleEscape() {
    if (queryRef.current !== "") {
      setQuery("");
      setResults(null);
      setLoading(false);
    } else {
      closeSearch();
    }
  }

  // Écouteur clavier GLOBAL monté tant que la recherche est ouverte : Échap agit
  // où que soit le focus dans la page, pas seulement dans le champ. Retiré à la
  // fermeture (pas de fuite ni de double-abonnement). handleEscape lit queryRef
  // (toujours à jour) et n'appelle que des setters stables, d'où un abonnement
  // qui ne dépend que de searchOpen.
  useEffect(() => {
    if (!searchOpen) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key !== "Escape") return;
      e.preventDefault();
      handleEscape();
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchOpen]);

  // Clic sur un résultat → va directement à l'élément. Sur la tâche courante
  // (si fournie), on bascule l'onglet côté client et on met à jour l'URL
  // (surlignage via ScrollToTarget) ; sinon on ouvre la fiche de la tâche visée.
  function openResult(r: SearchHit) {
    if (currentTaskId && onSwitchTab && r.tab && r.taskId === currentTaskId) {
      closeSearch();
      onSwitchTab(r.tab);
      router.push(
        `/app/tasks/${currentTaskId}?tab=${r.tab}` +
          (r.targetId ? `&target=${encodeURIComponent(r.targetId)}` : ""),
      );
      return;
    }
    const href =
      r.tab && r.targetId
        ? `/app/tasks/${r.taskId}?tab=${r.tab}&target=${encodeURIComponent(r.targetId)}`
        : `/app/tasks/${r.taskId}`;
    router.push(href);
  }

  const badgeLabel: Record<SearchKind, string> = {
    subtask: dict.search.typeSubtask,
    comment: dict.search.typeComment,
    decision: dict.search.typeDecision,
    document: dict.search.typeDocument,
  };

  return (
    <div>
      <div className="flex items-center gap-2 border-b border-zinc-200 dark:border-zinc-800">
        {searchOpen ? (
          // La ligne d'onglets devient un champ de recherche plein largeur.
          <div className="flex w-full items-center gap-2 py-1.5">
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
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              // Entrée = no-op explicite (le filtrage se fait à la frappe ;
              // l'ouverture d'un module plus riche par Entrée est la PR 2).
              // Échap est géré UNIQUEMENT par l'écouteur document (ci-dessus) :
              // comme `document` est un ancêtre de la racine React, il reçoit
              // aussi la touche quand le champ a le focus. Le gérer en plus ici
              // déclencherait handleEscape deux fois sur une seule frappe, et
              // React réconcilie entre les deux (le champ se vide, puis le second
              // appel voit « vide » et ferme) → effacer+fermer d'un coup.
              onKeyDown={(e) => {
                if (e.key === "Enter") e.preventDefault();
              }}
              placeholder={dict.search.placeholder}
              aria-label={dict.search.open}
              className="min-w-0 flex-1 bg-transparent py-1 text-sm text-zinc-900 outline-none placeholder:text-zinc-400 dark:text-white"
            />
            <button
              type="button"
              onClick={closeSearch}
              title={dict.search.close}
              aria-label={dict.search.close}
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
            {tabs}
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              title={dict.search.open}
              aria-label={dict.search.open}
              className="ml-auto mb-1 shrink-0 self-center rounded-lg border border-zinc-300 px-2.5 py-1.5 text-zinc-600 transition hover:bg-zinc-100 hover:text-indigo-600 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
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
          </>
        )}
      </div>

      <div className="pt-6">
        {/* Panneaux : conservés montés mais masqués pendant la recherche (place
            nette), pour préserver leur état client (brouillons, etc.). */}
        {renderPanels(searchOpen)}

        {searchOpen && (
          <div className="space-y-3">
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              {scopeLabel}
              {results !== null && !loading && (
                <>
                  {" · "}
                  <span className="font-medium text-zinc-600 dark:text-zinc-300">
                    {dict.search.results.replace("{n}", String(results.length))}
                  </span>
                </>
              )}
            </p>

            {query.trim() === "" ? null : loading ? (
              <p className="px-1 text-sm italic text-zinc-400 dark:text-zinc-500">
                {dict.search.loading}
              </p>
            ) : results && results.length === 0 ? (
              <p className="rounded-xl border border-dashed border-zinc-300 p-8 text-center text-sm text-zinc-500 dark:border-zinc-700 dark:text-zinc-400">
                {dict.search.noResults}
              </p>
            ) : (
              <ul className="divide-y divide-zinc-200 overflow-hidden rounded-xl border border-zinc-200 dark:divide-zinc-800 dark:border-zinc-800">
                {(results ?? []).map((r, i) => (
                  <li key={`${r.kind}-${r.targetId ?? r.taskId}-${i}`}>
                    <button
                      type="button"
                      onClick={() => openResult(r)}
                      className="flex w-full items-start gap-3 px-4 py-3 text-left transition hover:bg-zinc-50 dark:hover:bg-zinc-800/50"
                    >
                      <span
                        className={`mt-0.5 shrink-0 rounded-full px-2 py-0.5 text-xs font-semibold ${BADGE_CLASS[r.kind]}`}
                      >
                        {badgeLabel[r.kind]}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="flex items-center gap-1.5 text-sm font-medium text-zinc-800 dark:text-zinc-100">
                          <TypeIcon
                            isProject={r.isProject}
                            label={r.isProject ? dict.task.prefixProject : dict.task.prefixTask}
                            className="h-3.5 w-3.5 shrink-0 text-zinc-400"
                          />
                          <span className="truncate">{r.taskTitle}</span>
                        </span>
                        <span className="mt-0.5 block truncate text-sm text-zinc-500 dark:text-zinc-400">
                          {r.pre}
                          <mark className="rounded bg-yellow-200 px-0.5 text-zinc-900 dark:bg-yellow-500/40 dark:text-white">
                            {r.hit}
                          </mark>
                          {r.post}
                        </span>
                      </span>
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        className="mt-1 h-4 w-4 shrink-0 text-zinc-300 dark:text-zinc-600"
                      >
                        <path d="m9 18 6-6-6-6" />
                      </svg>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
