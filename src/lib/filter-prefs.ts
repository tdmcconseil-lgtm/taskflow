import { prisma } from "@/lib/prisma";

// Préférences de filtres/tri mémorisées PAR UTILISATEUR (synchro multi-appareils),
// par type de contenu. Mécanisme « hydrater si absent » : ces valeurs ne sèment
// l'état initial d'une page que lorsque le paramètre d'URL correspondant est
// ABSENT. Dès qu'un paramètre est présent dans l'URL, il fait foi (le partage
// d'URL et le comportement actuel restent inchangés). L'écriture (write-through)
// est faite par les server actions de @/lib/actions/filter-prefs.

export type FilterContentType = "task" | "discussion" | "event" | "idea";

export type FilterPref = {
  sortKey: string | null;
  sortDir: string | null;
  showProjects: boolean | null;
  includeOwn: boolean | null;
  ideaFilter: string | null;
};

export type FilterPrefs = Partial<Record<FilterContentType, FilterPref>>;

// Lit toutes les préférences de filtres d'un utilisateur en une seule requête,
// indexées par type de contenu (une page d'espace en consulte plusieurs).
export async function getUserFilterPrefs(userId: string): Promise<FilterPrefs> {
  const rows = await prisma.userFilterPreference.findMany({
    where: { userId },
    select: {
      contentType: true,
      sortKey: true,
      sortDir: true,
      showProjects: true,
      includeOwn: true,
      ideaFilter: true,
    },
  });
  const out: FilterPrefs = {};
  for (const r of rows) {
    out[r.contentType as FilterContentType] = {
      sortKey: r.sortKey,
      sortDir: r.sortDir,
      showProjects: r.showProjects,
      includeOwn: r.includeOwn,
      ideaFilter: r.ideaFilter,
    };
  }
  return out;
}

function str(v: string | string[] | undefined): string | undefined {
  return typeof v === "string" ? v : undefined;
}

// Toggle « Afficher mes projets » (page Tâches) : défaut activé. URL prioritaire
// (?projects=0 exclut), sinon préférence, sinon défaut.
export function resolveShowProjects(
  raw: string | string[] | undefined,
  pref?: FilterPref,
): boolean {
  const url = str(raw);
  if (url !== undefined) return url !== "0";
  if (pref?.showProjects != null) return pref.showProjects;
  return true;
}

// Toggle « inclure mes actions » du flux d'événements : défaut désactivé. URL
// prioritaire (?mine=1 inclut), sinon préférence, sinon défaut.
export function resolveIncludeOwn(
  raw: string | string[] | undefined,
  pref?: FilterPref,
): boolean {
  const url = str(raw);
  if (url !== undefined) return url === "1";
  if (pref?.includeOwn != null) return pref.includeOwn;
  return false;
}

export type IdeaSortKey = "votes" | "recent" | "oldest";
export type IdeaFilterKey = "all" | "mine" | "others";

function validIdeaSort(v: string | null | undefined): IdeaSortKey | undefined {
  return v === "votes" || v === "recent" || v === "oldest" ? v : undefined;
}

function validIdeaFilter(v: string | null | undefined): IdeaFilterKey | undefined {
  return v === "all" || v === "mine" || v === "others" ? v : undefined;
}

// Tri des idées : URL prioritaire si présente, sinon préférence, sinon défaut.
export function resolveIdeaSort(
  raw: string | string[] | undefined,
  pref?: FilterPref,
): IdeaSortKey {
  const url = str(raw);
  if (url !== undefined) return validIdeaSort(url) ?? "votes";
  return validIdeaSort(pref?.sortKey) ?? "votes";
}

// Filtre des idées : URL prioritaire si présente, sinon préférence, sinon défaut.
export function resolveIdeaFilter(
  raw: string | string[] | undefined,
  pref?: FilterPref,
): IdeaFilterKey {
  const url = str(raw);
  if (url !== undefined) return validIdeaFilter(url) ?? "all";
  return validIdeaFilter(pref?.ideaFilter) ?? "all";
}
