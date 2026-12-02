// Utilitaire CSV minimal pour les exports (aucune lib externe).
//
// Choix imposés par l'ouverture dans Excel en locale FR :
//  - séparateur « ; » (le séparateur de liste par défaut d'Excel FR),
//  - préfixe BOM UTF-8 (sinon Excel casse les accents),
//  - fins de ligne CRLF + échappement RFC 4180.

// Séparateur de colonnes (point-virgule pour Excel FR).
const SEPARATOR = ";";

// BOM UTF-8 : signale l'encodage à Excel pour que les accents s'affichent.
const BOM = "﻿";

// Échappe un champ selon RFC 4180 : s'il contient le séparateur, un guillemet
// ou un saut de ligne, il est entouré de guillemets et ses guillemets internes
// sont doublés. Sinon il est laissé tel quel.
export function escapeCsvField(value: string): string {
  if (/[";\r\n]/.test(value)) {
    return `"${value.replace(/"/g, '""')}"`;
  }
  return value;
}

// Assemble des lignes (chacune = tableau de champs) en un texte CSV complet :
// BOM UTF-8 en tête, champs séparés par « ; », lignes séparées par CRLF.
export function buildCsv(rows: string[][]): string {
  const body = rows
    .map((row) => row.map(escapeCsvField).join(SEPARATOR))
    .join("\r\n");
  return BOM + body;
}

// Normalise un titre en slug ASCII sûr pour un nom de fichier (accents retirés,
// tout caractère non alphanumérique réduit à « - »). Repli « export » si vide.
export function slugify(input: string): string {
  const slug = input
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
  return slug || "export";
}

// Construit une réponse HTTP de téléchargement CSV. `baseName` est un slug ASCII
// (cf. slugify) ; le nom de fichier final est « <baseName>-AAAA-MM-JJ.csv ».
export function csvDownloadResponse(csv: string, baseName: string): Response {
  const date = new Date().toISOString().slice(0, 10);
  const filename = `${baseName}-${date}.csv`;
  return new Response(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="${filename}"`,
      "Cache-Control": "no-store",
    },
  });
}
