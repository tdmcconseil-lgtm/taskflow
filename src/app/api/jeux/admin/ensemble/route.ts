// Vue d'ensemble des joueurs d'un jeu du portail, toutes matières et classes
// réunies, pour l'administration (lecture seule, accès réservé : voir
// src/lib/jeux-admin.ts).
//  - GET ?game=<jeu>&q=<recherche>
//      → { admin, games, players, counts, total,
//          results: [{ id, firstName, lastName, email, updatedAt, classes }] }
//    game    : n'importe quel jeu de la famille (voir gameFamily) ; la réponse
//              couvre toute la famille ;
//    games   : les jeux de la famille, c'est-à-dire les classes de chaque matière ;
//    players : nombre de personnes ayant au moins un dossier dans la famille ;
//    counts  : pour chaque jeu, le nombre de personnes qui y ont un dossier ;
//    q       : mots cherchés dans l'email, le prénom et le nom (sans tenir compte
//              de la casse ni des accents) ; vide → tout le monde ;
//    results : une ligne par personne, de la plus récemment active à la moins
//              récente (updatedAt : sa dernière activité, tous jeux confondus) ;
//    classes : pour chaque jeu où elle a un dossier, { updatedAt, summary }
//              (summary : quelques chiffres du dossier, voir summarizeProgress).
import { prisma } from "@/lib/prisma";
import { gameFamily, parseGame } from "@/lib/jeux";
import { gamesJson as json, gamesPreflight } from "@/lib/jeux-http";
import { checkGamesAdmin, foldText, summarizeProgress, type ProgressSummary } from "@/lib/jeux-admin";

export const dynamic = "force-dynamic";

const MAX_RESULTS = 200;

export function OPTIONS(request: Request) {
  return gamesPreflight(request, "GET, OPTIONS");
}

type Person = {
  user: { id: string; firstName: string; lastName: string | null; email: string };
  updatedAt: Date;
  rows: { id: string; game: string; updatedAt: Date }[];
};

export async function GET(request: Request) {
  const admin = await checkGamesAdmin();
  if (admin.status === "unauthenticated") return json(request, { error: "unauthenticated" }, 401);
  if (admin.status === "forbidden") return json(request, { error: "forbidden", email: admin.email }, 403);

  const url = new URL(request.url);
  const game = parseGame(url.searchParams.get("game"));
  if (!game) return json(request, { error: "game" }, 400);
  const family = [...gameFamily(game)];
  const terms = foldText(url.searchParams.get("q")).split(/\s+/).filter(Boolean).slice(0, 6);

  // Du plus récent au plus ancien : la première ligne rencontrée pour une
  // personne porte donc sa dernière activité.
  const rows = await prisma.gameProgress.findMany({
    where: { game: { in: family } },
    orderBy: { updatedAt: "desc" },
    select: {
      id: true,
      game: true,
      updatedAt: true,
      user: { select: { id: true, firstName: true, lastName: true, email: true } },
    },
  });

  const people = new Map<string, Person>();
  const counts: Record<string, number> = Object.fromEntries(family.map((g) => [g, 0]));
  for (const row of rows) {
    counts[row.game] = (counts[row.game] ?? 0) + 1;
    const person = people.get(row.user.id);
    if (person) person.rows.push({ id: row.id, game: row.game, updatedAt: row.updatedAt });
    else people.set(row.user.id, { user: row.user, updatedAt: row.updatedAt, rows: [{ id: row.id, game: row.game, updatedAt: row.updatedAt }] });
  }

  const everyone = [...people.values()];
  const matching = terms.length
    ? everyone.filter((person) => {
        const haystack = foldText(`${person.user.email} ${person.user.firstName} ${person.user.lastName ?? ""}`);
        return terms.every((term) => haystack.includes(term));
      })
    : everyone;
  const page = matching.slice(0, MAX_RESULTS);
  const details = await prisma.gameProgress.findMany({
    where: { id: { in: page.flatMap((person) => person.rows.map((row) => row.id)) } },
    select: { id: true, data: true },
  });
  const dataById = new Map(details.map((row) => [row.id, row.data]));

  return json(request, {
    admin: { firstName: admin.user.firstName, email: admin.user.email },
    games: family,
    players: everyone.length,
    counts,
    total: matching.length,
    results: page.map((person) => ({
      id: person.user.id,
      firstName: person.user.firstName,
      lastName: person.user.lastName ?? "",
      email: person.user.email,
      updatedAt: person.updatedAt.toISOString(),
      classes: Object.fromEntries(
        person.rows.map((row): [string, { updatedAt: string; summary: ProgressSummary }] => [
          row.game,
          { updatedAt: row.updatedAt.toISOString(), summary: summarizeProgress(dataById.get(row.id)) },
        ]),
      ),
    })),
  });
}
