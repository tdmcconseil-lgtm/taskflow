import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { gamesHomeUrl, parsePage } from "@/lib/jeux";

// Déconnexion depuis un jeu du portail : même déconnexion que partout ailleurs
// (/logout : session de l'application et compte commun), puis retour au jeu par
// /jeux/retour. /logout n'accepte qu'un chemin interne comme page de retour,
// d'où ce passage par /jeux/retour, qui redirige vers le portail.
export const dynamic = "force-dynamic";

export function GET(request: NextRequest) {
  const game = parsePage(request.nextUrl.searchParams.get("jeu"));
  const location = game
    ? `/logout?next=${encodeURIComponent(`/jeux/retour?jeu=${game}`)}`
    : gamesHomeUrl();
  return new NextResponse(null, { status: 307, headers: { Location: location, "cache-control": "no-store" } });
}
