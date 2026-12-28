// Dossier d'un joueur dans un jeu du portail, pour l'administration (lecture
// seule, accès réservé : voir src/lib/jeux-admin.ts).
//  - GET ?game=<jeu> → { user: { id, firstName, lastName, email, createdAt },
//                        progress: { data, createdAt, updatedAt } }
//    `data` est l'état du jeu tel que le jeu l'enregistre (voir /api/jeux/progress).
import { prisma } from "@/lib/prisma";
import { parseGame } from "@/lib/jeux";
import { gamesJson as json, gamesPreflight } from "@/lib/jeux-http";
import { checkGamesAdmin } from "@/lib/jeux-admin";

export const dynamic = "force-dynamic";

export function OPTIONS(request: Request) {
  return gamesPreflight(request, "GET, OPTIONS");
}

export async function GET(request: Request, context: { params: Promise<{ id: string }> }) {
  const admin = await checkGamesAdmin();
  if (admin.status === "unauthenticated") return json(request, { error: "unauthenticated" }, 401);
  if (admin.status === "forbidden") return json(request, { error: "forbidden", email: admin.email }, 403);

  const game = parseGame(new URL(request.url).searchParams.get("game"));
  if (!game) return json(request, { error: "game" }, 400);
  const { id } = await context.params;

  const row = await prisma.gameProgress.findUnique({
    where: { userId_game: { userId: id, game } },
    select: {
      data: true,
      createdAt: true,
      updatedAt: true,
      user: { select: { id: true, firstName: true, lastName: true, email: true, createdAt: true } },
    },
  });
  if (!row) return json(request, { error: "not_found" }, 404);

  return json(request, {
    user: {
      id: row.user.id,
      firstName: row.user.firstName,
      lastName: row.user.lastName ?? "",
      email: row.user.email,
      createdAt: row.user.createdAt.toISOString(),
    },
    progress: {
      data: row.data,
      createdAt: row.createdAt.toISOString(),
      updatedAt: row.updatedAt.toISOString(),
    },
  });
}
