// Helpers partagés autour des documents fichier (FILE).
// Utilisés par la page détail (/app/documents/[id]), l'endpoint authentifié
// (/api/documents/[id]) ET le partage externe public (/d/[token],
// /api/share/[token]) — AUCUNE duplication de logique entre ces endroits.

// Un fichier ne peut s'ouvrir « inline » dans un nouvel onglet que si le
// navigateur sait l'afficher. On n'autorise donc l'ouverture que pour les types
// sûrs (images, PDF, texte, JSON) ; pour le reste (docx, zip, binaire inconnu…),
// l'inline téléchargerait ou afficherait du binaire → pas de bouton « Ouvrir ».
// Un mime absent/vide est considéré comme non affichable.
export function isBrowserViewable(mime: string | null | undefined): boolean {
  if (!mime) return false;
  const m = mime.toLowerCase().trim();
  return (
    m.startsWith("image/") ||
    m.startsWith("text/") ||
    m === "application/pdf" ||
    m === "application/json" ||
    m.endsWith("+json")
  );
}

// Nom de fichier assaini pour l'en-tête Content-Disposition : on retire les
// guillemets et les retours à la ligne qui permettraient d'injecter des en-têtes
// ou de casser le paramètre `filename`. Repli sur « document » si vide.
export function safeContentDispositionName(fileName: string | null | undefined): string {
  return (fileName ?? "document").replace(/["\r\n]/g, "_") || "document";
}
