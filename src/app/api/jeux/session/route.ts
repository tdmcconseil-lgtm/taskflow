// Qui est connecté ? Appelée par les pages des jeux du portail (getrida.com/jeux/…)
// qui n'enregistrent rien elles-mêmes (la page qui liste les jeux) : elles restent
// masquées derrière « Se connecter » tant que la réponse est 401.
//  - GET → { user: { id, firstName } } ou 401. Pour qui a accès à l'administration
//    des jeux, user porte aussi admin: true (les pages lui montrent alors les liens
//    vers l'administration).
import { currentPlayer, gamesJson, gamesPreflight, playerJson } from "@/lib/jeux-http";

export const dynamic = "force-dynamic";

export function OPTIONS(request: Request) {
  return gamesPreflight(request, "GET, OPTIONS");
}

export async function GET(request: Request) {
  const user = await currentPlayer();
  if (!user) return gamesJson(request, { error: "unauthenticated" }, 401);
  return gamesJson(request, { user: playerJson(user) });
}
