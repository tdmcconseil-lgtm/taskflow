import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { jwtVerify } from "jose";
import { locales, defaultLocale, LOCALE_COOKIE, type Locale } from "@/lib/i18n/config";

// Next.js 16 : le middleware s'appelle désormais « proxy ».
// Contrôle optimiste de session (signature du cookie) — la vérification réelle
// (existence de l'utilisateur) se fait dans les pages/actions via le DAL.
//
// Voie B (routing par langue) : les SEULES routes publiques (`/`, `/login`,
// `/signup`) sont servies sous un préfixe de langue (`/fr`, `/en/login`, …).
// Le proxy réécrit `/fr/login` → `/login` en interne et transmet la langue via
// l'en-tête de requête `x-locale` (lu par getLocale). L'espace authentifié
// (`/app/...`) n'est JAMAIS préfixé. La racine nue et les routes publiques sans
// préfixe sont redirigées (307) vers leur version préfixée (langue détectée).

const COOKIE_NAME = "tf_session";

// Routes publiques indexables. DOIT rester synchronisé avec PUBLIC_ROUTES dans
// src/lib/seo/urls.ts (ce sont les seules routes préfixées par langue).
const PUBLIC_PATHS = new Set(["/", "/login", "/signup"]);

// Pages comparatives dédiées `/comparatif/<slug>` : publiques et préfixées par
// langue au même titre. Chemin dynamique → testé à part de PUBLIC_PATHS (exact).
const COMPARATIF_SLUGS = new Set(["asana", "monday", "trello", "notion", "clickup"]);

function isPublicPath(innerPath: string): boolean {
  if (PUBLIC_PATHS.has(innerPath)) return true;
  const m = /^\/comparatif\/([^/]+)$/.exec(innerPath);
  return m !== null && COMPARATIF_SLUGS.has(m[1]);
}

function isLocale(value: string | undefined | null): value is Locale {
  return !!value && (locales as readonly string[]).includes(value);
}

function secret(): Uint8Array {
  return new TextEncoder().encode(process.env.AUTH_SECRET ?? "");
}

// Langue détectée pour la racine nue / les routes publiques sans préfixe :
// cookie `tf_lang` (choix mémorisé / compte) d'abord, sinon Accept-Language,
// sinon défaut. Même logique que getLocale() (src/lib/i18n/server.ts), mais à
// partir de l'objet NextRequest (le proxy n'a pas accès à cookies()/headers()).
function detectLocale(request: NextRequest): Locale {
  const fromCookie = request.cookies.get(LOCALE_COOKIE)?.value;
  if (isLocale(fromCookie)) return fromCookie;

  const accept = request.headers.get("accept-language") ?? "";
  for (const part of accept.split(",")) {
    const code = part.split(";")[0]?.trim().slice(0, 2).toLowerCase();
    if (isLocale(code)) return code;
  }
  return defaultLocale;
}

export async function proxy(request: NextRequest) {
  const token = request.cookies.get(COOKIE_NAME)?.value;
  let valid = false;
  if (token) {
    try {
      await jwtVerify(token, secret());
      valid = true;
    } catch {
      valid = false;
    }
  }

  const { pathname } = request.nextUrl;

  // Segment de langue éventuel en tête de chemin : "/fr/login" → ["","fr","login"].
  const segments = pathname.split("/");
  const hasLocalePrefix = isLocale(segments[1]);

  // Chemin « interne » (logique), sans préfixe de langue.
  // "/fr/login" → "/login" ; "/fr" → "/" ; "/app/x" (non préfixé) → "/app/x".
  const stripped = hasLocalePrefix ? `/${segments.slice(2).join("/")}` : pathname;
  const innerPath = stripped === "" ? "/" : stripped;

  const isApp = innerPath.startsWith("/app");
  const isAuthPage = innerPath === "/login" || innerPath === "/signup";
  const isPublic = isPublicPath(innerPath);

  // --- Espace authentifié (jamais préfixé par langue) -----------------------
  if (isApp) {
    if (hasLocalePrefix) {
      // `/fr/app/...` n'existe pas : on renvoie vers l'app non préfixée.
      const url = request.nextUrl.clone();
      url.pathname = innerPath;
      return NextResponse.redirect(url);
    }
    if (!valid) {
      // Vers la page de connexion préfixée, dans la langue détectée.
      // On garde la page demandée (lien d'un email…) pour y revenir une fois connecté.
      const url = request.nextUrl.clone();
      url.pathname = `/${detectLocale(request)}/login`;
      url.search = `?next=${encodeURIComponent(pathname + request.nextUrl.search)}`;
      return NextResponse.redirect(url);
    }
    // La langue de l'app vient du cookie : on neutralise tout `x-locale` entrant
    // (il ne doit être posé QUE par le proxy, sur les routes publiques).
    const requestHeaders = new Headers(request.headers);
    requestHeaders.set("x-pathname", pathname);
    requestHeaders.delete("x-locale");
    return NextResponse.next({ request: { headers: requestHeaders } });
  }

  // --- Visiteur déjà connecté sur une page d'auth → son espace --------------
  if (isAuthPage && valid) {
    const url = request.nextUrl.clone();
    url.pathname = "/app";
    return NextResponse.redirect(url);
  }

  // --- Routes publiques préfixées (`/fr`, `/en/login`, …) -------------------
  if (hasLocalePrefix && isPublic) {
    const locale = segments[1] as Locale;

    const requestHeaders = new Headers(request.headers);
    requestHeaders.set("x-locale", locale); // URL fait autorité (getLocale)
    requestHeaders.set("x-pathname", pathname);

    const url = request.nextUrl.clone();
    url.pathname = innerPath; // réécriture interne, l'URL affichée reste préfixée
    const response = NextResponse.rewrite(url, { request: { headers: requestHeaders } });

    // Mémorise le choix EXPLICITE (langue dans l'URL) pour garder l'espace
    // authentifié cohérent aux visites suivantes. On n'écrit que si ça change.
    if (request.cookies.get(LOCALE_COOKIE)?.value !== locale) {
      response.cookies.set(LOCALE_COOKIE, locale, {
        path: "/",
        maxAge: 60 * 60 * 24 * 365,
        sameSite: "lax",
      });
    }
    return response;
  }

  // --- Routes publiques SANS préfixe → version préfixée (307) ---------------
  // Racine nue `/` → `/fr` (langue détectée, sans créer de cookie), et
  // `/login` / `/signup` → `/<locale>/login|signup`.
  if (!hasLocalePrefix && isPublic) {
    const url = request.nextUrl.clone();
    url.pathname = `/${detectLocale(request)}${innerPath === "/" ? "" : innerPath}`;
    return NextResponse.redirect(url);
  }

  // Préfixe de langue sur un chemin non public (inattendu) : laisse Next 404.
  return NextResponse.next();
}

export const config = {
  // DOIT rester synchronisé avec `locales` (src/lib/i18n/config.ts).
  matcher: [
    "/",
    "/:locale(fr|en|es|de|it|pt|nl|pl|tr|sv|da|fi|cs|zh|ja)/:path*",
    "/app/:path*",
    "/login",
    "/signup",
    // Pages comparatives sans préfixe → redirigées (307) vers la version
    // préfixée par langue (la variante préfixée passe par `/:locale/:path*`).
    "/comparatif/:app",
  ],
};
