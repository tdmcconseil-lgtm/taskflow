// Progression d'une personne dans un jeu éducatif du portail (getrida.com/jeux/…).
//  - GET ?game=<jeu>                 → { user: { id, firstName }, data, updatedAt }
//  - PUT ?game=<jeu> { data, base }  → { updatedAt }
//
// La page du jeu est servie par le portail (getrida.com) et appelle cette API sur
// project.getrida.com : même site, autre origine. Le cookie de session (SameSite=Lax)
// accompagne donc la requête, à condition que la réponse l'autorise (CORS avec
// identifiants, limité à l'origine du portail).
//
// Sans session : 401. Le jeu continue alors à enregistrer dans le navigateur.
//
// Écritures concurrentes (deux appareils) : `base` est le `updatedAt` que l'appareil
// a lu en dernier. S'il ne correspond plus à la ligne en base, l'écriture est
// refusée (409) avec la progression actuelle : le jeu fusionne puis réessaie.
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth/session";
import { appUrl } from "@/lib/urls";
import { gamesOrigin, parseGame, type GameSlug } from "@/lib/jeux";
import type { Prisma } from "@/generated/prisma/client";

export const dynamic = "force-dynamic";

// L'état d'un jeu pèse quelques kilo-octets ; au-delà, ce n'est pas un jeu qui écrit.
const MAX_BODY_CHARS = 32 * 1024;

function responseHeaders(request: Request): Record<string, string> {
  const headers: Record<string, string> = { "cache-control": "no-store", vary: "Origin" };
  const origin = request.headers.get("origin");
  if (origin && origin === gamesOrigin()) {
    headers["access-control-allow-origin"] = origin;
    headers["access-control-allow-credentials"] = "true";
  }
  return headers;
}

function json(request: Request, body: unknown, status = 200): Response {
  return Response.json(body, { status, headers: responseHeaders(request) });
}

// Une écriture venant d'un navigateur porte l'en-tête Origin : on n'accepte que
// le portail des jeux et l'application elle-même.
function originAllowed(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return true;
  let app = "";
  try {
    app = new URL(appUrl()).origin;
  } catch {
    app = "";
  }
  return origin === gamesOrigin() || origin === app;
}

async function currentPlayer() {
  const session = await getSession();
  if (!session) return null;
  return prisma.user.findUnique({
    where: { id: session.userId },
    select: { id: true, firstName: true },
  });
}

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
  return new Response(null, {
    status: 204,
    headers: {
      ...responseHeaders(request),
      "access-control-allow-methods": "GET, PUT, OPTIONS",
      "access-control-allow-headers": "content-type, accept",
      "access-control-max-age": "600",
    },
  });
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
  if (!originAllowed(request)) return json(request, { error: "origin" }, 403);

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
  if (!isPlainObject(payload) || !isPlainObject(payload.data) || payload.data.v !== 1) {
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
