// Administration des jeux du portail : consultation des dossiers des joueurs
// (getrida.com/jeux/sans-faute/admin/ → /api/jeux/admin/…).
//
// LECTURE SEULE : ces API n'exposent que des GET, rien ne permet de modifier
// la progression de quelqu'un.
//
// Accès réservé aux adresses ci-dessous, comparées à l'email du compte connecté
// (email vérifié par le compte commun à la création du compte, voir
// app/auth/callback). Le rôle superadmin de l'application n'ouvre PAS cet accès :
// seule cette liste compte. GAMES_ADMIN_EMAILS (adresses séparées par des
// virgules) la remplace si elle est définie.
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth/session";

const DEFAULT_ADMIN_EMAILS = ["thibaut.dumerle@gmail.com"];

export function gamesAdminEmails(): string[] {
  const fromEnv = (process.env.GAMES_ADMIN_EMAILS ?? "")
    .split(",")
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean);
  return fromEnv.length ? fromEnv : DEFAULT_ADMIN_EMAILS;
}

export type GamesAdminCheck =
  | { status: "ok"; user: { id: string; firstName: string; email: string } }
  | { status: "unauthenticated" }
  | { status: "forbidden"; email: string };

/** La personne connectée a-t-elle le droit de consulter les dossiers des joueurs ? */
export async function checkGamesAdmin(): Promise<GamesAdminCheck> {
  const session = await getSession();
  if (!session) return { status: "unauthenticated" };
  const user = await prisma.user.findUnique({
    where: { id: session.userId },
    select: { id: true, firstName: true, email: true },
  });
  if (!user) return { status: "unauthenticated" };
  if (!gamesAdminEmails().includes(user.email.trim().toLowerCase())) {
    return { status: "forbidden", email: user.email };
  }
  return { status: "ok", user };
}

/** Pour chercher sans tenir compte de la casse ni des accents. */
export function foldText(value: string | null | undefined): string {
  return (value ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

function num(value: unknown): number {
  return typeof value === "number" && Number.isFinite(value) ? value : 0;
}

export type ProgressSummary = { xp: number; games: number; stars: number; medals: number; unlocked: number };

/**
 * Quelques chiffres tirés de l'état d'un jeu, pour les listes de l'administration.
 * L'état est écrit par le navigateur du joueur : on n'y lit que des nombres.
 */
export function summarizeProgress(data: unknown): ProgressSummary {
  const d = typeof data === "object" && data !== null && !Array.isArray(data) ? (data as Record<string, unknown>) : {};
  const values = (v: unknown) => (typeof v === "object" && v !== null && !Array.isArray(v) ? Object.values(v as Record<string, unknown>) : []);
  return {
    xp: num(d.xp),
    games: num(d.games),
    stars: values(d.stars).reduce<number>((total, value) => total + num(value), 0),
    medals: values(d.medals).filter(Boolean).length,
    unlocked: num(d.unlocked),
  };
}
