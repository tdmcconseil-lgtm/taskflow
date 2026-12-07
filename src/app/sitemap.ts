import type { MetadataRoute } from "next";
import { locales } from "@/lib/i18n/config";
import { PUBLIC_ROUTES, buildUrl, buildLanguageAlternates } from "@/lib/seo/urls";

// Rendu à la requête (et non prérendu au build) : APP_URL n'est injecté qu'au
// runtime (docker-compose), pas au build Docker. Sans ceci, cette route est
// mise en cache statique et fige le fallback localhost au lieu de getrida.com.
export const dynamic = "force-dynamic";

// sitemap.xml généré depuis la liste UNIQUE des pages publiques (PUBLIC_ROUTES).
// Voie B : une entrée PAR LANGUE (boucle sur `locales`), chacune portant la table
// `hreflang` complète (15 langues + `x-default`) via la source unique
// `buildLanguageAlternates`. sitemap.xml lui-même n'est jamais préfixé (robots.ts).
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return PUBLIC_ROUTES.filter((route) => route.inSitemap).flatMap((route) => {
    const languages = buildLanguageAlternates(route.path);
    return locales.map((locale) => ({
      url: buildUrl(route.path, locale),
      lastModified,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
      alternates: { languages },
    }));
  });
}
