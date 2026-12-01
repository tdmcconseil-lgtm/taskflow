"use server";

import { revalidatePath } from "next/cache";
import { notFound } from "next/navigation";
import { requireSuperAdmin } from "@/lib/auth/superadmin-guard";
import { runNightly } from "@/lib/billing/cycle";
import {
  timeMachineEnabled,
  getBillingNow,
  setSimulatedBillingNow,
  advanceSimulatedDays,
  advanceSimulatedMonth,
  clearSimulatedBillingNow,
} from "@/lib/billing/clock";

// Actions de la « machine à remonter le temps » (console superadmin), DEV/LOCAL
// UNIQUEMENT. Chaque action vérifie DEUX fois le garde-fou : requireSuperAdmin
// (page/role) ET timeMachineEnabled (dev + drapeau). Hors dev/local armé, toute
// action renvoie 404 avant d'agir → aucune route exploitable en préprod/prod.

// Double garde commune. notFound() rend l'action inopérante ET invisible (même
// réponse que la console pour un non-superadmin).
async function guard(): Promise<void> {
  await requireSuperAdmin();
  if (!timeMachineEnabled()) notFound();
}

// Après avoir bougé l'horloge ou lancé le batch, rafraîchir la console et les
// espaces (la page de blocage lit Workspace.suspendedAt via le layout).
function revalidateAll(): void {
  revalidatePath("/app/superadmin");
  revalidatePath("/app/workspaces", "layout");
}

// Pose une date simulée à partir d'un champ date (AAAA-MM-JJ).
export async function setBillingDate(formData: FormData): Promise<void> {
  await guard();
  const raw = String(formData.get("date") ?? "");
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(raw);
  if (!m) return;
  const [, y, mo, d] = m;
  setSimulatedBillingNow(new Date(Date.UTC(Number(y), Number(mo) - 1, Number(d))));
  revalidateAll();
}

// Avance de +1 jour (ou d'un nombre de jours passé en champ « days »).
export async function advanceDays(formData: FormData): Promise<void> {
  await guard();
  const days = Number.parseInt(String(formData.get("days") ?? "1"), 10);
  advanceSimulatedDays(Number.isFinite(days) && days !== 0 ? days : 1);
  revalidateAll();
}

// Avance d'un mois civil.
export async function advanceMonth(): Promise<void> {
  await guard();
  advanceSimulatedMonth();
  revalidateAll();
}

// Réinitialise : retour au temps réel.
export async function resetBillingClock(): Promise<void> {
  await guard();
  clearSimulatedBillingNow();
  revalidateAll();
}

// Lance le traitement de nuit pour la date simulée courante (émission des
// factures des mois terminés + recouvrement → coupure des espaces échus impayés).
export async function runNightlyForClock(): Promise<void> {
  await guard();
  await runNightly(getBillingNow());
  revalidateAll();
}
