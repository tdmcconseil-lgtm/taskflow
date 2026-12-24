import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { gamesHomeUrl, pageUrl, parsePage } from "@/lib/jeux";

// Retour vers la page d'un jeu du portail (après la déconnexion, voir
// /jeux/deconnexion). Seules les pages connues sont acceptées : jamais une adresse libre.
export const dynamic = "force-dynamic";

export function GET(request: NextRequest) {
  const game = parsePage(request.nextUrl.searchParams.get("jeu"));
  return new NextResponse(null, {
    status: 307,
    headers: { Location: game ? pageUrl(game) : gamesHomeUrl(), "cache-control": "no-store" },
  });
}
