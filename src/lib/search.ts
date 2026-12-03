// Utilitaires de recherche texte (côté serveur) : repli des accents insensible à
// la casse et extraction d'un extrait autour du terme trouvé, avec surlignage.

// Replie les lettres latines accentuées sur leur base (é→e, ñ→n, ü→u…) SANS
// changer la longueur de la chaîne : chaque caractère source donne exactement un
// caractère de sortie. Cette propriété 1:1 permet de retrouver, dans la chaîne
// ORIGINALE, la position d'une correspondance détectée sur la version repliée.
// On ne touche qu'aux plages latines accentuées (le reste — ASCII, emoji,
// ponctuation — est laissé tel quel) puis on met en minuscules.
export function fold(input: string): string {
  return input
    .replace(/[À-ɏḀ-ỿ]/g, (ch) =>
      ch.normalize("NFD").replace(/[̀-ͯ]/g, "")[0] ?? ch,
    )
    .toLowerCase();
}

export type Snippet = { pre: string; hit: string; post: string };

// Cherche `needle` (DÉJÀ replié via fold()) dans `text` de façon insensible à la
// casse et aux accents, et renvoie un extrait : texte avant / correspondance /
// texte après (dans la casse d'ORIGINE), tronqué autour du terme avec des « … ».
// Renvoie null si le terme n'est pas présent.
export function snippetAround(text: string, needle: string, radius = 48): Snippet | null {
  if (!needle) return null;
  const idx = fold(text).indexOf(needle);
  if (idx < 0) return null;
  const end = idx + needle.length;
  const start = Math.max(0, idx - radius);
  const stop = Math.min(text.length, end + radius);
  return {
    pre: (start > 0 ? "…" : "") + text.slice(start, idx),
    hit: text.slice(idx, end),
    post: text.slice(end, stop) + (stop < text.length ? "…" : ""),
  };
}
