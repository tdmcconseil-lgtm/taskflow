import type { Dictionary } from "@/lib/i18n/dictionaries/fr";
import { type Locale } from "@/lib/i18n/config";
import { formatPrice } from "@/lib/plans";
import { formatDate, formatMonth } from "@/lib/labels";
import type { OverdueInvoice } from "@/lib/billing/suspension";
import { payInvoice } from "@/lib/actions/billing";
import { Button } from "@/components/Button";

// Écran affiché à la place de tout l'espace quand celui-ci est suspendu (coupure
// administrative pour facture échue impayée) :
//   - administrateur → explication + liste des factures échues, chacune avec un
//     bouton « Payer » qui déclenche le règlement in-app (démo) MÊME espace
//     suspendu. Le règlement passe par settleInvoice(), qui lève la coupure dès
//     qu'il ne reste plus aucune facture échue ;
//   - membre → message indiquant qu'un administrateur doit régulariser.
// La liste des administrateurs à contacter (leurs emails) est affichée à TOUS les
// membres (admin ET non-admin) pour qu'un membre sache qui relancer. Le layout de
// l'espace est déjà réservé aux membres, donc exposer ces emails est acceptable.
export function SuspendedNotice({
  t,
  locale,
  isAdmin,
  workspaceId,
  invoices,
  admins,
  stripeConfigured,
}: {
  t: Dictionary;
  locale: Locale;
  isAdmin: boolean;
  workspaceId: string;
  invoices: OverdueInvoice[];
  admins: { name: string; email: string }[];
  // Stripe actif → le règlement in-app débite réellement : on masque le bandeau
  // « démonstration » (sinon il subsiste pour signaler le paiement simulé).
  stripeConfigured: boolean;
}) {
  const s = t.suspended;
  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div className="rounded-xl border border-red-300 bg-red-50 p-5 dark:border-red-900 dark:bg-red-950/30">
        <h1 className="text-xl font-semibold tracking-tight text-red-900 dark:text-red-200">
          {s.title}
        </h1>
        <p className="mt-2 text-sm text-red-900/80 dark:text-red-200/80">
          {isAdmin ? s.adminLead : s.memberLead}
        </p>
      </div>

      {isAdmin && invoices.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-xs font-semibold uppercase tracking-wide text-zinc-400 dark:text-zinc-500">
            {s.invoicesTitle}
          </h2>
          {/* Bandeau démonstration : affiché UNIQUEMENT si Stripe n'est pas configuré
              (le règlement in-app est alors simulé, cf. src/lib/actions/billing.ts).
              Masqué dès que Stripe est branché, car le paiement débite réellement. */}
          {!stripeConfigured && (
            <p className="rounded-lg border border-amber-300 bg-amber-50 px-4 py-3 text-xs text-amber-800 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-300">
              {t.invoices.paySimulation}
            </p>
          )}
          <ul className="divide-y divide-zinc-200 overflow-hidden rounded-xl border border-zinc-200 dark:divide-zinc-800 dark:border-zinc-800">
            {invoices.map((inv) => (
              <li
                key={inv.id}
                className="flex flex-wrap items-center justify-between gap-3 bg-white p-4 dark:bg-zinc-900"
              >
                <div className="flex flex-wrap items-baseline gap-2">
                  <span className="font-medium">{formatMonth(inv.periodStart, locale)}</span>
                  <span className="text-sm font-medium">{formatPrice(inv.amountCents)}</span>
                  <span className="text-xs text-red-600 dark:text-red-400">
                    {s.overdueSince.replace("{date}", formatDate(inv.dueAt, locale) ?? "")}
                  </span>
                </div>
                {/* Paiement depuis l'écran de blocage : form inline avec l'action
                    serveur existante (re-contrôle le rôle admin côté serveur). */}
                <form action={payInvoice}>
                  <input type="hidden" name="workspaceId" value={workspaceId} />
                  <input type="hidden" name="invoiceId" value={inv.id} />
                  <Button type="submit" variant="primary" size="sm">
                    {s.pay}
                  </Button>
                </form>
              </li>
            ))}
          </ul>
        </section>
      )}

      {admins.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-xs font-semibold uppercase tracking-wide text-zinc-400 dark:text-zinc-500">
            {s.adminsTitle}
          </h2>
          <ul className="divide-y divide-zinc-200 overflow-hidden rounded-xl border border-zinc-200 dark:divide-zinc-800 dark:border-zinc-800">
            {admins.map((a) => (
              <li
                key={a.email}
                className="flex flex-wrap items-center justify-between gap-2 bg-white p-4 dark:bg-zinc-900"
              >
                {a.name && <span className="font-medium">{a.name}</span>}
                <a
                  href={`mailto:${a.email}`}
                  className="text-sm text-indigo-600 hover:underline dark:text-indigo-400"
                >
                  {a.email}
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
