import type { Metadata } from "next";
import { Geist, Geist_Mono, Noto_Sans_SC, Noto_Sans_JP } from "next/font/google";
import "./globals.css";
import { getLocale, getDictionary } from "@/lib/i18n/server";
import { I18nProvider } from "@/lib/i18n/context";
import { InlineScript } from "@/components/InlineScript";
import { UpdateBanner } from "@/components/UpdateBanner";
import { APP_URL } from "@/lib/seo/urls";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Polices de secours CJK : Geist ne couvre pas les idéogrammes chinois/japonais.
// On empile ces polices web (auto-hébergées par next/font, aucune requête Google
// à l'exécution) DERRIÈRE Geist dans la pile `--font-sans` (voir globals.css).
// Le latin reste rendu par Geist ; le navigateur ne télécharge les fichiers CJK
// que lorsqu'un idéogramme apparaît réellement (unicode-range). `preload: false`
// car il n'y a pas de sous-ensemble CJK pertinent à précharger. Pas de drapeau
// `subsets` : on ne précharge aucun latin ici (c'est le rôle de Geist).
// Pas de `fallback` ici : la variable ne doit contenir QUE le nom de la famille.
// Un `sans-serif` intermédiaire casserait la pile composée (voir globals.css) —
// un glyphe absent de SC tomberait sur la police système avant d'atteindre JP.
// `adjustFontFallback: false` : pas de police de repli métrique auto (inutile en
// CJK), donc la variable se réduit à « "Noto Sans SC" ».
const notoSansSC = Noto_Sans_SC({
  variable: "--font-noto-sans-sc",
  preload: false,
  display: "swap",
  adjustFontFallback: false,
});

const notoSansJP = Noto_Sans_JP({
  variable: "--font-noto-sans-jp",
  preload: false,
  display: "swap",
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  // Base absolue pour résoudre canonical, og:image, etc. (helper SEO unique).
  metadataBase: new URL(APP_URL),
  // Template de titre : chaque page connectée hérite de la marque en suffixe,
  // sauf si elle pose un `title.absolute`. L'accueil fixe son propre titre
  // (title.absolute) via generateMetadata.
  title: {
    default: "getRIDA",
    template: "%s — getRIDA",
  },
  description: "Gestion de projets et de tâches en équipe.",
};

// Pose la classe `dark` sur <html> AVANT le premier rendu, pour éviter tout
// clignotement : d'après le cookie `tf_theme` s'il existe, sinon la préférence
// système. `color-scheme` est aligné pour les contrôles natifs (barres, champs).
const THEME_SCRIPT = `(function(){try{var m=document.cookie.match(/(?:^|; )tf_theme=(dark|light)/);var d=m?m[1]==='dark':matchMedia('(prefers-color-scheme: dark)').matches;var e=document.documentElement;e.classList.toggle('dark',d);e.style.colorScheme=d?'dark':'light';}catch(e){}})();`;

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const locale = await getLocale();
  const messages = await getDictionary(locale);
  // Hash du commit servant cet onglet ; le bandeau le compare à /version pour
  // détecter un déploiement plus récent. « dev » en local ⇒ bandeau inactif.
  const buildSha = process.env.BUILD_SHA ?? "dev";

  return (
    <html
      lang={locale}
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${notoSansSC.variable} ${notoSansJP.variable} h-full scroll-smooth antialiased motion-reduce:scroll-auto`}
    >
      <body className="min-h-full flex flex-col bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
        <InlineScript html={THEME_SCRIPT} />
        <I18nProvider locale={locale} messages={messages}>
          {children}
          <UpdateBanner currentSha={buildSha} />
        </I18nProvider>
      </body>
    </html>
  );
}
