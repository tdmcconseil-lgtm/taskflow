import Stripe from "stripe";
import { prisma } from "@/lib/prisma";
import { getStripe } from "@/lib/billing/stripe";

// Création/finalisation de la facture Stripe correspondant à l'une de nos factures
// mensuelles. DEUX usages, qui partagent le même mécanisme (ce helper), pour ne
// pas dupliquer la logique ni créer deux factures Stripe pour une même Invoice :
//
//   - Prélèvement automatique de nuit (chargeInvoiceViaStripe) : collection_method
//     « charge_automatically ». La finalisation déclenche la tentative de
//     prélèvement sur la carte par défaut. Appelé APRÈS l'émission de notre facture
//     (jamais dans la transaction DB : c'est un appel réseau).
//   - Paiement manuel depuis l'app (ensureStripeInvoiceForPayment) : collection_method
//     « send_invoice », days_until_due = 0 → facture « open » avec une page hébergée
//     « payer maintenant » (saisie carte), SANS auto-débit. Renvoie le
//     hosted_invoice_url vers lequel rediriger l'utilisateur.
//
// No-op (renvoie null) si : Stripe non configuré, espace sans Customer Stripe ou
// montant nul (mois à 0 €). Si la facture est DÉJÀ liée à Stripe (stripeInvoiceId
// présent) mais que le brouillon n'a pas été finalisé lors d'un passage précédent
// (crash entre la liaison en base et la finalisation), on REPREND la création —
// ligne manquante puis finalisation — au lieu de sortir sèchement, sinon la facture
// resterait un brouillon jamais prélevé. La clé d'idempotence `inv_<id>` garantit
// UNE seule facture Stripe par Invoice : le premier chemin qui crée fixe la
// collection_method (en pratique exclusif : clic manuel sur facture fraîche vs batch
// de nuit). Idempotent via des clés d'idempotence dérivées de l'id de notre facture.
// Le résultat du paiement revient par le webhook (invoice.paid → facture marquée
// payée + coupure levée ; invoice.payment_failed → laissé au recouvrement de nuit).

function monthLabel(periodStart: Date): string {
  const y = periodStart.getUTCFullYear();
  const m = String(periodStart.getUTCMonth() + 1).padStart(2, "0");
  return `${m}/${y}`;
}

/** Issue d'une facture Stripe garantie. `null` = aucune facture Stripe (non
 *  configuré / espace sans Customer / mois à 0 €). */
export type EnsuredStripeInvoice = {
  /** Statut Stripe après garantie (draft ne devrait plus apparaître : on finalise). */
  status: Stripe.Invoice.Status | null;
  /** Page hébergée « payer maintenant » (null tant que non finalisée / déjà payée). */
  hostedInvoiceUrl: string | null;
};

type CollectionMethod = "charge_automatically" | "send_invoice";

// Cœur partagé : garantit une facture Stripe finalisée pour notre Invoice, selon le
// mode de collecte demandé, et renvoie son statut + son hosted_invoice_url.
async function ensureFinalizedStripeInvoice(
  invoiceId: string,
  collectionMethod: CollectionMethod,
): Promise<EnsuredStripeInvoice | null> {
  const stripe = getStripe();
  if (!stripe) return null;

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
  if (!invoice) return null;
  const customerId = invoice.workspace.stripeCustomerId;
  if (!customerId) return null; // espace sans paiement Stripe configuré
  if (invoice.amountCents <= 0) return null; // rien à encaisser (mois à 0 €)

  const description = `getRIDA — facturation ${monthLabel(invoice.periodStart)}`;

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
        `ensureFinalizedStripeInvoice: facture Stripe ${stripeInvoiceId} introuvable (facture ${invoice.id})`,
        err,
      );
      return null;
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
            description,
          },
          { idempotencyKey: `invitem_${invoice.id}` },
        );
      }
      // (2) Finaliser → facture « open » (déclenche le prélèvement pour
      //     charge_automatically ; produit la page hébergée pour send_invoice).
      existing = await stripe.invoices.finalizeInvoice(stripeInvoiceId);
    }
    // Tout autre statut (open / paid / uncollectible / void) : déjà finalisée → on ne
    // re-finalise JAMAIS (Stripe renverrait une erreur). On renvoie l'état tel quel.
    return {
      status: existing.status,
      hostedInvoiceUrl: existing.hosted_invoice_url ?? null,
    };
  }

  // 1) Facture Stripe en brouillon, selon le mode de collecte demandé.
  const createParams: Stripe.InvoiceCreateParams = {
    customer: customerId,
    collection_method: collectionMethod,
    auto_advance: false,
    metadata: { invoiceId: invoice.id, workspaceId: invoice.workspace.id },
  };
  // send_invoice exige une échéance ; 0 jour = « payer maintenant » (page hébergée).
  if (collectionMethod === "send_invoice") createParams.days_until_due = 0;

  const draft = await stripe.invoices.create(createParams, {
    idempotencyKey: `inv_${invoice.id}`,
  });
  if (!draft.id) return null;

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
      description,
    },
    { idempotencyKey: `invitem_${invoice.id}` },
  );

  // 3) Finaliser → facture « open » (prélèvement pour charge_automatically ; page
  //    hébergée « payer maintenant » pour send_invoice).
  const finalized = await stripe.invoices.finalizeInvoice(draft.id);
  return {
    status: finalized.status,
    hostedInvoiceUrl: finalized.hosted_invoice_url ?? null,
  };
}

// Prélèvement automatique de nuit : facture Stripe à collecte automatique sur la
// carte par défaut. Le résultat (hosted_invoice_url) ne sert pas ici.
export async function chargeInvoiceViaStripe(invoiceId: string): Promise<void> {
  await ensureFinalizedStripeInvoice(invoiceId, "charge_automatically");
}

// Paiement manuel depuis l'app : garantit une facture Stripe « send_invoice »
// finalisée et renvoie son statut + la page hébergée vers laquelle rediriger.
// `null` = aucune facture Stripe (non configuré / espace sans Customer / 0 €).
export async function ensureStripeInvoiceForPayment(
  invoiceId: string,
): Promise<EnsuredStripeInvoice | null> {
  return ensureFinalizedStripeInvoice(invoiceId, "send_invoice");
}
