"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { requireUser } from "@/lib/auth/dal";
import { ensureAdmin } from "@/lib/auth/guards";
import { prisma } from "@/lib/prisma";
import { settleInvoice } from "@/lib/billing/suspension";
import { isStripeConfigured } from "@/lib/billing/stripe";
import { ensureStripeCustomer } from "@/lib/billing/stripe-customer";
import { ensureStripeInvoiceForPayment } from "@/lib/billing/stripe-charge";

// Paiement d'une facture depuis l'app, lancé par le formulaire de la page de
// paiement (billing/invoices/[invoiceId]/pay).
//
// Deux chemins, selon que Stripe est configuré :
//   - Stripe NON configuré (dev sans clé) → raccourci de DÉMONSTRATION : règlement
//     simulé (PENDING → PAID + levée de coupure via settleInvoice), aucun débit. Seul
//     cas où ce raccourci subsiste ; la page affiche alors un bandeau « démonstration ».
//   - Stripe configuré → VRAI encaissement : on garantit une facture Stripe
//     « send_invoice » finalisée pour notre facture puis on redirige vers sa page de
//     paiement hébergée (hosted_invoice_url), où l'utilisateur saisit sa carte. La
//     confirmation revient par le webhook invoice.paid (déjà en place) →
//     markStripeInvoicePaid → settleInvoice (PAID + levée de coupure).
export async function payInvoice(formData: FormData): Promise<void> {
  const workspaceId = String(formData.get("workspaceId") ?? "");
  const invoiceId = String(formData.get("invoiceId") ?? "");
  if (!workspaceId || !invoiceId) throw new Error("Paramètres manquants");

  const user = await requireUser();
  const denied = await ensureAdmin(user.id, workspaceId);
  if (denied) throw new Error(denied);

  const detail = `/app/workspaces/${workspaceId}/billing/invoices/${invoiceId}`;

  // La facture doit appartenir à l'espace et être en attente (sinon rien à payer).
  const invoice = await prisma.invoice.findFirst({
    where: { id: invoiceId, workspaceId, status: "PENDING" },
    select: { id: true },
  });
  if (!invoice) redirect(detail);

  // Stripe non configuré : raccourci de démonstration (aucun débit réel).
  if (!isStripeConfigured()) {
    await settleInvoice(invoice.id);
    // Rafraîchit le cache de l'espace : si ce règlement a levé la coupure (plus
    // aucune facture échue), la redirection vers le détail doit montrer l'espace
    // réactivé, et non une vue encore perçue comme suspendue (cache de route).
    revalidatePath(`/app/workspaces/${workspaceId}`);
    redirect(detail);
  }

  // Stripe configuré : vrai encaissement via la page de paiement hébergée.
  await ensureStripeCustomer(workspaceId);
  const ensured = await ensureStripeInvoiceForPayment(invoice.id);

  // Aucune facture Stripe possible (mois à 0 € ou garde interne) : rien à payer.
  // En pratique inatteignable (une facture 0 € sort déjà PAID, jamais PENDING).
  if (!ensured) redirect(detail);

  // Déjà payée côté Stripe (webhook invoice.paid déjà passé, ou reçu entre-temps) :
  // settleInvoice est idempotent, retour au détail.
  if (ensured.status === "paid") redirect(detail);

  if (!ensured.hostedInvoiceUrl) {
    throw new Error("Facture Stripe sans page de paiement hébergée.");
  }

  redirect(ensured.hostedInvoiceUrl);
}
