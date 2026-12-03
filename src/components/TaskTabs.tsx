"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { markRead } from "@/lib/actions/discussion";
import { TypeIcon } from "@/components/TypeIcon";
import { useT } from "@/lib/i18n/context";

type TabKey = "sous" | "docs" | "decisions" | "chat" | "followers" | "activite";
type TaskLabelKey =
  | "subtasks"
  | "conversation"
  | "decisions"
  | "documents"
  | "subscribers"
  | "activity";

const TABS: { key: TabKey; labelKey: TaskLabelKey }[] = [
  { key: "sous", labelKey: "subtasks" },
  { key: "chat", labelKey: "conversation" },
  { key: "decisions", labelKey: "decisions" },
  { key: "docs", labelKey: "documents" },
  { key: "followers", labelKey: "subscribers" },
  { key: "activite", labelKey: "activity" },
];

// Résultat de recherche serveur (cf. src/app/api/tasks/[taskId]/search/route.ts).
type SearchKind = "subtask" | "comment" | "decision" | "document";
type SearchTab = "sous" | "chat" | "decisions" | "docs";
type SearchHit = {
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

// Mémorise l'onglet choisi (cookie) pour le conserver d'une tâche à l'autre.
function rememberTab(tab: TabKey) {
  try {
    document.cookie = `tf_tab=${tab}; path=/; max-age=31536000; samesite=lax`;
  } catch {
    // Cookies indisponibles : simple perte de la préférence, sans incidence.
  }
}

// Onglets de la fiche de tâche. Le compteur de non-lus du Chat persiste tant
// que l'onglet n'est pas ouvert ; à son ouverture, la discussion est marquée lue.
// Une loupe au bout de la barre bascule les onglets en champ de recherche
// SERVEUR (récursive sur le sous-arbre) ; les résultats s'affichent « en place
// nette » à la place du panneau actif.
export function TaskTabs({
  taskId,
  taskTitle,
  initialTab = "sous",
  chatUnread,
  counts,
  subtasks,
  documents,
  decisions,
  chat,
  followers,
  activity,
}: {
  taskId: string;
  // Titre de la tâche courante (ligne de périmètre de la recherche).
  taskTitle: string;
  initialTab?: TabKey;
  chatUnread: number;
  // Nombre d'éléments par onglet : alimente une pastille discrète dès qu'il y en a.
  counts: Record<TabKey, number>;
  subtasks: ReactNode;
  documents: ReactNode;
  decisions: ReactNode;
  chat: ReactNode;
  followers: ReactNode;
  activity: ReactNode;
}) {
  const [active, setActive] = useState<TabKey>(initialTab);
  const [unread, setUnread] = useState(chatUnread);
  const marked = useRef(false);
  const router = useRouter();
  const dict = useT();

  // --- Recherche ---
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchHit[] | null>(null);
  const [loading, setLoading] = useState(false);

  function markChat() {
    if (marked.current) return;
    marked.current = true;
    if (unread > 0) setUnread(0);
    markRead(taskId).then(() => router.refresh());
  }

  // Si le chat est déjà l'onglet actif à l'arrivée (préférence conservée),
  // on marque la discussion lue comme à l'ouverture.
  useEffect(() => {
    if (active === "chat") markChat();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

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
        const res = await fetch(
          `/api/tasks/${taskId}/search?q=${encodeURIComponent(q)}`,
          { signal: ctrl.signal },
        );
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
  }, [query, searchOpen, taskId]);

  function openSearch() {
    setSearchOpen(true);
  }
  function closeSearch() {
    setSearchOpen(false);
    setQuery("");
    setResults(null);
    setLoading(false);
  }

  function open(tab: TabKey) {
    setActive(tab);
    rememberTab(tab);
    if (tab === "chat") markChat();
  }

  // Clic sur un résultat → va directement à l'élément. Sur la tâche courante, on
  // bascule l'onglet côté client et on met à jour l'URL (surlignage via
  // ScrollToTarget) ; sur une autre tâche, on ouvre sa fiche au bon onglet.
  function openResult(r: SearchHit) {
    if (r.tab && r.taskId === taskId) {
      closeSearch();
      open(r.tab);
      router.push(
        `/app/tasks/${taskId}?tab=${r.tab}` +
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
          // La barre d'onglets devient un champ de recherche plein largeur.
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
              onKeyDown={(e) => {
                if (e.key === "Enter") e.preventDefault();
                if (e.key === "Escape") closeSearch();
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
            <div role="tablist" className="flex flex-wrap gap-x-6 gap-y-0.5">
              {TABS.map((t) => {
                // Chat : la pastille des non-lus (indigo, plus visible) prime ;
                // sinon la pastille discrète du nombre total d'éléments.
                const showUnread = t.key === "chat" && unread > 0;
                const count = counts[t.key];
                return (
                  <button
                    key={t.key}
                    type="button"
                    role="tab"
                    aria-selected={active === t.key}
                    onClick={() => open(t.key)}
                    className={`-mb-px flex shrink-0 items-center gap-2 whitespace-nowrap border-b-2 px-1 py-2.5 text-sm font-medium transition ${
                      active === t.key
                        ? "border-indigo-600 text-zinc-900 dark:text-white"
                        : "border-transparent text-zinc-500 dark:text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-200"
                    }`}
                  >
                    {t.key === "followers" && <span aria-hidden>👁</span>}
                    {dict.taskTabs[t.labelKey]}
                    {showUnread ? (
                      <span className="rounded-full bg-indigo-600 px-2 py-0.5 text-xs font-semibold text-white">
                        {unread}
                      </span>
                    ) : (
                      count > 0 && (
                        <span className="inline-flex min-w-[1.25rem] justify-center rounded-full bg-zinc-100 px-1.5 py-0.5 text-xs font-medium tabular-nums text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400">
                          {count}
                        </span>
                      )
                    )}
                  </button>
                );
              })}
            </div>
            <button
              type="button"
              onClick={openSearch}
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
        <div hidden={searchOpen || active !== "sous"}>{subtasks}</div>
        <div hidden={searchOpen || active !== "chat"}>{chat}</div>
        <div hidden={searchOpen || active !== "decisions"}>{decisions}</div>
        <div hidden={searchOpen || active !== "docs"}>{documents}</div>
        <div hidden={searchOpen || active !== "followers"}>{followers}</div>
        <div hidden={searchOpen || active !== "activite"}>{activity}</div>

        {searchOpen && (
          <div className="space-y-3">
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              {dict.search.scope.replace("{task}", taskTitle)}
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
