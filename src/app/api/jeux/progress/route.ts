// Progression d'une personne dans un jeu éducatif du portail (getrida.com/jeux/…).
//  - GET ?game=<jeu>                 → { user: { id, firstName }, data, updatedAt }
//  - PUT ?game=<jeu> { data, base }  → { updatedAt }
//
// Appelée par portail/jeux/compte.js, chargé par chaque jeu. Sans session : 401,
// et la page du jeu reste masquée derrière « Se connecter ».
//
// `data` est l'état du jeu tel qu'il le garde dans le navigateur : il est stocké
// sans être interprété (un objet JSON, de taille bornée).
//
// Écritures concurrentes (deux appareils) : `base` est le `updatedAt` que l'appareil
// a lu en dernier. S'il ne correspond plus à la ligne en base, l'écriture est
// refusée (409) avec la progression actuelle : le jeu fusionne ou reprend celle
// de la base, puis réessaie.
import { prisma } from "@/lib/prisma";
import { parseGame, type GameSlug } from "@/lib/jeux";
import {
  currentPlayer,
  gamesJson as json,
  gamesOriginAllowed,
  gamesPreflight,
} from "@/lib/jeux-http";
import type { Prisma } from "@/generated/prisma/client";

export const dynamic = "force-dynamic";

// L'état d'un jeu pèse quelques kilo-octets ; au-delà, ce n'est pas un jeu qui écrit.
const MAX_BODY_CHARS = 60 * 1024;

function progressOf(userId: string, game: GameSlug) {
  return prisma.gameProgress.findUnique({
    where: { userId_game: { userId, game } },
    select: { id: true, data: true, updatedAt: true },
  });
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

// Pré-vérification CORS (le PUT en JSON n'est pas une requête « simple »).
export function OPTIONS(request: Request) {
  return gamesPreflight(request, "GET, PUT, OPTIONS");
}

export async function GET(request: Request) {
  const game = parseGame(new URL(request.url).searchParams.get("game"));
  if (!game) return json(request, { error: "game" }, 400);

  const user = await currentPlayer();
  if (!user) return json(request, { error: "unauthenticated" }, 401);

  const row = await progressOf(user.id, game);
  return json(request, {
    user: { id: user.id, firstName: user.firstName },
    data: row?.data ?? null,
    updatedAt: row?.updatedAt.toISOString() ?? null,
  });
}

export async function PUT(request: Request) {
  if (!gamesOriginAllowed(request)) return json(request, { error: "origin" }, 403);

  const game = parseGame(new URL(request.url).searchParams.get("game"));
  if (!game) return json(request, { error: "game" }, 400);

  const user = await currentPlayer();
  if (!user) return json(request, { error: "unauthenticated" }, 401);

  const raw = await request.text();
  if (raw.length > MAX_BODY_CHARS) return json(request, { error: "too_large" }, 413);
  let payload: unknown;
  try {
    payload = JSON.parse(raw);
  } catch {
    return json(request, { error: "body" }, 400);
  }
  if (!isPlainObject(payload) || !isPlainObject(payload.data)) {
    return json(request, { error: "body" }, 400);
  }
  const data = payload.data as Prisma.InputJsonObject;
  const base = typeof payload.base === "string" ? payload.base : null;

  // Réponse « version dépassée » : la progression actuelle, pour fusion côté jeu.
  const conflict = async () => {
    const current = await progressOf(user.id, game);
    return json(
      request,
      { error: "conflict", data: current?.data ?? null, updatedAt: current?.updatedAt.toISOString() ?? null },
      409,
    );
  };

  const existing = await progressOf(user.id, game);

  if (!existing) {
    try {
      const created = await prisma.gameProgress.create({
        data: { userId: user.id, game, data },
        select: { updatedAt: true },
      });
      return json(request, { updatedAt: created.updatedAt.toISOString() });
    } catch {
      // Un autre appareil vient de créer la ligne (contrainte d'unicité).
      return conflict();
    }
  }

  if (base !== existing.updatedAt.toISOString()) return conflict();

  // Toujours strictement après la version précédente, même dans la même milliseconde.
  const now = new Date(Math.max(Date.now(), existing.updatedAt.getTime() + 1));
  const updated = await prisma.gameProgress.updateMany({
    where: { id: existing.id, updatedAt: existing.updatedAt },
    data: { data, updatedAt: now },
  });
  if (updated.count === 0) return conflict();
  return json(request, { updatedAt: now.toISOString() });
}
