import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { accountConfig, buildAuthorizeUrl, OIDC_COOKIE, safeNext } from "@/lib/auth/account";
import { locales, LOCALE_COOKIE } from "@/lib/i18n/config";

// Départ vers le compte commun getRIDA (compte.getrida.com).
//   ?next=/app/…   page où revenir une fois connecté (lien d'un email, page demandée…)
//   ?hint=email    adresse préremplie (invitation)
//   ?signup=1      ouvre directement la création de compte
export function GET(request: NextRequest) {
  const config = accountConfig();
  const sp = request.nextUrl.searchParams;
  const next = safeNext(sp.get("next"));
  // Compte commun non configuré : ancienne page de connexion.
  if (!config) {
    return new NextResponse(null, { status: 307, headers: { Location: sp.get("signup") ? "/signup" : "/login" } });
  }

  const lang = request.cookies.get(LOCALE_COOKIE)?.value;
  const { url, start } = buildAuthorizeUrl(config, {
    next,
    locale: lang && (locales as readonly string[]).includes(lang) ? lang : undefined,
    loginHint: sp.get("hint") ?? undefined,
    signup: sp.get("signup") === "1",
  });

  const res = NextResponse.redirect(url, 307);
  res.cookies.set(OIDC_COOKIE, Buffer.from(JSON.stringify(start)).toString("base64url"), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/auth",
    maxAge: 600,
  });
  return res;
}
