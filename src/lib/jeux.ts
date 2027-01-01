// Jeux éducatifs du portail (getrida.com/jeux/…).
//
// Les jeux sont des pages statiques servies par Caddy depuis le dossier portail/
// (voir Caddyfile) : ils ne font pas partie de cette application. Elle leur rend
// un seul service, l'enregistrement de la progression dans le compte getRIDA :
//   - /api/jeux/session    qui est connecté (page des jeux) ;
//   - /api/jeux/progress   lecture et écriture de la progression (appelée par le jeu) ;
//   - /api/jeux/admin/…    consultation des dossiers des joueurs (réservée, lecture seule) ;
//   - /jeux/connexion      connexion par le compte commun, puis retour au jeu ;
//   - /jeux/deconnexion    déconnexion, puis retour au jeu.
// La connexion est exigée par les pages elles-mêmes (portail/jeux/compte.js),
// qui restent masquées tant que /api/jeux/… répond 401.

import { appUrl } from "@/lib/urls";

// Jeux qui enregistrent leur progression en base (liste fermée) : identifiant →
// chemin de la page du jeu sur le portail.
// Sans faute est rangé par matière, puis par classe : chaque classe d'une matière est
// un jeu à part entière, avec sa propre progression. « sans-faute » est la Seconde en
// mathématiques (identifiant d'origine, gardé pour ne pas déplacer les progressions
// existantes) ; « sans-faute-1re » la Première en mathématiques ; « sans-faute-pc2 »
// la Seconde en physique-chimie. En mathématiques de Seconde, le QCM est rangé
// sous …/seconde/qcm/, à côté des problèmes (…/seconde/problemes/).
const GAMES = {
  "sans-faute": "/jeux/sans-faute/maths/seconde/qcm/",
  "sans-faute-1re": "/jeux/sans-faute/maths/premiere/",
  "sans-faute-pc2": "/jeux/sans-faute/physique-chimie/seconde/",
  soldats: "/jeux/soldats/",
} as const;

export type GameSlug = keyof typeof GAMES;

/** Tous les jeux du portail. */
export const GAME_SLUGS = Object.keys(GAMES) as GameSlug[];

export function parseGame(value: string | null | undefined): GameSlug | null {
  return value && Object.hasOwn(GAMES, value) ? (value as GameSlug) : null;
}

// Les matières et les classes d'un même jeu, pour compter une personne une seule
// fois quand elle joue dans plusieurs d'entre elles (administration).
const FAMILIES: readonly (readonly GameSlug[])[] = [["sans-faute", "sans-faute-1re", "sans-faute-pc2"]];

/** Tous les jeux de la même famille que `game` (lui compris). */
export function gameFamily(game: GameSlug): readonly GameSlug[] {
  return FAMILIES.find((family) => family.includes(game)) ?? [game];
}

// Pages du portail vers lesquelles la connexion et la déconnexion savent revenir :
// la page qui liste les jeux (« accueil ») et chaque jeu. Jamais une adresse libre.
const PAGES = {
  accueil: "/jeux/",
  ...GAMES,
  // Sans faute : choix de la matière, puis de la classe dans chaque matière.
  "sans-faute-matieres": "/jeux/sans-faute/",
  "sans-faute-maths": "/jeux/sans-faute/maths/",
  "sans-faute-pc": "/jeux/sans-faute/physique-chimie/",
  // Mathématiques de Seconde : choix entre le QCM et les problèmes, puis les problèmes
  // (énoncés et rappels de cours, sans progression enregistrée).
  "sans-faute-2de": "/jeux/sans-faute/maths/seconde/",
  "sans-faute-2de-pb": "/jeux/sans-faute/maths/seconde/problemes/",
  // Ancien identifiant de la page d'entrée de Sans faute (pages restées ouvertes
  // dans un navigateur pendant une mise à jour).
  "sans-faute-classes": "/jeux/sans-faute/",
  // Consultation des dossiers des joueurs de Sans faute (réservée : voir src/lib/jeux-admin.ts).
  "sans-faute-admin": "/jeux/sans-faute/admin/",
} as const;

export type GamePage = keyof typeof PAGES;

export function parsePage(value: string | null | undefined): GamePage | null {
  return value && Object.hasOwn(PAGES, value) ? (value as GamePage) : null;
}

// Origine du portail qui héberge les jeux. En production l'application est sur
// project.<domaine> et le portail sur <domaine> : on le déduit d'APP_URL.
// GAMES_ORIGIN permet de le fixer autrement (essais en local, par exemple).
export function gamesOrigin(): string {
  const fixed = process.env.GAMES_ORIGIN?.replace(/\/+$/, "");
  if (fixed) return fixed;
  try {
    const url = new URL(appUrl());
    if (url.hostname.startsWith("project.")) {
      return `${url.protocol}//${url.hostname.slice("project.".length)}${url.port ? `:${url.port}` : ""}`;
    }
  } catch {
    // APP_URL illisible : repli ci-dessous.
  }
  return "https://getrida.com";
}

/** Adresse publique d'une page des jeux (accueil ou jeu). */
export function pageUrl(page: GamePage): string {
  return `${gamesOrigin()}${PAGES[page]}`;
}

/** Page qui liste les jeux (repli quand la page demandée est inconnue). */
export function gamesHomeUrl(): string {
  return pageUrl("accueil");
}
