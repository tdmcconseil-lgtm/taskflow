import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { buttonClass } from "@/components/Button";
import { getDictionary } from "@/lib/i18n/server";
import { isBrowserViewable } from "@/lib/documents";

// Page PUBLIQUE d'un document partagé par lien (/d/<token>).
// Hors du mur d'auth (le proxy ne matche pas /d/…). Accessible SANS compte.
//
// Sécurité :
//  - lookup par shareToken (~256 bits, indevinable) ;
//  - 404 GÉNÉRIQUE (notFound) si introuvable / partage coupé / pas un fichier :
//    aucune information n'est divulguée sur l'existence du document ;
//  - noindex : balise meta robots (generateMetadata) + en-tête X-Robots-Tag
//    (next.config.ts) + Disallow /d/ (robots.ts) ;
//  - force-dynamic : jamais mis en cache, pour que la révocation soit immédiate.
export const dynamic = "force-dynamic";

async function loadSharedDoc(token: string) {
  const doc = await prisma.document.findUnique({
    where: { shareToken: token },
    select: { name: true, mime: true, kind: true, shareEnabled: true },
  });
  if (!doc || !doc.shareEnabled || doc.kind !== "FILE") return null;
  return doc;
}

export async function generateMetadata(): Promise<Metadata> {
  const t = await getDictionary();
  // Jamais indexé (document privé partagé par lien).
  return { title: t.share.publicTitle, robots: { index: false, follow: false } };
}

export default async function SharedDocumentPage({ params }: PageProps<"/d/[token]">) {
  const { token } = await params;
  const t = await getDictionary();

  const doc = await loadSharedDoc(token);
  if (!doc) notFound();

  const canView = isBrowserViewable(doc.mime);
  const base = `/api/share/${encodeURIComponent(token)}`;

  return (
    <main className="flex flex-1 items-center justify-center p-4">
      <div className="w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-8 text-center shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <div className="text-4xl" aria-hidden>
          📄
        </div>
        <p className="mt-3 text-xs uppercase tracking-wide text-zinc-400 dark:text-zinc-500">
          {t.share.publicSubtitle}
        </p>
        <h1 className="mt-1 break-words text-xl font-semibold tracking-tight">{doc.name}</h1>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
          {canView && (
            <a
              href={base}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClass("secondary")}
            >
              {t.share.publicView}
            </a>
          )}
          <a href={`${base}?dl=1`} className={buttonClass("primary")}>
            {t.share.publicDownload}
          </a>
        </div>

        <p className="mt-6 text-xs text-zinc-400 dark:text-zinc-500">{t.share.publicFootnote}</p>
      </div>
    </main>
  );
}
