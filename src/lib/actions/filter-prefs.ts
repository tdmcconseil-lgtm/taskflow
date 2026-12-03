"use server";

import { requireUser } from "@/lib/auth/dal";
import { prisma } from "@/lib/prisma";
import type { FilterContentType } from "@/lib/filter-prefs";

// Write-through des préférences de filtres/tri (cf. @/lib/filter-prefs). Chaque
// action ré-authentifie l'appelant : une server action est un point d'entrée POST
// atteignable hors de l'UI. Aucune ne revalide ni ne redirige — l'affichage
// immédiat est piloté par le push d'URL du contrôle client ; la préférence n'est
// relue qu'à la prochaine visite à URL vierge.

const CONTENT_TYPES: readonly FilterContentType[] = ["task", "discussion", "event", "idea"];

type FilterPatch = {
  sortKey?: string;
  sortDir?: string;
  showProjects?: boolean;
  includeOwn?: boolean;
  ideaFilter?: string;
};

// Mémorise (upsert) la préférence de l'utilisateur pour un type de contenu. Le
// patch ne contient que les champs modifiés par le contrôle concerné ; les autres
// sont laissés tels quels (ou null à la création).
export async function saveFilterPref(
  contentType: FilterContentType,
  patch: FilterPatch,
): Promise<void> {
  if (!CONTENT_TYPES.includes(contentType)) return;
  const user = await requireUser();

  const data = {
    ...(patch.sortKey !== undefined ? { sortKey: patch.sortKey } : {}),
    ...(patch.sortDir !== undefined ? { sortDir: patch.sortDir } : {}),
    ...(patch.showProjects !== undefined ? { showProjects: patch.showProjects } : {}),
    ...(patch.includeOwn !== undefined ? { includeOwn: patch.includeOwn } : {}),
    ...(patch.ideaFilter !== undefined ? { ideaFilter: patch.ideaFilter } : {}),
  };

  await prisma.userFilterPreference.upsert({
    where: { userId_contentType: { userId: user.id, contentType } },
    create: { userId: user.id, contentType, ...data },
    update: data,
  });
}

// Réinitialise la préférence d'un type de contenu (« Réinitialiser les filtres »).
// deleteMany ne lève pas si aucune ligne n'existe.
export async function resetFilterPref(contentType: FilterContentType): Promise<void> {
  if (!CONTENT_TYPES.includes(contentType)) return;
  const user = await requireUser();
  await prisma.userFilterPreference.deleteMany({
    where: { userId: user.id, contentType },
  });
}
