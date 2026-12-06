// Configuration des langues de l'interface.
export const locales = [
  "fr", "en", "es", "de", "it",
  "pt", "nl", "pl", "tr", "sv", "da", "fi", "cs", "zh", "ja",
] as const;
export type Locale = (typeof locales)[number];

// Langue par défaut quand rien n'est détecté.
export const defaultLocale: Locale = "fr";

// Cookie qui mémorise la langue choisie par l'utilisateur.
export const LOCALE_COOKIE = "tf_lang";

// Noms affichés dans le sélecteur de langue.
export const localeNames: Record<Locale, string> = {
  fr: "Français",
  en: "English",
  es: "Español",
  de: "Deutsch",
  it: "Italiano",
  pt: "Português",
  nl: "Nederlands",
  pl: "Polski",
  tr: "Türkçe",
  sv: "Svenska",
  da: "Dansk",
  fi: "Suomi",
  cs: "Čeština",
  zh: "中文",
  ja: "日本語",
};

// Drapeaux associés à chaque langue (repère visuel).
export const localeFlags: Record<Locale, string> = {
  fr: "🇫🇷",
  en: "🇬🇧",
  es: "🇪🇸",
  de: "🇩🇪",
  it: "🇮🇹",
  pt: "🇵🇹",
  nl: "🇳🇱",
  pl: "🇵🇱",
  tr: "🇹🇷",
  sv: "🇸🇪",
  da: "🇩🇰",
  fi: "🇫🇮",
  cs: "🇨🇿",
  zh: "🇨🇳",
  ja: "🇯🇵",
};
