"use client";

import { useActionState, useEffect, useRef, useState, type ReactNode } from "react";
import { renameWorkspace } from "@/lib/actions/workspaces";
import { useT } from "@/lib/i18n/context";

// Titre de l'espace, éditable en place par un administrateur. Au repos, le nom
// s'affiche avec un crayon à sa droite (rendu uniquement si `canEdit`). Au clic,
// le titre devient un champ pré-rempli avec deux boutons (Valider / Annuler) :
//   - Entrée valide, Échap annule (cohérent avec l'UX de la recherche) ;
//   - Valider est bloqué si le champ est vide → message « Entrez un nom. »,
//     effacé dès que l'utilisateur tape ;
//   - les autres erreurs (nom trop court / trop long) viennent du serveur.
// Le `hint` (bulle d'aide) est rendu à droite au repos, masqué pendant l'édition.
export function WorkspaceNameEditor({
  workspaceId,
  name,
  canEdit,
  hint,
}: {
  workspaceId: string;
  name: string;
  canEdit: boolean;
  hint?: ReactNode;
}) {
  const t = useT();
  const [state, formAction, pending] = useActionState(renameWorkspace, undefined);
  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState(name);
  // Erreur locale « nom vide » (garde côté client, avant tout appel serveur).
  const [emptyError, setEmptyError] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  // Renommage réussi → on referme le champ pendant le rendu (ajustement d'état
  // sur changement, sans effet, cf. WorkspaceNav). useActionState renvoie un
  // nouvel objet d'état à chaque soumission : en mémorisant le dernier traité, on
  // ne referme qu'une fois, sans re-refermer si l'utilisateur rouvre après coup.
  const [seenState, setSeenState] = useState(state);
  if (state !== seenState) {
    setSeenState(state);
    if (state?.ok && editing) setEditing(false);
  }

  // Sélectionne le texte à l'ouverture pour un remplacement rapide.
  useEffect(() => {
    if (editing) inputRef.current?.select();
  }, [editing]);

  function startEditing() {
    setValue(name);
    setEmptyError(false);
    setEditing(true);
  }

  function cancel() {
    setEditing(false);
    setEmptyError(false);
  }

  const errorMessage = emptyError ? t.workspace.renameEmpty : state?.error;

  if (!editing) {
    return (
      <span className="inline-flex items-center gap-2">
        <span>{name}</span>
        {canEdit && (
          <button
            type="button"
            onClick={startEditing}
            title={t.workspace.rename}
            aria-label={t.workspace.rename}
            className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-zinc-400 transition hover:bg-zinc-100 hover:text-indigo-600 dark:text-zinc-500 dark:hover:bg-zinc-800 dark:hover:text-indigo-400"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="h-4 w-4"
            >
              <path d="M12 20h9" />
              <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4Z" />
            </svg>
          </button>
        )}
        {hint}
      </span>
    );
  }

  return (
    <form
      action={formAction}
      onSubmit={(e) => {
        // Garde côté client : nom vide → on bloque et on affiche le message.
        if (value.trim() === "") {
          e.preventDefault();
          setEmptyError(true);
          inputRef.current?.focus();
        }
      }}
      className="inline-flex flex-wrap items-center gap-2 align-middle"
    >
      <input type="hidden" name="workspaceId" value={workspaceId} />
      <input
        ref={inputRef}
        name="name"
        value={value}
        autoFocus
        onChange={(e) => {
          setValue(e.target.value);
          if (emptyError) setEmptyError(false);
        }}
        onKeyDown={(e) => {
          // Échap annule l'édition (Entrée valide nativement le formulaire).
          if (e.key === "Escape") {
            e.preventDefault();
            cancel();
          }
        }}
        aria-label={t.workspace.rename}
        aria-invalid={errorMessage ? true : undefined}
        className="min-w-0 max-w-xs flex-1 rounded-lg border border-zinc-300 bg-white px-2 py-1 text-2xl font-semibold tracking-tight text-zinc-900 outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 dark:border-zinc-700 dark:bg-zinc-900 dark:text-white"
      />
      <button
        type="submit"
        data-primary-action=""
        disabled={pending}
        className="inline-flex items-center justify-center rounded-lg bg-indigo-600 px-3 py-1.5 text-sm font-medium text-white transition hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-white disabled:cursor-not-allowed disabled:opacity-60 dark:focus:ring-offset-zinc-950"
      >
        {pending ? "…" : t.workspace.renameSave}
      </button>
      <button
        type="button"
        onClick={cancel}
        disabled={pending}
        className="inline-flex items-center justify-center rounded-lg border border-zinc-300 px-3 py-1.5 text-sm font-medium text-zinc-700 transition hover:bg-zinc-100 disabled:cursor-not-allowed disabled:opacity-60 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800"
      >
        {t.workspace.renameCancel}
      </button>
      {errorMessage && (
        <span className="w-full text-sm font-normal text-red-600 dark:text-red-400">
          {errorMessage}
        </span>
      )}
    </form>
  );
}
