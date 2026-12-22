import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { gameUrl, gamesHomeUrl, parseGame } from "@/lib/jeux";

// Retour vers la page d'un jeu du portail (après la déconnexion, voir
// /jeux/deconnexion). Seuls les jeux connus sont acceptés : jamais une adresse libre.
export const dynamic = "force-dynamic";

export function GET(request: NextRequest) {
  const game = parseGame(request.nextUrl.searchParams.get("jeu"));
  return new NextResponse(null, {
    status: 307,
    headers: { Location: game ? gameUrl(game) : gamesHomeUrl(), "cache-control": "no-store" },
  });
}
