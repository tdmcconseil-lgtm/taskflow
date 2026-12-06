import { type WorkspacePlan } from "@/lib/plans";
import { type SeatIssue } from "@/lib/billing/budget";
import { PlanAndBudgetForm } from "@/components/PlanAndBudgetForm";
import type { Dictionary } from "@/lib/i18n/dictionaries/fr";

// Erreur de changement d'offre affichée dans le volet : les garde-fous de sièges
// (SeatIssue : plafond non défini, ou membres actifs dépassant le plafond choisi),
// plus « noCard » (activation FREE → payant refusée faute de carte enregistrée).
export type PlanError = SeatIssue | "noCard";

// Volet Formule (premier onglet de l'administration) : l'encart de description
// de l'abonnement (récap + bouton « Modifier » en haut à droite) et le
// formulaire offre + plafond sont rendus par PlanAndBudgetForm. Un changement
// dont les membres actifs dépasseraient les sièges autorisés est bloqué côté
// serveur et renvoie ici avec un message (le formulaire se rouvre d'emblée).
export function PlanPanel({
  workspaceId,
  plan,
  pendingPlan,
  budgetCapCents,
  activeMembers,
  planError,
  triedPlan,
  triedBudgetEuros,
  stripeEnabled,
  cardOnFile,
  cardReturn = false,
  t,
}: {
  workspaceId: string;
  plan: WorkspacePlan;
  // Offre choisie en attente du prochain traitement de nuit (null = aucune).
  pendingPlan: WorkspacePlan | null;
  budgetCapCents: number | null;
  activeMembers: number;
  planError: PlanError | null;
  triedPlan: WorkspacePlan | null;
  triedBudgetEuros: string | null;
  // Encaissement Stripe configuré (clé ou mock) : conditionne l'exigence de carte.
  stripeEnabled: boolean;
  // Une carte est enregistrée pour cet espace.
  cardOnFile: boolean;
  // Retour de Checkout (?card=ok/cancel) avec une offre visée : rouvrir le
  // formulaire pré-rempli pour terminer (ou abandonner) l'activation.
  cardReturn?: boolean;
  t: Dictionary;
}) {
  const planErrorMessage =
    planError === "budgetCapUnset"
      ? t.usage.planErrorCapUnset
      : planError === "seatLimitReached"
        ? t.usage.planErrorSeatLimit
        : planError === "noCard"
          ? t.usage.planErrorNoCard
          : "";
  return (
    <div className="space-y-6">
      {planError && (
        <div className="rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-800 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-300">
          {planErrorMessage.replace("{plan}", triedPlan ?? "").replace("{n}", String(activeMembers))}
        </div>
      )}

      {/* Offre en attente : un changement a été enregistré et sera appliqué la nuit. */}
      {pendingPlan && (
        <div className="rounded-xl border border-indigo-300 bg-indigo-50 p-4 text-sm text-indigo-800 dark:border-indigo-900 dark:bg-indigo-950/40 dark:text-indigo-300">
          {t.usage.pendingPlanNotice.replace("{plan}", pendingPlan)}
        </div>
      )}

      <p className="text-sm text-zinc-500 dark:text-zinc-400">{t.usage.planRecapDesc}</p>

      <PlanAndBudgetForm
        workspaceId={workspaceId}
        plan={plan}
        triedPlan={triedPlan}
        triedBudgetEuros={triedBudgetEuros}
        budgetCapCents={budgetCapCents}
        activeMembers={activeMembers}
        stripeEnabled={stripeEnabled}
        cardOnFile={cardOnFile}
        defaultOpen={planError != null || cardReturn}
      />
    </div>
  );
}
