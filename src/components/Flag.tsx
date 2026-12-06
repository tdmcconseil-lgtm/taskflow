import type { Locale } from "@/lib/i18n/config";

// Drapeaux en SVG (rendus identiquement sur tous les systèmes, contrairement aux
// emojis de drapeaux que Windows n'affiche pas). Ratio 3:2, viewBox 30×20.
export function Flag({
  locale,
  className = "h-3.5 w-5",
}: {
  locale: Locale;
  className?: string;
}) {
  const common = {
    viewBox: "0 0 30 20",
    className: `inline-block shrink-0 rounded-[2px] ring-1 ring-black/10 dark:ring-white/15 ${className}`,
    role: "img" as const,
    "aria-hidden": true,
  };

  if (locale === "fr") {
    return (
      <svg {...common}>
        <rect width="30" height="20" fill="#fff" />
        <rect width="10" height="20" fill="#0055A4" />
        <rect x="20" width="10" height="20" fill="#EF4135" />
      </svg>
    );
  }

  if (locale === "es") {
    return (
      <svg {...common}>
        <rect width="30" height="20" fill="#AA151B" />
        <rect y="5" width="30" height="10" fill="#F1BF00" />
      </svg>
    );
  }

  if (locale === "de") {
    // Allemagne : trois bandes horizontales noir / rouge / or.
    return (
      <svg {...common}>
        <rect width="30" height="20" fill="#FFCE00" />
        <rect width="30" height="13.34" fill="#DD0000" />
        <rect width="30" height="6.67" fill="#000" />
      </svg>
    );
  }

  if (locale === "it") {
    // Italie : trois bandes verticales vert / blanc / rouge.
    return (
      <svg {...common}>
        <rect width="30" height="20" fill="#F4F5F0" />
        <rect width="10" height="20" fill="#008C45" />
        <rect x="20" width="10" height="20" fill="#CD212A" />
      </svg>
    );
  }

  if (locale === "pt") {
    // Portugal : vert (hampe) / rouge, sphère armillaire sur la jonction.
    return (
      <svg {...common}>
        <rect width="30" height="20" fill="#DA291C" />
        <rect width="12" height="20" fill="#046A38" />
        <circle cx="12" cy="10" r="3.2" fill="#FFE000" stroke="#fff" strokeWidth="0.5" />
        <circle cx="12" cy="10" r="1.4" fill="#DA291C" />
      </svg>
    );
  }

  if (locale === "nl") {
    // Pays-Bas : trois bandes horizontales rouge / blanc / bleu.
    return (
      <svg {...common}>
        <rect width="30" height="20" fill="#fff" />
        <rect width="30" height="6.67" fill="#AE1C28" />
        <rect y="13.33" width="30" height="6.67" fill="#21468B" />
      </svg>
    );
  }

  if (locale === "pl") {
    // Pologne : blanc en haut, rouge en bas.
    return (
      <svg {...common}>
        <rect width="30" height="20" fill="#fff" />
        <rect y="10" width="30" height="10" fill="#DC143C" />
      </svg>
    );
  }

  if (locale === "tr") {
    // Turquie : fond rouge, croissant + étoile blancs.
    return (
      <svg {...common}>
        <rect width="30" height="20" fill="#E30A17" />
        <circle cx="11" cy="10" r="5" fill="#fff" />
        <circle cx="12.5" cy="10" r="4" fill="#E30A17" />
        <path
          d="M17.5,7.7 L18.041,9.256 L19.687,9.289 L18.375,10.284 L18.852,11.861 L17.5,10.92 L16.148,11.861 L16.625,10.284 L15.313,9.289 L16.959,9.256 Z"
          fill="#fff"
        />
      </svg>
    );
  }

  if (locale === "sv") {
    // Suède : fond bleu, croix scandinave jaune.
    return (
      <svg {...common}>
        <rect width="30" height="20" fill="#006AA7" />
        <rect x="8" width="4" height="20" fill="#FECC00" />
        <rect y="8" width="30" height="4" fill="#FECC00" />
      </svg>
    );
  }

  if (locale === "da") {
    // Danemark : fond rouge, croix scandinave blanche.
    return (
      <svg {...common}>
        <rect width="30" height="20" fill="#C8102E" />
        <rect x="8" width="4" height="20" fill="#fff" />
        <rect y="8" width="30" height="4" fill="#fff" />
      </svg>
    );
  }

  if (locale === "fi") {
    // Finlande : fond blanc, croix scandinave bleue.
    return (
      <svg {...common}>
        <rect width="30" height="20" fill="#fff" />
        <rect x="8" width="4" height="20" fill="#003580" />
        <rect y="8" width="30" height="4" fill="#003580" />
      </svg>
    );
  }

  if (locale === "cs") {
    // Tchéquie : blanc / rouge + triangle bleu à la hampe.
    return (
      <svg {...common}>
        <rect width="30" height="20" fill="#fff" />
        <rect y="10" width="30" height="10" fill="#D7141A" />
        <path d="M0,0 L15,10 L0,20 Z" fill="#11457E" />
      </svg>
    );
  }

  if (locale === "zh") {
    // Chine : fond rouge, grande étoile + 4 petites, jaunes.
    return (
      <svg {...common}>
        <rect width="30" height="20" fill="#DE2910" />
        <path
          d="M6,2.3 L6.752,4.465 L9.044,4.511 L7.217,5.896 L7.881,8.089 L6,6.78 L4.119,8.089 L4.783,5.896 L2.956,4.511 L5.248,4.465 Z"
          fill="#FFDE00"
        />
        <circle cx="11" cy="2.2" r="0.8" fill="#FFDE00" />
        <circle cx="13" cy="4.8" r="0.8" fill="#FFDE00" />
        <circle cx="13" cy="8" r="0.8" fill="#FFDE00" />
        <circle cx="11" cy="10.5" r="0.8" fill="#FFDE00" />
      </svg>
    );
  }

  if (locale === "ja") {
    // Japon : fond blanc, disque rouge centré.
    return (
      <svg {...common}>
        <rect width="30" height="20" fill="#fff" />
        <circle cx="15" cy="10" r="6" fill="#BC002D" />
      </svg>
    );
  }

  // en → Union Jack (version compacte sans contre-échange, lisible en petit).
  return (
    <svg {...common}>
      <rect width="30" height="20" fill="#012169" />
      <path d="M0,0 L30,20 M30,0 L0,20" stroke="#fff" strokeWidth="4" />
      <path d="M0,0 L30,20 M30,0 L0,20" stroke="#C8102E" strokeWidth="1.6" />
      <path d="M15,0 V20 M0,10 H30" stroke="#fff" strokeWidth="6" />
      <path d="M15,0 V20 M0,10 H30" stroke="#C8102E" strokeWidth="3.4" />
    </svg>
  );
}
