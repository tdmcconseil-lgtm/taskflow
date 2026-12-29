// Joueurs d'un jeu du portail, pour l'administration (lecture seule, accès
// réservé : voir src/lib/jeux-admin.ts).
//  - GET ?game=<jeu>&q=<recherche>
//      → { admin, players, count, played, total, results: [{ id, firstName, lastName, email, updatedAt, summary }] }
//    players: nombre de personnes ayant un dossier dans ce jeu, toutes classes
//             confondues (une personne qui joue dans deux classes compte une fois) ;
//    count  : nombre de personnes ayant un dossier dans ce jeu (cette classe) ;
//    played : parmi elles, celles qui ont terminé au moins une partie ;
//    q      : mots cherchés dans l'email, le prénom et le nom (sans tenir compte
//             de la casse ni des accents) ; vide → les dossiers les plus récents.
import { prisma } from "@/lib/prisma";
import { gameFamily, parseGame } from "@/lib/jeux";
import { gamesJson as json, gamesPreflight } from "@/lib/jeux-http";
import { checkGamesAdmin, foldText } from "@/lib/jeux-admin";

export const dynamic = "force-dynamic";

const MAX_RESULTS = 50;

export function OPTIONS(request: Request) {
  return gamesPreflight(request, "GET, OPTIONS");
}

function num(value: unknown): number {
  return typeof value === "number" && Number.isFinite(value) ? value : 0;
}

// Quelques chiffres tirés de l'état du jeu, pour la liste. L'état est écrit par
// le navigateur du joueur : on n'y lit que des nombres.
function summarize(data: unknown) {
  const d = typeof data === "object" && data !== null && !Array.isArray(data) ? (data as Record<string, unknown>) : {};
  const stars = typeof d.stars === "object" && d.stars !== null ? Object.values(d.stars as Record<string, unknown>) : [];
  return {
    xp: num(d.xp),
    games: num(d.games),
    stars: stars.reduce<number>((total, value) => total + num(value), 0),
    unlocked: num(d.unlocked),
  };
}

export async function GET(request: Request) {
  const admin = await checkGamesAdmin();
  if (admin.status === "unauthenticated") return json(request, { error: "unauthenticated" }, 401);
  if (admin.status === "forbidden") return json(request, { error: "forbidden", email: admin.email }, 403);

  const url = new URL(request.url);
  const game = parseGame(url.searchParams.get("game"));
  if (!game) return json(request, { error: "game" }, 400);
  const terms = foldText(url.searchParams.get("q")).split(/\s+/).filter(Boolean).slice(0, 6);

  const [rows, played, players] = await Promise.all([
    prisma.gameProgress.findMany({
      where: { game },
      orderBy: { updatedAt: "desc" },
      select: {
        id: true,
        updatedAt: true,
        user: { select: { id: true, firstName: true, lastName: true, email: true } },
      },
    }),
    prisma.gameProgress.count({ where: { game, data: { path: ["games"], gt: 0 } } }),
    prisma.gameProgress.findMany({ where: { game: { in: [...gameFamily(game)] } }, distinct: ["userId"], select: { userId: true } }),
  ]);

  const matching = terms.length
    ? rows.filter((row) => {
        const haystack = foldText(`${row.user.email} ${row.user.firstName} ${row.user.lastName ?? ""}`);
        return terms.every((term) => haystack.includes(term));
      })
    : rows;
  const page = matching.slice(0, MAX_RESULTS);
  const details = await prisma.gameProgress.findMany({
    where: { id: { in: page.map((row) => row.id) } },
    select: { id: true, data: true },
  });
  const dataById = new Map(details.map((row) => [row.id, row.data]));

  return json(request, {
    admin: { firstName: admin.user.firstName, email: admin.user.email },
    players: players.length,
    count: rows.length,
    played,
    total: matching.length,
    results: page.map((row) => ({
      id: row.user.id,
      firstName: row.user.firstName,
      lastName: row.user.lastName ?? "",
      email: row.user.email,
      updatedAt: row.updatedAt.toISOString(),
      summary: summarize(dataById.get(row.id)),
    })),
  });
}
