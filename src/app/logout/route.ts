import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { accountConfig, endSessionUrl, ID_TOKEN_COOKIE } from "@/lib/auth/account";

// Déconnexion par GET : efface le cookie de session puis renvoie vers `next`
// (défaut /login). Sert notamment quand un cookie signé reste valide mais que le
// compte n'existe plus (ex. base purgée) : requireUser() y renvoie pour NETTOYER
// le cookie. Sans ça, le proxy optimiste (signature seule) reboucle /app ↔ /login.
// Hors du matcher du proxy (/app, /login, /signup) : aucun contrôle ne s'y applique.
//
// Compte commun getRIDA actif : on ferme aussi la session de compte.getrida.com
// (déconnexion de toutes les applis getRIDA), qui renvoie ensuite vers `next`.
const COOKIE_NAME = "tf_session";

export function GET(request: NextRequest) {
  const next = request.nextUrl.searchParams.get("next");
  // On n'accepte qu'un chemin interne absolu (pas d'URL externe « //evil.com »).
  const safe = next && next.startsWith("/") && !next.startsWith("//") ? next : null;
  const config = accountConfig();
  const idToken = request.cookies.get(ID_TOKEN_COOKIE)?.value ?? null;
  // Redirection RELATIVE (et non new URL(target, request.url)) : derrière Caddy,
  // request.url pointe sur l'origine INTERNE (localhost:3001) et enverrait le
  // navigateur sur localhost. Une Location relative est résolue par le navigateur
  // contre l'URL publique qu'il a demandée. On efface le cookie au passage.
  const target = config ? endSessionUrl(config, idToken, safe ?? "/") : (safe ?? "/login");
  const res = new NextResponse(null, { status: 307, headers: { Location: target } });
  res.cookies.delete(COOKIE_NAME);
  res.cookies.delete(ID_TOKEN_COOKIE);
  return res;
}
