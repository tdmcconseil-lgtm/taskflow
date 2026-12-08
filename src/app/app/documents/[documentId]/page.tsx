import Link from "next/link";
import { buttonClass } from "@/components/Button";
import { notFound } from "next/navigation";
import { requireUser, getMembership } from "@/lib/auth/dal";
import { prisma } from "@/lib/prisma";
import { UserAvatar } from "@/components/UserAvatar";
import { RenameDocumentForm } from "@/components/RenameDocumentForm";
import { DeleteDocumentButton } from "@/components/DeleteDocumentButton";
import { toAssigneeInfo, ASSIGNEE_SELECT } from "@/lib/task-tree";
import { formatDateTime } from "@/lib/labels";
import { getDictionary, getLocale } from "@/lib/i18n/server";
import type { Dictionary } from "@/lib/i18n/dictionaries/fr";
import { isBrowserViewable } from "@/lib/documents";
import { APP_URL } from "@/lib/seo/urls";
import { ShareDocumentPanel } from "@/components/ShareDocumentPanel";

function formatBytes(n: number, t: Dictionary): string {
  if (n < 1024) return `${n} ${t.documentPage.unitBytes}`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(0)} ${t.documentPage.unitKb}`;
  return `${(n / (1024 * 1024)).toFixed(1)} ${t.documentPage.unitMb}`;
}

export default async function DocumentPage({
  params,
}: PageProps<"/app/documents/[documentId]">) {
  const user = await requireUser();
  const t = await getDictionary();
  const locale = await getLocale();
  const { documentId } = await params;

  const doc = await prisma.document.findUnique({
    where: { id: documentId },
    select: {
      id: true,
      name: true,
      kind: true,
      fileName: true,
      mime: true,
      size: true,
      url: true,
      createdAt: true,
      workspaceId: true,
      shareEnabled: true,
      shareToken: true,
      uploadedBy: { select: ASSIGNEE_SELECT },
      projectTask: { select: { id: true, title: true } },
      links: {
        orderBy: { createdAt: "asc" },
        select: { task: { select: { id: true, title: true } } },
      },
    },
  });
  if (!doc) notFound();
  if (!(await getMembership(user.id, doc.workspaceId))) notFound();

  const uploader = toAssigneeInfo(doc.uploadedBy);
  const isLink = doc.kind === "LINK";

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <nav className="flex flex-wrap items-center gap-1 text-sm text-zinc-500 dark:text-zinc-400">
        <Link href={`/app/tasks/${doc.projectTask.id}`} className="hover:underline">
          {doc.projectTask.title}
        </Link>
        <span className="text-zinc-300 dark:text-zinc-600">›</span>
        <span className="text-zinc-700 dark:text-zinc-300">{doc.name}</span>
      </nav>

      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <h1 className="flex items-center gap-2 text-2xl font-semibold tracking-tight">
            <span aria-hidden>{isLink ? "🔗" : "📄"}</span>
            {doc.name}
          </h1>
          {isLink ? (
            <a
              href={doc.url ?? "#"}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 block truncate text-sm text-indigo-600 hover:underline dark:text-indigo-400"
            >
              {doc.url}
            </a>
          ) : (
            <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">{doc.fileName}</p>
          )}
        </div>
        <div className="flex items-center gap-2">
          {isLink ? (
            <a
              href={doc.url ?? "#"}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClass("primary")}
            >
              {t.documentPage.openLink}
            </a>
          ) : (
            <>
              {isBrowserViewable(doc.mime) && (
                <a
                  href={`/api/documents/${doc.id}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonClass("secondary")}
                >
                  {t.documentPage.openInNewTab}
                </a>
              )}
              <a href={`/api/documents/${doc.id}?dl=1`} className={buttonClass("primary")}>
                {t.documentPage.download}
              </a>
            </>
          )}
          <DeleteDocumentButton documentId={doc.id} />
        </div>
      </div>

      <dl className="grid grid-cols-1 gap-4 rounded-xl border border-zinc-200 bg-white p-5 sm:grid-cols-3 dark:border-zinc-800 dark:bg-zinc-900">
        <div>
          <dt className="text-xs uppercase tracking-wide text-zinc-400 dark:text-zinc-500">{t.documentPage.uploadedBy}</dt>
          <dd className="mt-1 text-sm">
            {uploader ? (
              <span className="inline-flex items-center gap-2">
                <UserAvatar user={uploader} className="h-6 w-6" />
                {doc.uploadedBy.name}
              </span>
            ) : (
              "—"
            )}
          </dd>
        </div>
        <div>
          <dt className="text-xs uppercase tracking-wide text-zinc-400 dark:text-zinc-500">{t.documentPage.uploadedOn}</dt>
          <dd className="mt-1 text-sm">{formatDateTime(doc.createdAt, locale)}</dd>
        </div>
        <div>
          {isLink ? (
            <>
              <dt className="text-xs uppercase tracking-wide text-zinc-400 dark:text-zinc-500">{t.documentPage.linkLabel}</dt>
              <dd className="mt-1 truncate text-sm">
                <a href={doc.url ?? "#"} target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline dark:text-indigo-400">
                  {doc.url}
                </a>
              </dd>
            </>
          ) : (
            <>
              <dt className="text-xs uppercase tracking-wide text-zinc-400 dark:text-zinc-500">{t.documentPage.size}</dt>
              <dd className="mt-1 text-sm">{formatBytes(doc.size ?? 0, t)}</dd>
            </>
          )}
        </div>
      </dl>

      <div>
        <h2 className="mb-1 text-sm font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
          {t.documentPage.simpleName}
        </h2>
        <RenameDocumentForm documentId={doc.id} name={doc.name} />
      </div>

      {!isLink && (
        <section className="space-y-3 border-t border-zinc-200 pt-6 dark:border-zinc-800">
          <div>
            <h2 className="text-lg font-semibold">{t.share.sectionTitle}</h2>
            <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">{t.share.sectionDesc}</p>
          </div>
          <ShareDocumentPanel
            documentId={doc.id}
            shareEnabled={doc.shareEnabled}
            shareToken={doc.shareToken}
            shareUrl={doc.shareEnabled && doc.shareToken ? `${APP_URL}/d/${doc.shareToken}` : null}
          />
        </section>
      )}

      <section className="space-y-3 border-t border-zinc-200 pt-6 dark:border-zinc-800">
        <h2 className="text-lg font-semibold">
          {t.documentPage.linkedTasks}{" "}
          <span className="text-sm font-normal text-zinc-400 dark:text-zinc-500">({doc.links.length})</span>
        </h2>
        {doc.links.length === 0 ? (
          <p className="text-sm italic text-zinc-400 dark:text-zinc-500">{t.documentPage.noLinks}</p>
        ) : (
          <ul className="divide-y divide-zinc-200 overflow-hidden rounded-xl border border-zinc-200 dark:divide-zinc-800 dark:border-zinc-800">
            {doc.links.map((l) => (
              <li key={l.task.id} className="bg-white p-3 dark:bg-zinc-900">
                <Link
                  href={`/app/tasks/${l.task.id}`}
                  className="text-sm font-medium hover:underline"
                >
                  {l.task.title}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
