/**
 * IMPORT D'UN CSV TRADUIT → dictionnaire TypeScript (getRIDA)
 * ------------------------------------------------------------------------
 * Reconvertit un gabarit CSV rempli par le traducteur (voir
 * scripts/i18n-export.ts) en module `src/lib/i18n/dictionaries/<code>.ts`,
 * typé `Dictionary`, prêt à être branché.
 *
 * Lancement :
 *   npx tsx scripts/i18n-import.ts i18n-translation-kit/pt.csv
 *   npx tsx scripts/i18n-import.ts i18n-translation-kit/pt.csv --code pt
 *
 * Le code langue est déduit du nom de fichier (pt.csv → pt) sauf si --code
 * est fourni.
 *
 * GARDE-FOU (décision « rigueur » : aucun fallback clé-manquante) :
 *   - ERREUR si une clé de `fr.ts` n'a pas de traduction (cellule vide) ;
 *   - ERREUR si une clé inconnue (absente de `fr.ts`) apparaît dans le CSV ;
 *   - ERREUR si une balise {xxx} de la source manque dans la traduction.
 * Rien n'est écrit tant qu'une erreur subsiste : on ne livre jamais un
 * dictionnaire incomplet (qui casserait le build, sans fallback).
 *
 * N.B. Ce script PRODUIT le fichier `.ts` ; l'ACTIVATION de la langue
 * (config.ts + server.ts) reste une étape manuelle documentée dans
 * src/lib/i18n/README-LANGUES.md.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { basename, join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

import fr from "../src/lib/i18n/dictionaries/fr";

const PLACEHOLDER_RE = /\{[a-zA-Z0-9_]+\}/g;

type Leaf = { key: string; value: string };

/** Aplatit fr pour connaître l'ensemble EXACT des clés attendues + sources. */
function flattenFr(node: unknown, path: string, out: Leaf[]): void {
  if (typeof node === "string") {
    out.push({ key: path, value: node });
  } else if (Array.isArray(node)) {
    node.forEach((item, i) =>
      flattenFr(item, path ? `${path}.${i}` : String(i), out),
    );
  } else if (node && typeof node === "object") {
    for (const [k, v] of Object.entries(node as Record<string, unknown>)) {
      flattenFr(v, path ? `${path}.${k}` : k, out);
    }
  } else {
    out.push({ key: path, value: String(node) });
  }
}

/** Parseur CSV minimal mais correct (RFC 4180 : guillemets, "" échappé,
 *  retours à la ligne dans les champs, CRLF). Retourne un tableau de lignes. */
function parseCsv(text: string): string[][] {
  if (text.charCodeAt(0) === 0xfeff) text = text.slice(1); // BOM
  const rows: string[][] = [];
  let row: string[] = [];
  let field = "";
  let inQuotes = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (inQuotes) {
      if (c === '"') {
        if (text[i + 1] === '"') {
          field += '"';
          i++;
        } else {
          inQuotes = false;
        }
      } else {
        field += c;
      }
    } else if (c === '"') {
      inQuotes = true;
    } else if (c === ",") {
      row.push(field);
      field = "";
    } else if (c === "\n") {
      row.push(field);
      field = "";
      rows.push(row);
      row = [];
    } else if (c === "\r") {
      // ignoré : le \n qui suit clôt la ligne
    } else {
      field += c;
    }
  }
  // Dernier champ/ligne si pas de newline final
  if (field !== "" || row.length > 0) {
    row.push(field);
    rows.push(row);
  }
  return rows;
}

/** Reconstruit un objet imbriqué à partir des chemins pointés. Un segment
 *  entièrement numérique crée/alimente un tableau. */
function setByPath(root: Record<string, unknown>, path: string, value: string) {
  const segs = path.split(".");
  let cur: Record<string, unknown> | unknown[] = root;
  for (let i = 0; i < segs.length; i++) {
    const seg = segs[i];
    const last = i === segs.length - 1;
    const nextIsIndex = !last && /^\d+$/.test(segs[i + 1]);
    const idx = /^\d+$/.test(seg) ? Number(seg) : seg;
    if (last) {
      (cur as Record<string | number, unknown>)[idx] = value;
    } else {
      const existing = (cur as Record<string | number, unknown>)[idx];
      if (existing === undefined) {
        (cur as Record<string | number, unknown>)[idx] = nextIsIndex ? [] : {};
      }
      cur = (cur as Record<string | number, unknown>)[idx] as
        | Record<string, unknown>
        | unknown[];
    }
  }
}

/** Sérialise une valeur en littéral TypeScript (chaînes JSON, clés quotées si
 *  nécessaire), avec indentation lisible. */
function serialize(value: unknown, indent: number): string {
  const pad = "  ".repeat(indent);
  const padIn = "  ".repeat(indent + 1);
  if (typeof value === "string") return JSON.stringify(value);
  if (Array.isArray(value)) {
    if (value.length === 0) return "[]";
    const items = value.map((v) => padIn + serialize(v, indent + 1));
    return `[\n${items.join(",\n")}\n${pad}]`;
  }
  if (value && typeof value === "object") {
    const entries = Object.entries(value as Record<string, unknown>);
    if (entries.length === 0) return "{}";
    const body = entries.map(([k, v]) => {
      const key = /^[A-Za-z_$][A-Za-z0-9_$]*$/.test(k) ? k : JSON.stringify(k);
      return `${padIn}${key}: ${serialize(v, indent + 1)}`;
    });
    return `{\n${body.join(",\n")}\n${pad}}`;
  }
  return JSON.stringify(value);
}

// --- Exécution ------------------------------------------------------------
const args = process.argv.slice(2);
const csvPath = args.find((a) => !a.startsWith("--"));
const codeFlagIdx = args.indexOf("--code");
const codeFlag = codeFlagIdx >= 0 ? args[codeFlagIdx + 1] : undefined;

if (!csvPath) {
  console.error(
    "Usage : npx tsx scripts/i18n-import.ts <fichier.csv> [--code <xx>]",
  );
  process.exit(1);
}

const code = codeFlag ?? basename(csvPath).replace(/\.csv$/i, "");
if (!/^[a-z]{2}$/.test(code)) {
  console.error(`Code langue invalide : "${code}" (attendu : 2 lettres).`);
  process.exit(1);
}

// Clés attendues (source de vérité).
const frLeaves: Leaf[] = [];
flattenFr(fr, "", frLeaves);
const frMap = new Map(frLeaves.map((l) => [l.key, l.value]));

// Lecture du CSV.
const rawRows = parseCsv(readFileSync(csvPath, "utf8"));
if (rawRows.length === 0) {
  console.error("CSV vide.");
  process.exit(1);
}
const header = rawRows[0];
const iKey = header.indexOf("key");
const iTrans = header.findIndex((h) => h.startsWith("translation"));
if (iKey < 0 || iTrans < 0) {
  console.error(
    'Colonnes introuvables : il faut "key" et "translation_<code>".',
  );
  process.exit(1);
}

const translations = new Map<string, string>();
for (let r = 1; r < rawRows.length; r++) {
  const row = rawRows[r];
  if (row.length === 1 && row[0] === "") continue; // ligne vide
  const key = row[iKey];
  if (key === undefined || key === "") continue;
  translations.set(key, (row[iTrans] ?? "").trim());
}

// --- Validations ----------------------------------------------------------
const errors: string[] = [];

for (const { key, value: source } of frLeaves) {
  const t = translations.get(key);
  if (t === undefined) {
    errors.push(`Clé absente du CSV : ${key}`);
    continue;
  }
  if (t === "") {
    errors.push(`Traduction vide : ${key}`);
    continue;
  }
  const srcPh = new Set(source.match(PLACEHOLDER_RE) ?? []);
  const tPh = new Set(t.match(PLACEHOLDER_RE) ?? []);
  for (const p of srcPh) {
    if (!tPh.has(p)) errors.push(`Balise ${p} manquante dans : ${key}`);
  }
}
for (const key of translations.keys()) {
  if (!frMap.has(key)) errors.push(`Clé inconnue (absente de fr.ts) : ${key}`);
}

if (errors.length > 0) {
  console.error(
    `✖ ${errors.length} problème(s) — aucun fichier écrit.\n`,
  );
  console.error(errors.slice(0, 50).join("\n"));
  if (errors.length > 50) console.error(`… et ${errors.length - 50} de plus.`);
  process.exit(1);
}

// --- Reconstruction + écriture --------------------------------------------
const root: Record<string, unknown> = {};
for (const { key } of frLeaves) {
  setByPath(root, key, translations.get(key)!);
}

const banner = `// Dictionnaire ${code.toUpperCase()} — généré depuis ${basename(
  csvPath,
)} par scripts/i18n-import.ts.
// Même structure que fr.ts (type Dictionary). Ne pas éditer à la main : relancer
// l'import régénère ce fichier. Pour ACTIVER la langue, voir README-LANGUES.md.
`;

const __dirname = dirname(fileURLToPath(import.meta.url));
const outPath = join(
  __dirname,
  "..",
  "src",
  "lib",
  "i18n",
  "dictionaries",
  `${code}.ts`,
);

const content =
  banner +
  `import type { Dictionary } from "./fr";\n\n` +
  `const ${code}: Dictionary = ${serialize(root, 0)};\n\n` +
  `export default ${code};\n`;

writeFileSync(outPath, content, "utf8");
console.log(
  `✔ ${frLeaves.length} chaînes importées → src/lib/i18n/dictionaries/${code}.ts`,
);
console.log(
  "  Pensez à vérifier le type (npx tsc --noEmit) puis à activer la langue",
);
console.log("  dans config.ts et server.ts (voir README-LANGUES.md).");
