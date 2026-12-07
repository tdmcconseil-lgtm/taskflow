import Link from "next/link";
import type { Locale } from "@/lib/i18n/config";
import { buildLocalePath } from "@/lib/seo/urls";

// Maillage interne SEO : rubrique « Comparatifs » rendue dans le pied de page
// des pages publiques (accueil + fiches). Chaque nom d'outil renvoie vers sa
// fiche dédiée `/comparatif/<slug>`, DANS la langue courante (chemin préfixé
// `/<locale>/…`) pour viser directement l'URL localisée et éviter le 307 du
// proxy. Server Component (que des liens, aucune interactivité) → présent dans
// le HTML indexable, donc découvrable par les moteurs sur tout le site.

type Item = { slug: string; name: string };

export function ComparatifsFooterNav({
  locale,
  title,
  items,
}: {
  locale: Locale;
  /** Intitulé de la rubrique (ex. « Comparatifs »). */
  title: string;
  /** Les 5 fiches, dans l'ordre d'affichage (slug + nom d'outil localisé). */
  items: readonly Item[];
}) {
  return (
    <nav aria-label={title} className="text-sm text-zinc-500 dark:text-zinc-400">
      <p className="font-semibold text-zinc-600 dark:text-zinc-300">{title}</p>
      <p className="mt-1 flex flex-wrap items-center gap-x-1.5 gap-y-1">
        <span className="text-zinc-400 dark:text-zinc-500">getRIDA vs</span>
        {items.map((item, i) => (
          <span key={item.slug} className="flex items-center gap-x-1.5">
            <Link
              href={buildLocalePath(`/comparatif/${item.slug}`, locale)}
              className="hover:text-zinc-900 hover:underline dark:hover:text-white"
            >
              {item.name}
            </Link>
            {i < items.length - 1 && (
              <span aria-hidden className="text-zinc-300 dark:text-zinc-700">
                ·
              </span>
            )}
          </span>
        ))}
      </p>
    </nav>
  );
}
