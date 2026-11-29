"use client";

import { useEffect, useRef, useState } from "react";
import { useT } from "@/lib/i18n/context";

// Aperçu de description d'une tâche dans les listes (TaskRow, ReorderableSubtasks).
//
// Objectif : chaque ligne de tâche garde la MÊME HAUTEUR par défaut.
// - Par défaut l'aperçu reste sur la 1re ligne (tronqué) → hauteur uniforme.
// - Si le texte dépasse une ligne, un bouton « afficher plus » (▼) s'ajoute à la
//   fin de cette 1re ligne. Au clic, le texte complet se déplie et un bouton
//   « afficher moins » (▲) apparaît en bas pour replier.
// - Si le texte tient sur une ligne : aucun bouton.
//
// Rendu progressif : côté serveur / sans JS, on affiche l'aperçu tronqué
// proprement (ligne clampée, pas de bouton). La détection de dépassement et le
// dépliage se font côté client, sans saut de layout (le <p> reste le même
// élément mesuré). L'état est local à chaque tâche.
export function DescriptionPreview({
  description,
  className = "text-zinc-500 dark:text-zinc-400",
}: {
  description: string | null;
  // Classes de couleur du texte (varient selon l'état « terminé »).
  className?: string;
}) {
  const t = useT();
  const pRef = useRef<HTMLParagraphElement>(null);
  const [expanded, setExpanded] = useState(false);
  const [overflows, setOverflows] = useState(false);

  // Pas de description : placeholder insécable pour garder la hauteur de ligne.
  const hasDescription = Boolean(description && description.trim());

  // Détection du dépassement d'une ligne : on compare la hauteur réelle du
  // contenu (scrollHeight) à la hauteur affichée (clientHeight) quand le <p>
  // est clampé à une ligne. On ne mesure donc que lorsqu'il est replié.
  useEffect(() => {
    if (!hasDescription || expanded) return;
    const el = pRef.current;
    if (!el) return;
    const measure = () => {
      setOverflows(el.scrollHeight > el.clientHeight + 1);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [hasDescription, expanded, description]);

  if (!hasDescription) {
    return (
      <p className={`mt-0.5 line-clamp-1 text-sm ${className}`}>
        <span aria-hidden="true">&nbsp;</span>
      </p>
    );
  }

  return (
    <div className={expanded ? "mt-0.5" : "mt-0.5 flex items-baseline gap-1.5"}>
      <p
        ref={pRef}
        className={`text-sm ${className} ${
          expanded ? "whitespace-pre-line break-words" : "line-clamp-1 min-w-0 flex-1"
        }`}
      >
        {description}
      </p>
      {overflows && (
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          aria-expanded={expanded}
          className={`shrink-0 whitespace-nowrap text-xs font-medium text-indigo-600 hover:underline dark:text-indigo-400 ${
            expanded ? "mt-1 inline-flex" : ""
          }`}
        >
          {expanded ? t.task.showLess : t.task.showMore}
          <span aria-hidden="true">{expanded ? " ▲" : " ▼"}</span>
        </button>
      )}
    </div>
  );
}
