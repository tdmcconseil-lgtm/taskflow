# Ajouter des langues à l'interface (i18n)

État actuel : **5 langues** (`fr`, `en`, `es`, `de`, `it`). Moteur générique,
sélection par **cookie `tf_lang`** puis par compte — **pas de routage par URL**.

Deux principes de conception, à respecter :

- **Qualité PRO** : le contenu des dictionnaires vient d'un traducteur
  professionnel. On ne génère jamais de traduction automatique.
- **Rigueur, zéro fallback** : `fr.ts` définit le type `Dictionary`
  (`export type Dictionary = typeof fr`). Tous les autres dictionnaires sont
  typés `Dictionary`, donc **toute clé manquante casse le build** — il n'y a
  **aucun repli** clé-manquante → anglais. Une langue n'est ajoutée que lorsque
  son dictionnaire est **complet**.

> Conséquence : le typage rend l'ajout **tout-ou-rien**. On ne peut pas
> « préparer à moitié » une langue dans le code (ce serait une erreur de
> compilation). C'est voulu.

---

## 1. Workflow de traduction (kit → dictionnaire)

Les dictionnaires des 10 langues préparées
(`pt, nl, pl, tr, sv, da, fi, cs, zh, ja`) **n'existent pas encore** : ils
attendent la traduction PRO.

1. **Exporter le kit** (déjà fait, committé dans `i18n-translation-kit/`) :

   ```powershell
   npx tsx scripts/i18n-export.ts
   ```

   Génère un **gabarit CSV par langue** (`i18n-translation-kit/<code>.csv`) +
   un `README.md` destiné au traducteur. Colonnes : `key`, `source_fr`,
   `reference_en`, `translation_<code>` (à remplir), `do_not_translate`,
   `placeholders`. Les identifiants/codes structurels (ex. `rows[].key`, codes
   `adv`) sont pré-remplis et marqués `do_not_translate` (détection : valeur FR
   identique à l'EN).

2. **Envoyer** les 10 CSV au traducteur (consignes dans
   `i18n-translation-kit/README.md` : ne remplir que `translation_<code>`,
   conserver les balises `{...}`, UTF-8).

3. **Réimporter** chaque CSV complété :

   ```powershell
   npx tsx scripts/i18n-import.ts i18n-translation-kit/pt.csv
   ```

   Produit `src/lib/i18n/dictionaries/pt.ts` typé `Dictionary`. **Garde-fou** :
   l'import **échoue** (et n'écrit rien) si une clé est vide, inconnue, ou si
   une balise `{...}` de la source manque dans la traduction. Conforme au
   principe « zéro fallback ».

4. **Vérifier le type** après import :

   ```powershell
   npx tsc --noEmit
   ```

---

## 2. Activer une langue (checklist)

Une fois `dictionaries/<code>.ts` déposé, il faut l'ajouter partout où le type
`Record<Locale, …>` l'exige. **Tant que tout n'est pas fait, le build échoue**
(c'est le filet de sécurité). Exemple pour les 10 langues :

### a. `src/lib/i18n/config.ts` — 3 endroits

```ts
export const locales = [
  "fr", "en", "es", "de", "it",
  "pt", "nl", "pl", "tr", "sv", "da", "fi", "cs", "zh", "ja",
] as const;

export const localeNames: Record<Locale, string> = {
  fr: "Français", en: "English", es: "Español", de: "Deutsch", it: "Italiano",
  pt: "Português", nl: "Nederlands", pl: "Polski", tr: "Türkçe",
  sv: "Svenska", da: "Dansk", fi: "Suomi", cs: "Čeština",
  zh: "中文", ja: "日本語",
};

export const localeFlags: Record<Locale, string> = {
  fr: "🇫🇷", en: "🇬🇧", es: "🇪🇸", de: "🇩🇪", it: "🇮🇹",
  pt: "🇵🇹", nl: "🇳🇱", pl: "🇵🇱", tr: "🇹🇷", sv: "🇸🇪",
  da: "🇩🇰", fi: "🇫🇮", cs: "🇨🇿", zh: "🇨🇳", ja: "🇯🇵",
};
```

### b. `src/lib/i18n/server.ts` — le record `dictionaries`

```ts
const dictionaries: Record<Locale, () => Promise<Dictionary>> = {
  fr: () => import("./dictionaries/fr").then((m) => m.default),
  // … en, es, de, it …
  pt: () => import("./dictionaries/pt").then((m) => m.default),
  nl: () => import("./dictionaries/nl").then((m) => m.default),
  // … pl, tr, sv, da, fi, cs, zh, ja (même modèle) …
};
```

### c. `src/lib/labels.ts` et `src/lib/mail.ts` — `INTL_LOCALE`

Locale Intl pour le formatage des dates. Les **deux** fichiers ont la même map
`Record<Locale, string>` :

```ts
const INTL_LOCALE: Record<Locale, string> = {
  fr: "fr-FR", en: "en-US", es: "es-ES", de: "de-DE", it: "it-IT",
  pt: "pt-PT", nl: "nl-NL", pl: "pl-PL", tr: "tr-TR", sv: "sv-SE",
  da: "da-DK", fi: "fi-FI", cs: "cs-CZ", zh: "zh-CN", ja: "ja-JP",
};
```

### d. `src/lib/seo/urls.ts` — `ogLocale`

```ts
const map: Record<Locale, string> = {
  fr: "fr_FR", en: "en_US", es: "es_ES", de: "de_DE", it: "it_IT",
  pt: "pt_PT", nl: "nl_NL", pl: "pl_PL", tr: "tr_TR", sv: "sv_SE",
  da: "da_DK", fi: "fi_FI", cs: "cs_CZ", zh: "zh_CN", ja: "ja_JP",
};
```

### e. `src/components/Flag.tsx` — drapeau SVG par langue

`Flag.tsx` dessine un **drapeau SVG** par locale (les emojis ne s'affichent pas
sous Windows) avec un `if (locale === "…")` par pays et un **repli = Union Jack
(en)**. ⚠️ **Sans ajout, les 10 nouvelles langues afficheraient le drapeau
britannique.** Ajouter un bloc SVG par nouvelle locale (ratio 3:2,
`viewBox="0 0 30 20"`, comme les existants). Attention aux cas non triviaux :
croix nordiques (sv/da/fi), croissant + étoile (tr), triangle (cz), 5 étoiles
(zh), disque rouge (ja). Vérifier le rendu dans le sélecteur.

> `localeFlags` (emoji, point b) et `Flag.tsx` (SVG) sont **deux** sources
> distinctes. Le sélecteur de langue utilise `Flag.tsx`. Mettre à jour les deux.

### f. (Optionnel) `src/app/global-error.tsx` — page d'erreur autonome

Cette page a sa **propre** petite table `MESSAGES` et lit le cookie via une
regex `(fr|en|es|de|it)`. Non bloquant pour le build : une langue absente y
retombe simplement sur `fr`. Pour couvrir les nouvelles langues sur l'écran
d'erreur, étendre la regex et `MESSAGES`.

### Ce qui n'a PAS besoin de changer

- **`LocaleSwitcher.tsx` / `MenuLocaleSwitcher.tsx`** : génériques, ils itèrent
  sur `locales` et lisent `localeNames` / `Flag`. Rien à modifier (hors
  Flag.tsx ci-dessus).
- **Détection `Accept-Language`** (`server.ts`) : le code tronque chaque tag à
  2 lettres (`slice(0, 2)`). Les 10 codes sont à 2 lettres → gérés
  automatiquement. `zh-CN`/`zh-TW` donnent tous deux `zh` ; `ja-JP` donne `ja`.
- **Police CJK** (zh/ja) : déjà en place, voir §3.

---

## 3. Police de secours CJK (zh/ja) — déjà en place

Geist (police de l'interface) ne couvre pas les idéogrammes. Le branchement est
**déjà fait** (aucune action à l'activation) :

- `src/app/layout.tsx` charge **Noto Sans SC** et **Noto Sans JP**
  (`next/font/google`, auto-hébergées, `preload: false`) et pose leurs
  variables CSS sur `<html>`.
- `src/app/globals.css` empile `--font-cjk` **derrière** Geist dans
  `--font-sans`, et **réordonne par langue** via `html:lang(ja)` / `html:lang(zh)`
  (forme Han locale correcte). Le latin reste rendu par Geist ; le navigateur ne
  télécharge les glyphes CJK que lorsqu'ils apparaissent (unicode-range).

Comme `<html lang>` est déjà dynamique (= la locale active), le bon ordre CJK
s'applique dès que `zh`/`ja` sont activés.

> **Note dev** : sous `next dev`, le téléchargement des fichiers CJK a un
> timeout de 3 s (voir `@next/font/.../fetch-resource.js`). Sur un réseau lent
> ou bridé, le **dev** peut afficher des erreurs « font … timed out » au premier
> compile ; `next build` (sans timeout) n'est pas concerné. Lancer un
> `npm run build` une fois amorce le cache et débloque le dev.

---

## 4. Vérification finale

```powershell
npx tsc --noEmit    # types : tous les dictionnaires complets ?
npm run build       # doit sortir en code 0
```

Si le build passe, toutes les clés sont présentes dans toutes les langues
activées (garanti par le type), et les nouvelles langues apparaissent dans le
sélecteur.
