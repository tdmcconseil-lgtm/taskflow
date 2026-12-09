// Lockup de marque getRIDA (symbole + mot). Deux images permutées selon le
// thème via Tailwind (`dark:`) : version couleur sur fond clair, version « on
// dark » (mot blanc) sur fond sombre. Pas de clignotement au changement de
// thème (les deux sont dans le DOM, une seule est affichée). Le mot est déjà
// vectorisé (Poppins → tracés) : aucune dépendance de police.
//
// Les fichiers sont servis depuis /public. Ratio natif 246.87 × 56 : on ne
// fixe que la hauteur (via `className`, défaut h-7 ≈ 28 px), la largeur suit.
type Props = { className?: string };

export function BrandLogo({ className = "h-7" }: Props) {
  const cls = `w-auto ${className}`;
  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/getrida-logo.svg"
        alt="getRIDA"
        width={247}
        height={56}
        className={`block dark:hidden ${cls}`}
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/getrida-logo-ondark.svg"
        alt="getRIDA"
        width={247}
        height={56}
        className={`hidden dark:block ${cls}`}
      />
    </>
  );
}
