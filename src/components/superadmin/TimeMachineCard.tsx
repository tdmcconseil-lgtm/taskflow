"use client";

import { useFormStatus } from "react-dom";

// « Machine à remonter le temps » — carte de pilotage (console superadmin),
// DEV/LOCAL UNIQUEMENT (rendue seulement si timeMachineEnabled côté serveur).
// Libellés en français en dur : outil de dev invisible en prod, pas d'i18n.

type Props = {
  // true = une date est posée ; false = temps réel.
  simulated: boolean;
  // Libellé lisible de la date active (ou du temps réel).
  label: string;
  // Valeur AAAA-MM-JJ pour pré-remplir le champ date.
  dateValue: string;
  setDate: (formData: FormData) => Promise<void>;
  advanceDays: (formData: FormData) => Promise<void>;
  advanceMonth: () => Promise<void>;
  runNightly: () => Promise<void>;
  reset: () => Promise<void>;
};

function SubmitButton({
  children,
  className,
  confirm,
}: {
  children: React.ReactNode;
  className: string;
  confirm?: string;
}) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      onClick={(e) => {
        if (confirm && !window.confirm(confirm)) e.preventDefault();
      }}
      className={`${className} disabled:opacity-60`}
    >
      {children}
    </button>
  );
}

export function TimeMachineCard({
  simulated,
  label,
  dateValue,
  setDate,
  advanceDays,
  advanceMonth,
  runNightly,
  reset,
}: Props) {
  const secondary =
    "rounded-lg border border-zinc-300 px-3 py-1.5 text-sm font-medium text-zinc-700 transition hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800";

  return (
    <div className="space-y-4 rounded-xl border border-amber-300 bg-amber-50/50 p-4 dark:border-amber-800 dark:bg-amber-950/20">
      <div className="flex items-center gap-2">
        <span className="rounded-full bg-amber-200 px-2 py-0.5 text-xs font-semibold uppercase tracking-wide text-amber-800 dark:bg-amber-900 dark:text-amber-200">
          Dev/local uniquement
        </span>
      </div>

      <div>
        <p className="text-xs font-semibold uppercase tracking-wide text-zinc-400 dark:text-zinc-500">
          Date de facturation active
        </p>
        <p className="mt-1 text-lg font-semibold tabular-nums">
          {simulated ? (
            <>
              <span className="text-amber-700 dark:text-amber-300">{label}</span>{" "}
              <span className="text-sm font-normal text-zinc-500">(simulée)</span>
            </>
          ) : (
            <>
              {label} <span className="text-sm font-normal text-zinc-500">(temps réel)</span>
            </>
          )}
        </p>
      </div>

      {/* Poser une date précise */}
      <form action={setDate} className="flex flex-wrap items-end gap-2">
        <label className="flex flex-col gap-1 text-xs font-medium text-zinc-500 dark:text-zinc-400">
          Poser une date
          <input
            type="date"
            name="date"
            defaultValue={dateValue}
            className="rounded-lg border border-zinc-300 bg-white px-2 py-1 text-sm tabular-nums dark:border-zinc-700 dark:bg-zinc-900"
          />
        </label>
        <SubmitButton className={secondary}>Poser</SubmitButton>
      </form>

      {/* Avancer / Réinitialiser */}
      <div className="flex flex-wrap gap-2">
        <form action={advanceDays}>
          <input type="hidden" name="days" value="1" />
          <SubmitButton className={secondary}>+1 jour</SubmitButton>
        </form>
        <form action={advanceMonth}>
          <SubmitButton className={secondary}>+1 mois</SubmitButton>
        </form>
        <form action={reset}>
          <SubmitButton className={secondary}>Réinitialiser (temps réel)</SubmitButton>
        </form>
      </div>

      {/* Batch de nuit */}
      <div className="border-t border-amber-200 pt-3 dark:border-amber-900">
        <form action={runNightly}>
          <SubmitButton
            confirm="Lancer le traitement de nuit pour la date simulée ? (émission des factures des mois terminés + coupure des espaces échus impayés)"
            className="rounded-lg bg-indigo-600 px-3 py-1.5 text-sm font-medium text-white transition hover:bg-indigo-500"
          >
            Lancer le batch de nuit pour cette date
          </SubmitButton>
        </form>
        <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-400">
          Émet les factures des mois civils terminés, puis suspend les espaces dont une facture
          est échue et impayée. Idempotent (une fois par jour simulé).
        </p>
      </div>
    </div>
  );
}
