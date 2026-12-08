"use client";

import { useActionState, useState } from "react";
import { setDocumentShare, regenerateDocumentShareToken } from "@/lib/actions/documents";
import { useT } from "@/lib/i18n/context";
import { buttonClass } from "@/components/Button";
import { inputClass, errorClass } from "@/components/ui";

// Panneau « Partage externe » de la page détail d'un document FICHIER.
// L'interrupteur et le bouton « Régénérer » sont des <form> branchés sur des
// Server Actions (gardées : membership + accès projet) ; le lien + l'état sont
// re-rendus par le serveur après revalidatePath. « Copier » est purement client.
export function ShareDocumentPanel({
  documentId,
  shareEnabled,
  shareToken,
  shareUrl,
}: {
  documentId: string;
  shareEnabled: boolean;
  shareToken: string | null;
  // URL publique complète (${APP_URL}/d/<token>), calculée côté serveur ; null
  // quand le partage est coupé.
  shareUrl: string | null;
}) {
  const t = useT();
  const [toggleState, toggleAction, togglePending] = useActionState(setDocumentShare, undefined);
  const [regenState, regenAction, regenPending] = useActionState(
    regenerateDocumentShareToken,
    undefined,
  );
  const [copied, setCopied] = useState(false);

  async function copy() {
    if (!shareUrl) return;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Presse-papiers indisponible (contexte non sécurisé) : l'utilisateur peut
      // sélectionner le champ et copier manuellement.
    }
  }

  const on = shareEnabled && !!shareToken;

  return (
    <div className="space-y-3">
      <form action={toggleAction} className="flex items-center justify-between gap-3">
        <input type="hidden" name="documentId" value={documentId} />
        <input type="hidden" name="enabled" value={on ? "0" : "1"} />
        <span className="text-sm font-medium">{t.share.toggleLabel}</span>
        <button
          type="submit"
          role="switch"
          aria-checked={on}
          aria-label={t.share.toggleLabel}
          disabled={togglePending}
          className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition disabled:cursor-not-allowed disabled:opacity-60 ${
            on ? "bg-indigo-600" : "bg-zinc-300 dark:bg-zinc-700"
          }`}
        >
          <span
            className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition ${
              on ? "translate-x-6" : "translate-x-1"
            }`}
          />
        </button>
      </form>
      {toggleState?.error && <p className={errorClass}>{toggleState.error}</p>}

      {on && shareUrl && (
        <div className="space-y-3 rounded-xl border border-amber-300 bg-amber-50 p-4 dark:border-amber-900/60 dark:bg-amber-950/30">
          <p className="text-sm text-amber-800 dark:text-amber-200">⚠️ {t.share.warning}</p>
          <div>
            <span className="text-xs uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
              {t.share.linkLabel}
            </span>
            <div className="mt-1 flex flex-wrap items-center gap-2">
              <input
                readOnly
                value={shareUrl}
                onFocus={(e) => e.currentTarget.select()}
                className={`${inputClass} max-w-md font-mono text-xs`}
              />
              <button type="button" onClick={copy} className={buttonClass("secondary")}>
                {copied ? t.share.copied : t.share.copy}
              </button>
              <form
                action={regenAction}
                onSubmit={(e) => {
                  if (!confirm(t.share.regenerateConfirm)) e.preventDefault();
                }}
              >
                <input type="hidden" name="documentId" value={documentId} />
                <button
                  type="submit"
                  disabled={regenPending}
                  className={buttonClass("secondary")}
                >
                  {t.share.regenerate}
                </button>
              </form>
            </div>
            {regenState?.error && <p className={`mt-2 ${errorClass}`}>{regenState.error}</p>}
          </div>
        </div>
      )}
    </div>
  );
}
