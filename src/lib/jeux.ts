// Jeux éducatifs du portail (getrida.com/jeux/…).
//
// Les jeux sont des pages statiques servies par Caddy depuis le dossier portail/
// (voir Caddyfile) : ils ne font pas partie de cette application. Elle leur rend
// un seul service, l'enregistrement de la progression dans le compte getRIDA :
//   - /api/jeux/progress   lecture et écriture de la progression (appelée par le jeu) ;
//   - /jeux/connexion      connexion par le compte commun, puis retour au jeu ;
//   - /jeux/deconnexion    déconnexion, puis retour au jeu.
// Le jeu reste jouable sans compte : il enregistre alors dans le navigateur.

import { appUrl } from "@/lib/urls";

// Liste fermée des jeux qui enregistrent leur progression : identifiant → chemin
// de la page du jeu sur le portail.
const GAMES = {
  "sans-faute": "/jeux/sans-faute/",
} as const;

export type GameSlug = keyof typeof GAMES;

export function parseGame(value: string | null | undefined): GameSlug | null {
  return value && Object.hasOwn(GAMES, value) ? (value as GameSlug) : null;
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

/** Adresse publique de la page d'un jeu. */
export function gameUrl(game: GameSlug): string {
  return `${gamesOrigin()}${GAMES[game]}`;
}

/** Page qui liste les jeux (repli quand le jeu demandé est inconnu). */
export function gamesHomeUrl(): string {
  return `${gamesOrigin()}/jeux/`;
}
