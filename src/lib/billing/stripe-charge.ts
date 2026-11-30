import Stripe from "stripe";
import { prisma } from "@/lib/prisma";
import { getStripe } from "@/lib/billing/stripe";

// Crée (et finalise) la facture Stripe correspondant à l'une de nos factures
// mensuelles, pour prélèvement automatique sur la carte enregistrée. Appelé par
// le traitement de nuit APRÈS l'émission de notre facture (jamais dans la
// transaction DB : c'est un appel réseau).
//
// No-op si : Stripe non configuré, espace sans Customer Stripe ou montant nul
// (mois à 0 €). Si la facture est DÉJÀ liée à Stripe (stripeInvoiceId présent) mais
// que le brouillon n'a pas été finalisé lors d'un passage précédent (crash entre la
// liaison en base et la finalisation), on REPREND la création — ligne manquante puis
// finalisation — au lieu de sortir sèchement, sinon la facture resterait un brouillon
// jamais prélevé. Idempotent via des clés d'idempotence dérivées de l'id de notre
// facture. Le résultat du paiement revient par le webhook (invoice.paid → facture
// marquée payée + coupure levée ; invoice.payment_failed → laissé au recouvrement
// de nuit).

function monthLabel(periodStart: Date): string {
  const y = periodStart.getUTCFullYear();
  const m = String(periodStart.getUTCMonth() + 1).padStart(2, "0");
  return `${m}/${y}`;
}

export async function chargeInvoiceViaStripe(invoiceId: string): Promise<void> {
  const stripe = getStripe();
  if (!stripe) return;

  const invoice = await prisma.invoice.findUnique({
    where: { id: invoiceId },
    select: {
      id: true,
      amountCents: true,
      periodStart: true,
      stripeInvoiceId: true,
      workspace: { select: { id: true, stripeCustomerId: true } },
    },
  });
  if (!invoice) return;
  const customerId = invoice.workspace.stripeCustomerId;
  if (!customerId) return; // espace sans paiement Stripe configuré
  if (invoice.amountCents <= 0) return; // rien à encaisser (mois à 0 €)

  // Reprise : la facture Stripe est déjà liée → un passage précédent avait commencé
  // la création. On ne sort plus sèchement : on reprend là où ça s'est arrêté, car un
  // crash entre la liaison en base et la finalisation laisserait un brouillon jamais
  // prélevé.
  if (invoice.stripeInvoiceId) {
    const stripeInvoiceId = invoice.stripeInvoiceId;
    let existing: Stripe.Invoice;
    try {
      existing = await stripe.invoices.retrieve(stripeInvoiceId);
    } catch (err) {
      // Brouillon introuvable côté Stripe (supprimé manuellement, cas rare). On ne le
      // recrée PAS automatiquement — éviter les surprises : on journalise et on sort.
      console.error(
        `chargeInvoiceViaStripe: facture Stripe ${stripeInvoiceId} introuvable (facture ${invoice.id})`,
        err,
      );
      return;
    }

    if (existing.status === "draft") {
      // La création s'était interrompue avant finalisation.
      // (1) S'assurer que la ligne existe SANS doublon. On NE se repose PAS que sur la
      //     clé d'idempotence : les clés Stripe expirent après 24 h, donc une reprise
      //     tardive pourrait recréer une 2e ligne — d'où la vérification explicite de
      //     présence.
      const items = await stripe.invoiceItems.list({ invoice: stripeInvoiceId });
      if (items.data.length === 0) {
        await stripe.invoiceItems.create(
          {
            customer: customerId,
            invoice: stripeInvoiceId,
            amount: invoice.amountCents,
            currency: "eur",
            description: `getRIDA — facturation ${monthLabel(invoice.periodStart)}`,
          },
          { idempotencyKey: `invitem_${invoice.id}` },
        );
      }
      // (2) Finaliser → déclenche la tentative de prélèvement sur la carte par défaut.
      await stripe.invoices.finalizeInvoice(stripeInvoiceId);
    }
    // Tout autre statut (open / paid / uncollectible / void) : déjà finalisée et
    // traitée → no-op. On ne re-finalise JAMAIS (Stripe renverrait une erreur).
    return;
  }

  // 1) Facture Stripe en brouillon (prélèvement automatique).
  const draft = await stripe.invoices.create(
    {
      customer: customerId,
      collection_method: "charge_automatically",
      auto_advance: false,
      metadata: { invoiceId: invoice.id, workspaceId: invoice.workspace.id },
    },
    { idempotencyKey: `inv_${invoice.id}` },
  );
  if (!draft.id) return;

  // On lie tout de suite notre facture à la facture Stripe (évite tout doublon si
  // la finalisation échoue : un prochain passage verra stripeInvoiceId présent).
  await prisma.invoice.update({
    where: { id: invoice.id },
    data: { stripeInvoiceId: draft.id },
  });

  // 2) Ligne de facture = montant du mois, rattachée à cette facture Stripe.
  await stripe.invoiceItems.create(
    {
      customer: customerId,
      invoice: draft.id,
      amount: invoice.amountCents,
      currency: "eur",
      description: `getRIDA — facturation ${monthLabel(invoice.periodStart)}`,
    },
    { idempotencyKey: `invitem_${invoice.id}` },
  );

  // 3) Finaliser → déclenche la tentative de prélèvement sur la carte par défaut.
  await stripe.invoices.finalizeInvoice(draft.id);
}
