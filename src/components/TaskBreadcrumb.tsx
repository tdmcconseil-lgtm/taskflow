"use client";

// Fil d'Ariane de la fiche tâche.
//
// Rendu COMPLET côté serveur (SSR) : tous les segments en toutes lettres, sur
// une seule ligne. Côté client, si le fil déborde de sa ligne, les segments
// sont abrégés en « … » dans un ORDRE DE PRIORITÉ STRICT — chacun jusqu'à n'être
// plus que « … » AVANT d'entamer le suivant :
//   1. Espace (lien workspace)            — abrégé en PREMIER
//   2. Projet racine (ancestors[0])       — ensuite
//   3. Tâches intermédiaires (gauche→droite : la plus proche du projet d'abord,
//      le parent direct reste lisible le plus longtemps)
//   4. Tâche affichée (task.title)        — en DERNIER
// L'ordre de priorité correspond exactement à l'ordre gauche→droite des
// segments (le segment courant, tout à droite, est donc abrégé en dernier).
//
// Le contrôle « ↑ Remonter » en fin de fil reste TOUJOURS entièrement visible.
// Un segment abrégé révèle son libellé complet au survol (title=) et reste
// accessible (aria-label + texte visible pour lecteurs d'écran).
//
// SSR-safe : le rendu initial client (aucun segment abrégé) est identique au
// SSR ; l'abréviation n'intervient qu'après hydratation, sans saut de layout.

import { useCallback, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";

export type Crumb = {
  href: string | null;
  label: string;
  /** La tâche affichée (dernier segment, non cliquable). */
  current?: boolean;
};

const ELLIPSIS = "…";

const labelClass = "truncate";
const linkClass = "hover:underline";
const currentClass = "text-zinc-700 dark:text-zinc-300";
const sepClass = "shrink-0 text-zinc-300 dark:text-zinc-600";

export function TaskBreadcrumb({
  segments,
  upHref,
  upLabel,
}: {
  segments: Crumb[];
  upHref: string;
  upLabel: string;
}) {
  // Indices des segments actuellement abrégés en « … ».
  const [collapsed, setCollapsed] = useState<Set<number>>(() => new Set());

  const innerRef = useRef<HTMLDivElement>(null);
  // Calque de mesure (invisible) : tous les segments en toutes lettres, pour
  // connaître la largeur naturelle de chaque libellé quel que soit l'état visible.
  const measureRef = useRef<HTMLDivElement>(null);

  const recompute = useCallback(() => {
    const inner = innerRef.current;
    const measure = measureRef.current;
    if (!inner || !measure) return;

    const available = inner.clientWidth;
    // Largeur totale naturelle (tous segments pleins + séparateurs + gaps).
    const naturalTotal = measure.scrollWidth;

    const labelEls = measure.querySelectorAll<HTMLElement>("[data-crumb]");
    const ellipsisEl = measure.querySelector<HTMLElement>("[data-ellipsis]");
    const ellipsisW = ellipsisEl ? ellipsisEl.getBoundingClientRect().width : 0;

    const next = new Set<number>();
    let deficit = naturalTotal - available;

    if (deficit > 0.5) {
      // Abréger dans l'ordre gauche→droite (= ordre de priorité) tant que ça
      // déborde. Chaque segment abrégé fait gagner (largeurLibellé − largeur«…»).
      for (let i = 0; i < labelEls.length && deficit > 0.5; i++) {
        const w = labelEls[i].getBoundingClientRect().width;
        const saving = w - ellipsisW;
        if (saving <= 0) continue; // libellé déjà ≤ « … » : rien à gagner
        next.add(i);
        deficit -= saving;
      }
    }

    setCollapsed((prev) => {
      if (prev.size === next.size) {
        let same = true;
        for (const i of next) if (!prev.has(i)) { same = false; break; }
        if (same) return prev;
      }
      return next;
    });
  }, []);

  useLayoutEffect(() => {
    recompute();
    const inner = innerRef.current;
    if (!inner || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(() => recompute());
    ro.observe(inner);
    // Recalcul après chargement des polices (leurs métriques changent la largeur).
    const fonts = (document as Document & { fonts?: FontFaceSet }).fonts;
    if (fonts?.ready) fonts.ready.then(() => recompute()).catch(() => {});
    return () => ro.disconnect();
  }, [recompute, segments]);

  const renderSegment = (c: Crumb, i: number, isCollapsed: boolean) => {
    const content = isCollapsed ? ELLIPSIS : c.label;
    const title = isCollapsed ? c.label : undefined;
    if (c.current || c.href === null) {
      return (
        <span
          className={`min-w-0 shrink ${labelClass} ${currentClass}`}
          title={title}
          aria-label={isCollapsed ? c.label : undefined}
        >
          {content}
        </span>
      );
    }
    return (
      <Link
        href={c.href}
        className={`min-w-0 shrink ${labelClass} ${linkClass}`}
        title={title}
        aria-label={isCollapsed ? c.label : undefined}
      >
        {content}
      </Link>
    );
  };

  return (
    <nav className="relative flex min-w-0 items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400">
      {/* Chemin : UNE seule ligne, jamais de wrap ; débordement masqué. */}
      <div
        ref={innerRef}
        className="flex min-w-0 flex-1 items-center gap-1 overflow-hidden whitespace-nowrap"
      >
        {segments.map((c, i) => (
          <span key={i} className="flex min-w-0 shrink items-center gap-1">
            {i > 0 && <span className={sepClass} aria-hidden>›</span>}
            {renderSegment(c, i, collapsed.has(i))}
          </span>
        ))}
      </div>

      {/* Calque de mesure : toujours tous les segments pleins, pour connaître
          les largeurs naturelles. Enfermé dans un conteneur 0×0 `overflow-hidden`
          afin de ne JAMAIS élargir la page (pas de scroll horizontal) ; `w-max`
          empêche le flex de rétrécir les segments (mesure fidèle). */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-0 top-0 h-0 w-0 overflow-hidden"
      >
        <div
          ref={measureRef}
          className="flex w-max items-center gap-1 whitespace-nowrap"
        >
          {segments.map((c, i) => (
            <span key={i} className="flex items-center gap-1">
              {i > 0 && <span className={sepClass}>›</span>}
              <span data-crumb className={labelClass}>{c.label}</span>
            </span>
          ))}
          <span data-ellipsis className={labelClass}>{ELLIPSIS}</span>
        </div>
      </div>

      {/* Contrôle « Remonter » seul (flèche + mot), en fin de fil, toujours
          visible : navigue d'un cran au-dessus. */}
      <Link
        href={upHref}
        title={upLabel}
        aria-label={upLabel}
        className="inline-flex shrink-0 items-center gap-1 text-indigo-600 hover:underline dark:text-indigo-400"
      >
        <span aria-hidden>↑</span>
        <span>{upLabel}</span>
      </Link>
    </nav>
  );
}
