import { prisma } from "@/lib/prisma";
import { requireStripe } from "@/lib/billing/stripe";

// Garantit qu'un espace possède un Customer Stripe (avec un e-mail de facturation)
// et renvoie son id. Idempotent : réutilise Workspace.stripeCustomerId s'il existe,
// sinon crée le Customer (nom, e-mail et workspaceId en metadata) puis l'enregistre.
//
// L'e-mail est REQUIS par Stripe pour le paiement manuel via facture hébergée
// (collection_method "send_invoice"). On le dérive du profil d'organisation
// (contactEmail) et, à défaut, de l'e-mail du propriétaire de l'espace. Si un
// Customer existait déjà sans e-mail (créé avant cette garantie), on le complète.
//
// L'appelant doit s'assurer que Stripe est configuré (sinon requireStripe lève).
export async function ensureStripeCustomer(workspaceId: string): Promise<string> {
  const workspace = await prisma.workspace.findUnique({
    where: { id: workspaceId },
    select: {
      id: true,
      name: true,
      stripeCustomerId: true,
      organizationProfile: { select: { legalName: true, contactEmail: true } },
      // Propriétaire de l'espace : e-mail de repli pour la facturation Stripe.
      members: {
        where: { role: "OWNER", deactivatedAt: null },
        select: { user: { select: { email: true } } },
        orderBy: { createdAt: "asc" },
        take: 1,
      },
    },
  });
  if (!workspace) throw new Error(`Espace introuvable : ${workspaceId}`);

  const stripe = requireStripe();
  const billingEmail =
    workspace.organizationProfile?.contactEmail ??
    workspace.members[0]?.user.email ??
    undefined;

  if (workspace.stripeCustomerId) {
    // Compléter l'e-mail d'un Customer préexistant qui n'en aurait pas (requis pour
    // send_invoice). On ne touche pas à un e-mail déjà posé. BEST-EFFORT : un échec
    // Stripe transitoire sur ce complément ne doit PAS casser la mise en place de
    // carte ni le paiement (avant, ce chemin ne faisait aucun appel réseau). On
    // journalise et on continue : une vraie erreur Stripe sera de toute façon
    // remontée par l'appel de paiement/prélèvement qui suit (même esprit que la
    // reprise best-effort de chargeInvoiceViaStripe).
    if (billingEmail) {
      try {
        const existing = await stripe.customers.retrieve(workspace.stripeCustomerId);
        if (!existing.deleted && !existing.email) {
          await stripe.customers.update(workspace.stripeCustomerId, { email: billingEmail });
        }
      } catch (err) {
        console.warn(
          `ensureStripeCustomer: complément e-mail du Customer ${workspace.stripeCustomerId} ignoré (erreur Stripe)`,
          err,
        );
      }
    }
    return workspace.stripeCustomerId;
  }

  const customer = await stripe.customers.create({
    name: workspace.organizationProfile?.legalName ?? workspace.name,
    email: billingEmail,
    metadata: { workspaceId: workspace.id },
  });

  // Course possible (deux appels concurrents) : si un autre a déjà posé l'id,
  // on garde le premier et on n'écrase pas.
  const updated = await prisma.workspace.updateMany({
    where: { id: workspace.id, stripeCustomerId: null },
    data: { stripeCustomerId: customer.id },
  });
  if (updated.count === 0) {
    const fresh = await prisma.workspace.findUnique({
      where: { id: workspace.id },
      select: { stripeCustomerId: true },
    });
    return fresh?.stripeCustomerId ?? customer.id;
  }
  return customer.id;
}
