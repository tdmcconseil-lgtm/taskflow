/**
 * EXPORT DU KIT DE TRADUCTION i18n (getRIDA)
 * ------------------------------------------------------------------------
 * Objectif : produire, à partir du dictionnaire source `fr.ts` (avec `en.ts`
 * en colonne de référence), un gabarit CSV par langue à confier à un
 * traducteur professionnel. Aucune traduction n'est générée ici — seulement
 * la structure à remplir (décision B : traduction PRO, pas de machine).
 *
 * Lancement :   npx tsx scripts/i18n-export.ts
 * Sortie    :   i18n-translation-kit/<code>.csv  (+ README.md)
 *
 * Chaque CSV contient une ligne par chaîne traduisible, avec :
 *   - key            : chemin pointé de la clé (ex. seo.pages.home.title)
 *   - source_fr      : texte français (source de vérité)
 *   - reference_en   : texte anglais (aide à la compréhension)
 *   - translation    : COLONNE À REMPLIR par le traducteur (vide au départ)
 *   - do_not_translate : "yes" pour les identifiants/codes structurels
 *   - placeholders   : balises {xxx} présentes dans la source, À CONSERVER
 *
 * Détection des identifiants à NE PAS traduire : une valeur identique en FR
 * et en EN est, par construction, un identifiant ou un code (ex. `rows[].key`
 * = "prix", codes `adv` = "g"/"r"/"eq"), jamais du texte réel. On la pré-remplit
 * dans `translation` et on la marque `do_not_translate = yes`.
 *
 * Le circuit complet (réimport des CSV remplis vers `dictionaries/<code>.ts`)
 * est décrit dans i18n-translation-kit/README.md et dans
 * src/lib/i18n/README-LANGUES.md. Un script d'aide existe :
 * scripts/i18n-import.ts.
 */
import { writeFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

import fr from "../src/lib/i18n/dictionaries/fr";
import en from "../src/lib/i18n/dictionaries/en";

// Les 10 langues à ajouter (code ISO 639-1 → nom natif pour le README).
// pt nl pl tr sv da fi cs = latines ; zh = chinois, ja = japonais.
const TARGET_LANGUAGES: { code: string; name: string; english: string }[] = [
  { code: "pt", name: "Português", english: "Portuguese" },
  { code: "nl", name: "Nederlands", english: "Dutch" },
  { code: "pl", name: "Polski", english: "Polish" },
  { code: "tr", name: "Türkçe", english: "Turkish" },
  { code: "sv", name: "Svenska", english: "Swedish" },
  { code: "da", name: "Dansk", english: "Danish" },
  { code: "fi", name: "Suomi", english: "Finnish" },
  { code: "cs", name: "Čeština", english: "Czech" },
  { code: "zh", name: "中文 (简体)", english: "Chinese (Simplified)" },
  { code: "ja", name: "日本語", english: "Japanese" },
];

type Row = {
  key: string;
  source_fr: string;
  reference_en: string;
  doNotTranslate: boolean;
  placeholders: string[];
};

const PLACEHOLDER_RE = /\{[a-zA-Z0-9_]+\}/g;

/** Aplatit un objet/dictionnaire en une liste de feuilles (chaînes), avec le
 *  chemin pointé comme clé. Les tableaux sont indexés (ex. rows.0.label). */
function flatten(
  node: unknown,
  path: string,
  enNode: unknown,
  out: Row[],
): void {
  if (typeof node === "string") {
    const enValue = typeof enNode === "string" ? enNode : "";
    out.push({
      key: path,
      source_fr: node,
      reference_en: enValue,
      // Identifiant/code structurel si FR === EN (jamais vrai pour du texte).
      doNotTranslate: enValue !== "" && node === enValue,
      placeholders: Array.from(new Set(node.match(PLACEHOLDER_RE) ?? [])),
    });
    return;
  }
  if (Array.isArray(node)) {
    node.forEach((item, i) => {
      const enItem = Array.isArray(enNode) ? enNode[i] : undefined;
      flatten(item, path ? `${path}.${i}` : String(i), enItem, out);
    });
    return;
  }
  if (node && typeof node === "object") {
    for (const [k, v] of Object.entries(node as Record<string, unknown>)) {
      const enChild =
        enNode && typeof enNode === "object"
          ? (enNode as Record<string, unknown>)[k]
          : undefined;
      flatten(v, path ? `${path}.${k}` : k, enChild, out);
    }
    return;
  }
  // Nombres/booléens éventuels : traités comme non traduisibles.
  out.push({
    key: path,
    source_fr: String(node),
    reference_en: enNode === undefined ? "" : String(enNode),
    doNotTranslate: true,
    placeholders: [],
  });
}

/** Échappement CSV (RFC 4180) : guillemets doublés, champ entre guillemets. */
function csvField(value: string): string {
  return `"${value.replace(/"/g, '""')}"`;
}

function toCsv(rows: Row[], langCode: string): string {
  const header = [
    "key",
    "source_fr",
    "reference_en",
    `translation_${langCode}`,
    "do_not_translate",
    "placeholders",
  ];
  const lines = [header.map(csvField).join(",")];
  for (const r of rows) {
    // Les identifiants/codes sont pré-remplis (à conserver tels quels) ;
    // le texte réel reste VIDE, à compléter par le traducteur.
    const translation = r.doNotTranslate ? r.source_fr : "";
    lines.push(
      [
        r.key,
        r.source_fr,
        r.reference_en,
        translation,
        r.doNotTranslate ? "yes" : "",
        r.placeholders.join(" "),
      ]
        .map(csvField)
        .join(","),
    );
  }
  // BOM UTF-8 pour un affichage correct des accents/CJK dans Excel.
  return "﻿" + lines.join("\r\n") + "\r\n";
}

function buildReadme(rows: Row[]): string {
  const total = rows.length;
  const toTranslate = rows.filter((r) => !r.doNotTranslate).length;
  const identifiers = total - toTranslate;
  const withPlaceholders = rows.filter((r) => r.placeholders.length > 0).length;
  const langLines = TARGET_LANGUAGES.map(
    (l) => `| \`${l.code}.csv\` | ${l.english} | ${l.name} |`,
  ).join("\n");
  return `# Kit de traduction getRIDA — interface (i18n)

Ce dossier contient **un gabarit CSV par langue** à faire traduire par un
professionnel. La source de vérité est le français (\`src/lib/i18n/dictionaries/fr.ts\`) ;
l'anglais est fourni comme **référence** pour lever les ambiguïtés.

> Généré par \`scripts/i18n-export.ts\`. **Ne pas éditer à la main** : relancer le
> script régénère ces fichiers (il préserve la structure mais **écrase** le contenu).

## Les fichiers

| Fichier | Langue (EN) | Langue (natif) |
| --- | --- | --- |
${langLines}

Chaque CSV contient **${total} lignes** :
- **${toTranslate}** chaînes à traduire (colonne \`translation_*\` **vide**) ;
- **${identifiers}** identifiants/codes techniques **déjà remplis** et à **conserver tels quels**
  (marqués \`do_not_translate = yes\`) ;
- **${withPlaceholders}** chaînes contiennent des **balises** \`{exemple}\`.

## Colonnes

| Colonne | Rôle |
| --- | --- |
| \`key\` | Identifiant technique de la chaîne. **Ne pas modifier.** |
| \`source_fr\` | Texte français source. **Ne pas modifier.** |
| \`reference_en\` | Traduction anglaise, pour comprendre le contexte. **Ne pas modifier.** |
| \`translation_<code>\` | **La colonne à remplir.** Votre traduction. |
| \`do_not_translate\` | \`yes\` = recopier la source telle quelle (déjà fait). |
| \`placeholders\` | Balises présentes dans la source, **à reproduire à l'identique.** |

## Consignes pour la traduction

1. **Remplir uniquement** la colonne \`translation_<code>\`. Ne toucher à aucune
   autre colonne.
2. **Traduire toutes** les lignes où \`do_not_translate\` est vide. Aucune case ne
   doit rester vide (le système n'autorise aucune chaîne manquante).
3. **Lignes \`do_not_translate = yes\`** : laisser la valeur déjà présente
   (identifiants, codes, noms propres comme « getRIDA »). Ne pas traduire.
4. **Balises \`{...}\`** (ex. \`{name}\`, \`{count}\`, \`{price}\`) : les **reproduire
   exactement**, sans les traduire ni les renommer. Elles seront remplacées à
   l'exécution par une valeur dynamique. Leur **ordre** peut être adapté à la
   syntaxe de la langue, mais chaque balise de la source doit être présente.
5. **Conserver le registre** : interface de logiciel professionnel, concis,
   vouvoiement d'usage local.
6. **Encodage** : les fichiers sont en **UTF-8**. Conserver cet encodage à
   l'enregistrement (ne pas réenregistrer en ISO-8859/Windows-1252).

## Après la traduction

Renvoyer les CSV complétés. Ils seront reconvertis en modules TypeScript
(\`src/lib/i18n/dictionaries/<code>.ts\`) via \`scripts/i18n-import.ts\`, qui
**vérifie que toutes les clés sont présentes** avant toute mise en service
(voir \`src/lib/i18n/README-LANGUES.md\`).
`;
}

// --- Exécution ------------------------------------------------------------
const __dirname = dirname(fileURLToPath(import.meta.url));
const repoRoot = join(__dirname, "..");
const outDir = join(repoRoot, "i18n-translation-kit");

const rows: Row[] = [];
flatten(fr, "", en, rows);

mkdirSync(outDir, { recursive: true });

for (const lang of TARGET_LANGUAGES) {
  const csv = toCsv(rows, lang.code);
  writeFileSync(join(outDir, `${lang.code}.csv`), csv, "utf8");
}
writeFileSync(join(outDir, "README.md"), buildReadme(rows), "utf8");

const toTranslate = rows.filter((r) => !r.doNotTranslate).length;
console.log(
  `✔ ${TARGET_LANGUAGES.length} gabarits générés dans i18n-translation-kit/`,
);
console.log(
  `  ${rows.length} chaînes au total — ${toTranslate} à traduire, ` +
    `${rows.length - toTranslate} identifiants/codes conservés.`,
);
