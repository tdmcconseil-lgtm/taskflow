"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useT } from "@/lib/i18n/context";
import { resetFilterPref } from "@/lib/actions/filter-prefs";
import type { FilterContentType } from "@/lib/filter-prefs";

// Bouton « Réinitialiser les filtres » : efface la préférence mémorisée en base
// pour ce type de contenu ET retire ses paramètres de l'URL (retour au défaut).
// N'est rendu par la page que lorsqu'il y a quelque chose à réinitialiser
// (paramètre d'URL présent ou préférence enregistrée).
export function ResetFilters({
  contentType,
  params,
}: {
  contentType: FilterContentType;
  params: string[];
}) {
  const t = useT();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  async function onReset() {
    const sp = new URLSearchParams(searchParams);
    for (const p of params) sp.delete(p);
    const qs = sp.toString();
    // Efface d'abord la préférence en base, puis retire les paramètres d'URL.
    await resetFilterPref(contentType);
    router.push(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    // Quand l'URL était déjà vierge (filtres venant uniquement de la préférence),
    // le push ne déclenche pas de nouveau rendu serveur : on force le re-fetch
    // pour revenir aux valeurs par défaut.
    router.refresh();
  }

  return (
    <button
      type="button"
      onClick={() => void onReset()}
      className="inline-flex items-center gap-1 whitespace-nowrap rounded-lg px-2 py-1 text-sm text-zinc-500 transition hover:text-zinc-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:text-zinc-400 dark:hover:text-white"
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="h-3.5 w-3.5"
      >
        <path d="M3 12a9 9 0 1 0 9-9 9 9 0 0 0-6.4 2.6L3 8" />
        <path d="M3 3v5h5" />
      </svg>
      {t.filters.reset}
    </button>
  );
}
