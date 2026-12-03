// Historique personnel des recherches, par portée (tâche ou espace).
//  - GET  ?scopeType=TASK|WORKSPACE&scopeId=<id>  → les 30 dernières recherches.
//  - POST { scopeType, scopeId, query }           → enregistre une recherche
//    « aboutie » (un résultat ouvert ou une validation par Entrée, côté client).
//
// Garde d'accès AVANT toute lecture/écriture, identique à la recherche elle-même :
//  - TASK      → membre de l'espace de la tâche + accès au projet racine ;
//  - WORKSPACE → membre de l'espace.
// On ne lit/écrit jamais l'historique d'une portée à laquelle l'utilisateur n'a
// pas accès.
import { prisma } from "@/lib/prisma";
import { requireUser, getMembership } from "@/lib/auth/dal";
import { canAccessTask } from "@/lib/access";

const MAX_HISTORY = 30;

type ScopeType = "TASK" | "WORKSPACE";

function parseScopeType(v: string | null): ScopeType | null {
  return v === "TASK" || v === "WORKSPACE" ? v : null;
}

// Vérifie l'accès de l'utilisateur à la portée. Renvoie null si OK, sinon la
// réponse d'erreur (403/404) à retourner.
async function guardScope(
  userId: string,
  scopeType: ScopeType,
  scopeId: string,
): Promise<Response | null> {
  if (scopeType === "WORKSPACE") {
    const membership = await getMembership(userId, scopeId);
    return membership ? null : new Response("Accès refusé", { status: 403 });
  }
  // TASK : il faut appartenir à l'espace de la tâche ET accéder au projet racine.
  const task = await prisma.task.findUnique({
    where: { id: scopeId },
    select: { workspaceId: true },
  });
  if (!task) return new Response("Introuvable", { status: 404 });
  if (!(await getMembership(userId, task.workspaceId))) {
    return new Response("Accès refusé", { status: 403 });
  }
  if (!(await canAccessTask(userId, scopeId))) {
    return new Response("Accès refusé", { status: 403 });
  }
  return null;
}

export async function GET(req: Request) {
  const user = await requireUser();
  const url = new URL(req.url);
  const scopeType = parseScopeType(url.searchParams.get("scopeType"));
  const scopeId = url.searchParams.get("scopeId") ?? "";
  if (!scopeType || !scopeId) {
    return new Response("Paramètres invalides", { status: 400 });
  }

  const denied = await guardScope(user.id, scopeType, scopeId);
  if (denied) return denied;

  const history = await prisma.searchHistory.findMany({
    where: { userId: user.id, scopeType, scopeId },
    orderBy: { createdAt: "desc" },
    take: MAX_HISTORY,
    select: { id: true, query: true, createdAt: true },
  });
  return Response.json({ history });
}

export async function POST(req: Request) {
  const user = await requireUser();

  let payload: { scopeType?: unknown; scopeId?: unknown; query?: unknown };
  try {
    payload = await req.json();
  } catch {
    return new Response("Corps invalide", { status: 400 });
  }

  const scopeType = parseScopeType(
    typeof payload.scopeType === "string" ? payload.scopeType : null,
  );
  const scopeId = typeof payload.scopeId === "string" ? payload.scopeId : "";
  const query = typeof payload.query === "string" ? payload.query.trim() : "";
  if (!scopeType || !scopeId || !query) {
    return new Response("Paramètres invalides", { status: 400 });
  }

  const denied = await guardScope(user.id, scopeType, scopeId);
  if (denied) return denied;

  // Une entrée par (utilisateur, portée, texte) : re-chercher un terme déjà
  // présent le remonte en tête (createdAt mis à jour) au lieu de le dupliquer.
  await prisma.searchHistory.upsert({
    where: {
      userId_scopeType_scopeId_query: {
        userId: user.id,
        scopeType,
        scopeId,
        query,
      },
    },
    create: { userId: user.id, scopeType, scopeId, query },
    update: { createdAt: new Date() },
  });

  // On ne conserve que les 30 plus récentes pour cette portée.
  const surplus = await prisma.searchHistory.findMany({
    where: { userId: user.id, scopeType, scopeId },
    orderBy: { createdAt: "desc" },
    skip: MAX_HISTORY,
    select: { id: true },
  });
  if (surplus.length > 0) {
    await prisma.searchHistory.deleteMany({
      where: { id: { in: surplus.map((s) => s.id) } },
    });
  }

  return Response.json({ ok: true });
}
