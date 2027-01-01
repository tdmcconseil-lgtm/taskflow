// Réponses des API appelées par les jeux du portail (voir src/lib/jeux.ts).
//
// Les pages des jeux sont servies par le portail (getrida.com) et appellent
// /api/jeux/… sur project.getrida.com : même site, autre origine. Le cookie de
// session (SameSite=Lax) accompagne donc la requête, à condition que la réponse
// l'autorise (CORS avec identifiants, limité à l'origine du portail).
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth/session";
import { appUrl } from "@/lib/urls";
import { gamesOrigin } from "@/lib/jeux";
import { gamesAdminEmails } from "@/lib/jeux-admin";

export function gamesHeaders(request: Request): Record<string, string> {
  const headers: Record<string, string> = { "cache-control": "no-store", vary: "Origin" };
  const origin = request.headers.get("origin");
  if (origin && origin === gamesOrigin()) {
    headers["access-control-allow-origin"] = origin;
    headers["access-control-allow-credentials"] = "true";
  }
  return headers;
}

export function gamesJson(request: Request, body: unknown, status = 200): Response {
  return Response.json(body, { status, headers: gamesHeaders(request) });
}

/** Réponse à la pré-vérification CORS. */
export function gamesPreflight(request: Request, methods: string): Response {
  return new Response(null, {
    status: 204,
    headers: {
      ...gamesHeaders(request),
      "access-control-allow-methods": methods,
      "access-control-allow-headers": "content-type, accept",
      "access-control-max-age": "600",
    },
  });
}

// Une écriture venant d'un navigateur porte l'en-tête Origin : on n'accepte que
// le portail des jeux et l'application elle-même.
export function gamesOriginAllowed(request: Request): boolean {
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

/** La personne connectée, ou null (pas de session, ou compte supprimé). */
// admin : cette personne a-t-elle accès à l'administration des jeux (voir
// src/lib/jeux-admin.ts) ? Les pages s'en servent seulement pour lui montrer les
// liens vers l'administration ; l'accès lui-même est vérifié par chaque API.
export async function currentPlayer(): Promise<{ id: string; firstName: string; admin: boolean } | null> {
  const session = await getSession();
  if (!session) return null;
  const user = await prisma.user.findUnique({
    where: { id: session.userId },
    select: { id: true, firstName: true, email: true },
  });
  if (!user) return null;
  return { id: user.id, firstName: user.firstName, admin: gamesAdminEmails().includes(user.email.trim().toLowerCase()) };
}

/** Ce que les pages des jeux reçoivent sur la personne connectée (« admin » seulement pour qui l'est). */
export function playerJson(user: { id: string; firstName: string; admin: boolean }) {
  return user.admin ? { id: user.id, firstName: user.firstName, admin: true } : { id: user.id, firstName: user.firstName };
}
