import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { createSession } from "@/lib/auth/session";
import { composeName } from "@/lib/name";
import {
  accountConfig,
  exchangeCode,
  ID_TOKEN_COOKIE,
  OIDC_COOKIE,
  safeNext,
  type AccountIdentity,
  type OidcStart,
} from "@/lib/auth/account";
import { locales, LOCALE_COOKIE } from "@/lib/i18n/config";

// Retour du compte commun getRIDA : vérifie la demande, lit l'identité, retrouve
// (ou crée) l'utilisateur getRIDA correspondant, ouvre la session puis renvoie
// vers la page demandée au départ.

// Redirection RELATIVE : derrière Caddy, request.url pointe sur l'origine interne
// (voir app/logout/route.ts).
function redirectTo(location: string) {
  const res = new NextResponse(null, { status: 307, headers: { Location: location } });
  res.cookies.set(OIDC_COOKIE, "", { path: "/auth", maxAge: 0 });
  return res;
}

function readStart(request: NextRequest): OidcStart | null {
  const raw = request.cookies.get(OIDC_COOKIE)?.value;
  if (!raw) return null;
  try {
    const v = JSON.parse(Buffer.from(raw, "base64url").toString("utf8")) as OidcStart;
    return v.state && v.verifier ? v : null;
  } catch {
    return null;
  }
}

/** Utilisateur getRIDA lié à ce compte : par identifiant du compte, sinon par email vérifié, sinon créé. */
async function findOrCreateUser(identity: AccountIdentity) {
  const linked = await prisma.user.findUnique({ where: { accountSub: identity.sub } });
  if (linked) return linked;

  // Un compte n'est rattaché par l'email que si le compte commun a vérifié l'adresse.
  if (!identity.emailVerified) return null;
  const byEmail = await prisma.user.findUnique({ where: { email: identity.email } });
  if (byEmail) {
    if (byEmail.accountSub) return null; // déjà rattaché à un autre compte : on ne détourne pas
    return prisma.user.update({ where: { id: byEmail.id }, data: { accountSub: identity.sub } });
  }

  const firstName = identity.firstName || identity.email.split("@")[0];
  return prisma.user.create({
    data: {
      firstName,
      lastName: identity.lastName,
      name: composeName(firstName, identity.lastName),
      email: identity.email,
      accountSub: identity.sub,
    },
  });
}

export async function GET(request: NextRequest) {
  const config = accountConfig();
  if (!config) return redirectTo("/login");

  const sp = request.nextUrl.searchParams;
  const start = readStart(request);
  const next = safeNext(start?.next);

  // Demande expirée, refusée ou falsifiée : on recommence proprement.
  if (!start || sp.get("state") !== start.state) {
    return redirectTo(`/auth/start?next=${encodeURIComponent(next)}`);
  }
  const code = sp.get("code");
  if (!code) return redirectTo("/");

  let user;
  let idToken: string | null = null;
  try {
    const result = await exchangeCode(config, code, start.verifier);
    idToken = result.idToken;
    user = await findOrCreateUser(result.identity);
  } catch (e) {
    console.error("[compte commun] retour en échec :", e);
    return redirectTo("/");
  }
  if (!user) {
    console.error("[compte commun] identité non rattachable (email non vérifié ou déjà lié)");
    return redirectTo("/");
  }

  await createSession({ userId: user.id });
  const res = redirectTo(next);
  if (idToken) {
    res.cookies.set(ID_TOKEN_COOKIE, idToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });
  }
  // Langue préférée du compte getRIDA, comme à l'ancienne connexion.
  if (user.locale && (locales as readonly string[]).includes(user.locale)) {
    res.cookies.set(LOCALE_COOKIE, user.locale, { path: "/", maxAge: 60 * 60 * 24 * 365, sameSite: "lax" });
  }
  return res;
}
