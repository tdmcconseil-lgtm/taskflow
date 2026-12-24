import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth/session";
import { gamesHomeUrl, pageUrl, parsePage } from "@/lib/jeux";

// Connexion depuis une page des jeux du portail (getrida.com/jeux/…) : le bouton
// « Se connecter » de la page mène ici.
//   ?jeu=<page>   page vers laquelle revenir une fois connecté (accueil ou un jeu)
// Déjà connecté : retour immédiat au jeu. Sinon : départ vers le compte commun
// (/auth/start), qui ramène ici, puis au jeu. Le jeu lit alors la progression du
// compte par /api/jeux/progress.
//
// Redirections RELATIVES vers l'application (derrière Caddy, request.url pointe
// sur l'origine interne : voir app/logout/route.ts) ; ABSOLUE vers le portail.
export const dynamic = "force-dynamic";

function redirect(location: string) {
  return new NextResponse(null, { status: 307, headers: { Location: location, "cache-control": "no-store" } });
}

export async function GET(request: NextRequest) {
  const sp = request.nextUrl.searchParams;
  const game = parsePage(sp.get("jeu"));
  if (!game) return redirect(gamesHomeUrl());

  const session = await getSession();
  const user = session
    ? await prisma.user.findUnique({ where: { id: session.userId }, select: { id: true } })
    : null;
  if (user) return redirect(pageUrl(game));

  // Déjà passé par la connexion sans obtenir de session (demande annulée, compte
  // non rattachable…) : on rend la main au jeu plutôt que de boucler.
  if (sp.get("retour") === "1") return redirect(pageUrl(game));

  const next = `/jeux/connexion?jeu=${game}&retour=1`;
  return redirect(`/auth/start?next=${encodeURIComponent(next)}`);
}
