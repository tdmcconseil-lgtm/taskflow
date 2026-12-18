import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { safeNext } from "@/lib/auth/account";

// Retour après la déconnexion commune : vers la page indiquée au départ (state),
// par exemple une invitation à accepter sous un autre compte. Défaut : accueil.
export function GET(request: NextRequest) {
  const next = safeNext(request.nextUrl.searchParams.get("state"), "/");
  return new NextResponse(null, { status: 307, headers: { Location: next } });
}
