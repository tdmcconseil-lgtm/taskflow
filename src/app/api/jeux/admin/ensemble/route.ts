// Vue d'ensemble des joueurs des jeux du portail, tous jeux, matières et classes
// réunis, pour l'administration (lecture seule, accès réservé : voir
// src/lib/jeux-admin.ts).
//  - GET ?q=<recherche>[&game=<jeu>]
//      → { admin, games, players, counts, total,
//          results: [{ id, firstName, lastName, email, updatedAt, classes }] }
//    game    : absent → tous les jeux du portail ; sinon, seulement la famille de
//              ce jeu (voir gameFamily) ;
//    games   : les jeux couverts par la réponse ;
//    players : nombre de personnes ayant au moins un dossier dans ces jeux ;
//    counts  : pour chaque jeu, le nombre de personnes qui y ont un dossier ;
//    q       : mots cherchés dans l'email, le prénom et le nom (sans tenir compte
//              de la casse ni des accents) ; vide → tout le monde ;
//    results : une ligne par personne, de la plus récemment active à la moins
//              récente (updatedAt : sa dernière activité, tous jeux confondus) ;
//    classes : pour chaque jeu où elle a un dossier, { updatedAt, summary }
//              (summary : quelques chiffres du dossier, voir summarizeGame).
import { prisma } from "@/lib/prisma";
import { GAME_SLUGS, gameFamily, parseGame } from "@/lib/jeux";
import { gamesJson as json, gamesPreflight } from "@/lib/jeux-http";
import { checkGamesAdmin, foldText, summarizeGame } from "@/lib/jeux-admin";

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
  const asked = url.searchParams.get("game");
  const game = parseGame(asked);
  if (asked !== null && !game) return json(request, { error: "game" }, 400);
  const family = game ? [...gameFamily(game)] : [...GAME_SLUGS];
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
        person.rows.map((row) => [row.game, { updatedAt: row.updatedAt.toISOString(), summary: summarizeGame(row.game, dataById.get(row.id)) }]),
      ),
    })),
  });
}
