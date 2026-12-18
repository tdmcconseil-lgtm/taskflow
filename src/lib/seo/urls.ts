// Fondations SEO — point UNIQUE de construction des URLs et des metadata des
// pages publiques. Tout (canonical, openGraph.url, entrées sitemap, host /
// sitemap de robots) passe par ici : aucune URL concaténée « en dur » ailleurs.
//
// ✅ VOIE B (routing par langue dans l'URL) : chaque page publique est servie
// sous `/<locale>` (`/fr`, `/en`, …) et déclare ses alternatives `hreflang`.
// La langue vient désormais de l'URL (préfixe résolu par `src/proxy.ts`, qui
// réécrit `/fr/login` → `/login` + en-tête `x-locale`), avec repli cookie
// `tf_lang` / Accept-Language pour l'espace authentifié (non préfixé).
// Les 15 langues sont indexables (une URL distincte + hreflang réciproques).

import type { Metadata } from "next";
import { locales, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries/fr";

// Base absolue du site. Même source que le reste de l'app (password-reset,
// stripe, workspaces, notify-dispatch) : prod = https://project.getrida.com,
// dev = http://localhost:3001. Sans slash final.
export const APP_URL = (process.env.APP_URL ?? "http://localhost:3001").replace(
  /\/+$/,
  "",
);

/**
 * Construit une URL absolue pour un chemin public.
 *
 * Voie B : si `locale` est fourni, l'URL est préfixée par `/<locale>` (URL
 * indexable propre à la langue). Sans `locale`, l'URL reste NON préfixée : c'est
 * la « racine nue » détectée (utilisée pour `x-default` et pour `sitemap.xml` /
 * `robots.txt`, qui ne sont jamais préfixés).
 */
export function buildUrl(path: string, locale?: Locale): string {
  const prefix = locale ? `/${locale}` : "";
  const normalized = path === "/" ? "" : `/${path.replace(/^\/+/, "")}`;
  return `${APP_URL}${prefix}${normalized}` || `${APP_URL}/`;
}

/**
 * Chemin RELATIF localisé pour un lien interne entre pages publiques
 * (ex. `/fr/comparatif/asana`). Même préfixe `/<locale>` que `buildUrl`, mais
 * sans l'origine absolue : à utiliser dans les `href` des liens internes du
 * site public, pour viser directement l'URL dans la langue courante et ÉVITER
 * le double saut 307 du proxy (qui redirigerait une URL nue `/comparatif/asana`
 * vers sa version préfixée). À réserver aux routes publiques préfixées.
 */
export function buildLocalePath(path: string, locale: Locale): string {
  const normalized = path === "/" ? "" : `/${path.replace(/^\/+/, "")}`;
  return `/${locale}${normalized}`;
}

// Code hreflang (BCP-47) associé à chaque locale interne. Identité dans la
// plupart des cas ; deux arbitrages documentés (voir description de PR) :
//   • zh → `zh-Hans` (chinois simplifié, cohérent avec le contenu) ;
//   • pt → `pt` (générique : le dictionnaire n'est ni pt-PT ni pt-BR marqué).
// Note : ceci est le code HREFLANG (ciblage linguistique), distinct de
// `ogLocale()` (format `og:locale`, où zh reste `zh_CN`).
export function hreflang(locale: Locale): string {
  const map: Record<Locale, string> = {
    fr: "fr",
    en: "en",
    es: "es",
    de: "de",
    it: "it",
    pt: "pt",
    nl: "nl",
    pl: "pl",
    tr: "tr",
    sv: "sv",
    da: "da",
    fi: "fi",
    cs: "cs",
    zh: "zh-Hans",
    ja: "ja",
  };
  return map[locale];
}

/**
 * Table `hreflang → URL` d'une page publique : une entrée par langue (clé
 * BCP-47) + `x-default` vers la racine nue (sans préfixe, langue auto-détectée).
 * Source UNIQUE consommée par `buildPageMetadata` (balises `<link alternate>`)
 * et par `sitemap.ts` (`alternates.languages`), pour garantir la réciprocité.
 */
export function buildLanguageAlternates(path: string): Record<string, string> {
  const languages: Record<string, string> = {};
  for (const locale of locales) {
    languages[hreflang(locale)] = buildUrl(path, locale);
  }
  languages["x-default"] = buildUrl(path);
  return languages;
}

/** Mappe une locale interne vers un code OpenGraph (`og:locale`). */
export function ogLocale(locale: Locale): string {
  const map: Record<Locale, string> = {
    fr: "fr_FR",
    en: "en_US",
    es: "es_ES",
    de: "de_DE",
    it: "it_IT",
    pt: "pt_PT",
    nl: "nl_NL",
    pl: "pl_PL",
    tr: "tr_TR",
    sv: "sv_SE",
    da: "da_DK",
    fi: "fi_FI",
    cs: "cs_CZ",
    zh: "zh_CN",
    ja: "ja_JP",
  };
  return map[locale];
}

// Fréquence de changement des pages publiques pour le sitemap.
type ChangeFrequency = NonNullable<
  import("next").MetadataRoute.Sitemap[number]["changeFrequency"]
>;

/** Une page publique indexable, décrite une seule fois et consommée partout. */
export type PublicRoute = {
  /** Chemin sans préfixe de langue (voie A). */
  path: string;
  /** Clé de la table `t.seo` portant { title, description } de la page. */
  seoKey: keyof Dictionary["seo"]["pages"];
  changeFrequency: ChangeFrequency;
  priority: number;
  /** Présence dans sitemap.xml. L'accueil prime ; login/signup secondaires. */
  inSitemap: boolean;
};

// Liste UNIQUE des pages publiques. `sitemap.ts` et generateMetadata la
// consomment. En voie B, on multipliera chaque entrée par `locales`.
export const PUBLIC_ROUTES: readonly PublicRoute[] = [
  { path: "/", seoKey: "home", changeFrequency: "weekly", priority: 1, inSitemap: true },
  { path: "/login", seoKey: "login", changeFrequency: "monthly", priority: 0.3, inSitemap: true },
  { path: "/signup", seoKey: "signup", changeFrequency: "monthly", priority: 0.5, inSitemap: true },
  // Pages comparatives dédiées « getRIDA vs <app> » / « alternative à <app> »
  // (acquisition SEO). Route dynamique src/app/comparatif/[app]/page.tsx +
  // generateStaticParams sur ces 5 slugs. Le tableau d'accueil (section
  // #comparatif) reste en place : ces pages l'approfondissent, concurrent par
  // concurrent. En voie B, chaque entrée est multipliée par `locales`
  // (sitemap.ts) et porte ses 15 hreflang. DOIT rester synchronisé avec les
  // chemins publics du proxy (src/proxy.ts).
  { path: "/comparatif/asana", seoKey: "comparatifAsana", changeFrequency: "monthly", priority: 0.7, inSitemap: true },
  { path: "/comparatif/monday", seoKey: "comparatifMonday", changeFrequency: "monthly", priority: 0.7, inSitemap: true },
  { path: "/comparatif/trello", seoKey: "comparatifTrello", changeFrequency: "monthly", priority: 0.7, inSitemap: true },
  { path: "/comparatif/notion", seoKey: "comparatifNotion", changeFrequency: "monthly", priority: 0.7, inSitemap: true },
  { path: "/comparatif/clickup", seoKey: "comparatifClickup", changeFrequency: "monthly", priority: 0.7, inSitemap: true },
] as const;

/**
 * Fabrique les metadata d'une page publique à partir de `(path, locale)` et du
 * dictionnaire. Appelée par les `generateMetadata` des pages.
 *
 * Voie B : `alternates.canonical` pointe sur l'URL préfixée de la langue
 * courante, `alternates.languages` déclare les 15 `hreflang` + `x-default`, et
 * `openGraph` annonce la locale courante + les 14 autres (`alternateLocale`).
 */
export function buildPageMetadata(opts: {
  path: string;
  locale: Locale;
  seo: { title: string; description: string };
}): Metadata {
  const { path, locale, seo } = opts;
  const url = buildUrl(path, locale);
  return {
    // `absolute` : le titre est déjà complet (marque incluse) → le template
    // "%s — getRIDA" du layout ne doit PAS lui ajouter de suffixe.
    title: { absolute: seo.title },
    description: seo.description,
    alternates: {
      canonical: url,
      // 15 `hreflang` (clés BCP-47) + `x-default` → racine nue. Réciproque sur
      // chaque langue (même table), via la source unique `buildLanguageAlternates`.
      languages: buildLanguageAlternates(path),
    },
    openGraph: {
      title: seo.title,
      description: seo.description,
      url,
      siteName: "getRIDA",
      type: "website",
      locale: ogLocale(locale),
      // Les 14 autres langues servies pour la même page (og:locale:alternate).
      alternateLocale: locales.filter((l) => l !== locale).map(ogLocale),
      // Les images (1200×630) sont fournies par la convention de fichier
      // `src/app/opengraph-image.tsx` (og:image + twitter:image via le repli
      // Next). Rien à référencer en dur ici.
    },
    twitter: {
      card: "summary_large_image",
      title: seo.title,
      description: seo.description,
    },
  };
}
