// Côté serveur : détermine la langue active et charge le bon dictionnaire.
// Voie B : sur les pages publiques, la langue vient de l'URL (`/fr`, `/en`…),
// transmise par le proxy via l'en-tête `x-locale` — c'est la source prioritaire,
// pour que l'URL fasse autorité dès la 1re requête. À défaut (espace authentifié,
// non préfixé), on retombe sur le cookie `tf_lang`, puis l'en-tête Accept-Language
// du navigateur, puis la langue par défaut.
import { cookies, headers } from "next/headers";
import { locales, defaultLocale, LOCALE_COOKIE, type Locale } from "./config";
import type { Dictionary } from "./dictionaries/fr";

const dictionaries: Record<Locale, () => Promise<Dictionary>> = {
  fr: () => import("./dictionaries/fr").then((m) => m.default),
  en: () => import("./dictionaries/en").then((m) => m.default),
  es: () => import("./dictionaries/es").then((m) => m.default),
  de: () => import("./dictionaries/de").then((m) => m.default),
  it: () => import("./dictionaries/it").then((m) => m.default),
  pt: () => import("./dictionaries/pt").then((m) => m.default),
  nl: () => import("./dictionaries/nl").then((m) => m.default),
  pl: () => import("./dictionaries/pl").then((m) => m.default),
  tr: () => import("./dictionaries/tr").then((m) => m.default),
  sv: () => import("./dictionaries/sv").then((m) => m.default),
  da: () => import("./dictionaries/da").then((m) => m.default),
  fi: () => import("./dictionaries/fi").then((m) => m.default),
  cs: () => import("./dictionaries/cs").then((m) => m.default),
  zh: () => import("./dictionaries/zh").then((m) => m.default),
  ja: () => import("./dictionaries/ja").then((m) => m.default),
};

function isLocale(value: string | undefined | null): value is Locale {
  return !!value && (locales as readonly string[]).includes(value);
}

export async function getLocale(): Promise<Locale> {
  const h = await headers();

  // 1) Langue imposée par l'URL publique (proxy → en-tête `x-locale`).
  const fromUrl = h.get("x-locale");
  if (isLocale(fromUrl)) return fromUrl;

  // 2) Choix mémorisé (cookie / compte), utilisé hors routes préfixées.
  const fromCookie = (await cookies()).get(LOCALE_COOKIE)?.value;
  if (isLocale(fromCookie)) return fromCookie;

  const accept = h.get("accept-language") ?? "";
  for (const part of accept.split(",")) {
    const code = part.split(";")[0]?.trim().slice(0, 2).toLowerCase();
    if (isLocale(code)) return code;
  }
  return defaultLocale;
}

export async function getDictionary(locale?: Locale): Promise<Dictionary> {
  return dictionaries[locale ?? (await getLocale())]();
}

// Traduit une clé d'erreur (message Zod devenu clé, ou clé directe) en message
// localisé ; repli sur « données invalides » si la clé est inconnue.
export function zodError(t: Dictionary, key: string | undefined): string {
  return (t.errors as Record<string, string>)[key ?? ""] ?? t.errors.invalidData;
}
