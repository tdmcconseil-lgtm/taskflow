import { prisma } from "@/lib/prisma";
import { safeContentDispositionName } from "@/lib/documents";

// Endpoint PUBLIC qui sert le binaire d'un document partagé par lien.
// Pas de requireUser : accessible SANS compte via le jeton (~256 bits).
//
// Garde-fous identiques à la page /d/<token> :
//  - lookup par shareToken ;
//  - 404 GÉNÉRIQUE si introuvable / partage coupé (révocation immédiate) /
//    pas un fichier / binaire absent — aucune information divulguée ;
//  - X-Robots-Tag: noindex (anti-indexation du binaire) ;
//  - Cache-Control: no-store (la révocation doit être effective immédiatement).
export const dynamic = "force-dynamic";

const NOT_FOUND = new Response("Not found", {
  status: 404,
  headers: { "X-Robots-Tag": "noindex, nofollow" },
});

export async function GET(
  req: Request,
  { params }: { params: Promise<{ token: string }> },
) {
  const { token } = await params;

  const doc = await prisma.document.findUnique({
    where: { shareToken: token },
    select: { kind: true, data: true, mime: true, fileName: true, shareEnabled: true },
  });
  if (!doc || !doc.shareEnabled || doc.kind !== "FILE" || !doc.data) {
    return NOT_FOUND;
  }

  // ?dl=1 force le téléchargement ; sinon affichage inline si le navigateur sait.
  const download = new URL(req.url).searchParams.get("dl") === "1";
  const disposition = download ? "attachment" : "inline";
  const safeName = safeContentDispositionName(doc.fileName);

  return new Response(new Uint8Array(doc.data), {
    headers: {
      "Content-Type": doc.mime || "application/octet-stream",
      "Content-Disposition": `${disposition}; filename="${safeName}"`,
      "Cache-Control": "no-store",
      "X-Robots-Tag": "noindex, nofollow",
    },
  });
}
