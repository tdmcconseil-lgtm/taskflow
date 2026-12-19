import { timingSafeEqual } from "node:crypto";
import { prisma } from "@/lib/prisma";
import { navBadgeCounts } from "@/lib/nav-badges";

/**
 * Total des pastilles d'une personne, pour la page « Compte getRIDA » (compte.getrida.com).
 * Appel de serveur à serveur : Authorization: Bearer <ACCOUNT_BADGES_SECRET> et ?sub=<identifiant
 * du compte commun>. Sans secret configuré, la route n'existe pas (404).
 */
export const dynamic = "force-dynamic";

function authorized(request: Request): boolean {
  const secret = process.env.ACCOUNT_BADGES_SECRET ?? "";
  if (secret.length < 32) return false;
  const given = (request.headers.get("authorization") ?? "").replace(/^Bearer\s+/i, "");
  const a = Buffer.from(given);
  const b = Buffer.from(secret);
  return a.length === b.length && timingSafeEqual(a, b);
}

export async function GET(request: Request) {
  if ((process.env.ACCOUNT_BADGES_SECRET ?? "").length < 32) return new Response(null, { status: 404 });
  if (!authorized(request)) return new Response(null, { status: 401 });
  const sub = new URL(request.url).searchParams.get("sub") ?? "";
  if (!sub) return Response.json({ error: "sub" }, { status: 400 });

  const user = await prisma.user.findUnique({ where: { accountSub: sub }, select: { id: true, eventsReadAt: true } });
  if (!user) return Response.json({ total: 0, discussions: 0, events: 0 }, { headers: { "cache-control": "no-store" } });
  const counts = await navBadgeCounts(user.id, user.eventsReadAt ?? null);
  return Response.json(
    { total: counts.discussions + counts.events, ...counts },
    { headers: { "cache-control": "no-store" } },
  );
}
