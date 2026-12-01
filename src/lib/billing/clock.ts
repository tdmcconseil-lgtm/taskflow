// Horloge de facturation + « machine à remonter le temps » (DEV/LOCAL UNIQUEMENT).
//
// But : pouvoir dérouler tout le parcours de facturation (émission de la facture
// mensuelle → échéance → coupure → page de blocage) sans attendre un vrai mois,
// en simulant la date « maintenant » vue par le cycle de facturation.
//
// GARDE-FOU DUR (non négociable). La simulation n'est ARMÉE que si les DEUX
// conditions sont réunies :
//   1. process.env.NODE_ENV !== "production" (jamais en prod) ;
//   2. process.env.BILLING_TIME_MACHINE === "1" (drapeau explicite, présent
//      uniquement dans le .env de dev).
// Hors de ce cas, getBillingNow() renvoie TOUJOURS new Date() (temps réel
// absolu), aucun fichier d'override n'est lu ni écrit, et la console superadmin
// n'expose ni bloc ni action (cf. timeMachineEnabled). Préprod/prod = zéro impact.
//
// Stockage : un fichier JSON à la racine du worktree (.billing-time-machine.json,
// gitignoré), lu/écrit de façon synchrone. Choisi pour garder getBillingNow()
// SYNCHRONE (il sert de défaut à des fonctions synchrones comme currentMonthPeriod
// et currentBillingDay) et pour survivre aux redémarrages du serveur dev, sans
// migration Prisma. L'import de node:fs cantonne de fait ce module au serveur.

import { readFileSync, writeFileSync, rmSync } from "node:fs";
import { join } from "node:path";

type ClockFile = { nowISO?: string };

// Double verrou dur : la machine à remonter le temps n'est armée qu'en dev/local
// ET avec le drapeau explicite. C'est l'unique point de vérité du garde-fou.
export function timeMachineEnabled(): boolean {
  return process.env.NODE_ENV !== "production" && process.env.BILLING_TIME_MACHINE === "1";
}

function clockFilePath(): string {
  return join(process.cwd(), ".billing-time-machine.json");
}

// Date simulée actuellement posée, ou null (= temps réel). Ne touche JAMAIS le
// disque si le garde-fou n'est pas satisfait.
export function simulatedBillingNow(): Date | null {
  if (!timeMachineEnabled()) return null;
  try {
    const parsed = JSON.parse(readFileSync(clockFilePath(), "utf8")) as ClockFile;
    if (!parsed.nowISO) return null;
    const d = new Date(parsed.nowISO);
    return Number.isNaN(d.getTime()) ? null : d;
  } catch {
    // Fichier absent ou illisible → temps réel.
    return null;
  }
}

// « Maintenant » au sens de la FACTURATION. HORS dev/local armé, renvoie toujours
// l'heure réelle. En dev/local armé : date simulée si une est posée, sinon
// l'heure réelle. C'est le seul point d'entrée à utiliser dans le cycle.
export function getBillingNow(): Date {
  return simulatedBillingNow() ?? new Date();
}

// Pose une date simulée (dev/local armé seulement ; no-op sinon). On ancre à midi
// UTC du jour choisi : l'heure locale (Europe/Paris) tombe alors après l'heure du
// traitement de nuit (garde-fou horaire de runNightly) et billingDay résout bien
// le jour civil voulu.
export function setSimulatedBillingNow(day: Date): void {
  if (!timeMachineEnabled()) return;
  const anchored = new Date(
    Date.UTC(day.getUTCFullYear(), day.getUTCMonth(), day.getUTCDate(), 12, 0, 0),
  );
  writeFileSync(clockFilePath(), JSON.stringify({ nowISO: anchored.toISOString() }), "utf8");
}

// Avance l'horloge simulée de `days` jours (base = date simulée courante, sinon
// maintenant). No-op hors dev/local armé.
export function advanceSimulatedDays(days: number): void {
  if (!timeMachineEnabled()) return;
  const base = simulatedBillingNow() ?? new Date();
  setSimulatedBillingNow(new Date(base.getTime() + days * 24 * 60 * 60 * 1000));
}

// Avance l'horloge simulée d'un mois civil (même quantième, midi UTC conservé par
// setSimulatedBillingNow). No-op hors dev/local armé.
export function advanceSimulatedMonth(): void {
  if (!timeMachineEnabled()) return;
  const base = simulatedBillingNow() ?? new Date();
  setSimulatedBillingNow(
    new Date(Date.UTC(base.getUTCFullYear(), base.getUTCMonth() + 1, base.getUTCDate())),
  );
}

// Réinitialise : supprime l'override → retour au temps réel. No-op hors dev/local.
export function clearSimulatedBillingNow(): void {
  if (!timeMachineEnabled()) return;
  try {
    rmSync(clockFilePath(), { force: true });
  } catch {
    /* ignore */
  }
}
