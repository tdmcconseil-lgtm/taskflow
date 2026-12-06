"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/auth/dal";
import { ensureAdmin } from "@/lib/auth/guards";
import { isStripeConfigured, requireStripe } from "@/lib/billing/stripe";
import { ensureStripeCustomer } from "@/lib/billing/stripe-customer";

const appUrl = () => process.env.APP_URL ?? "http://localhost:3001";

// Démarre un Checkout Stripe en mode « setup » pour enregistrer une carte sur
// l'espace (aucun débit : on mémorise un moyen de paiement pour les prélèvements
// mensuels à venir). Réservé aux administrateurs. Redirige vers la page hébergée
// Stripe, qui renvoie ensuite sur l'administration ; c'est le webhook
// checkout.session.completed qui enregistrera le moyen de paiement par défaut.
//
// Activation gatée (FREE → payant) — Option A : le plan et le plafond VISÉS par
// l'activation en cours voyagent en query params dans le success_url (et le
// cancel_url). AUCUN état (pending*) n'est écrit en base avant que la carte soit
// confirmée : au retour `?card=ok`, l'écran d'activation se rouvre pré-rempli
// (tried / triedBudget) et relit la carte (stripeDefaultPaymentMethodId renseigné
// par le webhook) pour permettre l'activation immédiate. Abandon `?card=cancel` :
// rien n'a été posé, l'espace reste FREE.
export async function startCardSetup(formData: FormData): Promise<void> {
  const workspaceId = String(formData.get("workspaceId") ?? "");
  if (!workspaceId) throw new Error("workspaceId manquant");

  const user = await requireUser();
  const denied = await ensureAdmin(user.id, workspaceId);
  if (denied) throw new Error(denied);

  // Intention d'activation (facultative : absente lorsqu'on gère simplement la
  // carte d'un espace déjà payant depuis l'onglet Facturation).
  const triedPlan = String(formData.get("plan") ?? "");
  const triedBudget = String(formData.get("budgetEuros") ?? "").trim();
  const carry = (params: URLSearchParams) => {
    if (triedPlan === "PRO" || triedPlan === "BUSINESS") params.set("tried", triedPlan);
    if (triedBudget !== "") params.set("triedBudget", triedBudget);
    return params;
  };

  const base = `${appUrl()}/app/workspaces/${workspaceId}/administration`;
  const successUrl = `${base}?${carry(new URLSearchParams({ card: "ok" })).toString()}`;
  const cancelUrl = `${base}?${carry(new URLSearchParams({ card: "cancel" })).toString()}`;

  if (!isStripeConfigured()) redirect(`${base}?card=unavailable`);

  const stripe = requireStripe();
  const customerId = await ensureStripeCustomer(workspaceId);

  const session = await stripe.checkout.sessions.create({
    mode: "setup",
    customer: customerId,
    currency: "eur",
    success_url: successUrl,
    cancel_url: cancelUrl,
  });

  if (!session.url) throw new Error("Session Checkout sans URL de redirection.");
  redirect(session.url);
}

// Retire la carte enregistrée sur l'espace (décision figée : AUTORISÉ même sur un
// espace payant). On détache le moyen de paiement côté Stripe et on vide le champ
// en base. PAS de retour automatique en FREE, PAS de solde prorata : l'espace peut
// rester payant sans carte, à ses risques. Le risque d'impayé est couvert par le
// filet EXISTANT (runRecovery / Workspace.suspendedAt) : une facture non réglée
// faute de carte suspend l'espace. L'avertissement est affiché côté UI au retrait.
export async function removeCard(formData: FormData): Promise<void> {
  const workspaceId = String(formData.get("workspaceId") ?? "");
  if (!workspaceId) throw new Error("workspaceId manquant");

  const user = await requireUser();
  const denied = await ensureAdmin(user.id, workspaceId);
  if (denied) throw new Error(denied);

  const ws = await prisma.workspace.findUnique({
    where: { id: workspaceId },
    select: { stripeCustomerId: true, stripeDefaultPaymentMethodId: true },
  });

  // Suppression côté Stripe — best-effort : un PM déjà détaché / inconnu ne doit
  // pas empêcher de vider le champ local (source de vérité pour l'affichage).
  const pm = ws?.stripeDefaultPaymentMethodId;
  if (pm && isStripeConfigured()) {
    const stripe = requireStripe();
    try {
      await stripe.paymentMethods.detach(pm);
    } catch (err) {
      console.warn(`removeCard: détachement du PM ${pm} ignoré (erreur Stripe)`, err);
    }
    if (ws?.stripeCustomerId) {
      try {
        await stripe.customers.update(ws.stripeCustomerId, {
          invoice_settings: { default_payment_method: "" },
        });
      } catch (err) {
        console.warn("removeCard: réinitialisation du moyen par défaut ignorée (erreur Stripe)", err);
      }
    }
  }

  await prisma.workspace.update({
    where: { id: workspaceId },
    data: { stripeDefaultPaymentMethodId: null },
  });

  const base = `/app/workspaces/${workspaceId}/administration`;
  revalidatePath(base);
  redirect(base);
}
