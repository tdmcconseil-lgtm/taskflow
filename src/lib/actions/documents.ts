"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireUser, getMembership } from "@/lib/auth/dal";
import { canAccessTask } from "@/lib/access";
import { generateShareToken } from "@/lib/auth/tokens";
import { getDictionary } from "@/lib/i18n/server";
import { effectiveStorageMb } from "@/lib/plans";
import { logActivity } from "@/lib/activity";

const MAX_SIZE = 10 * 1024 * 1024; // 10 Mo

export type DocFormState = { error?: string } | undefined;

// Remonte jusqu'à la tâche racine (le « projet ») d'une tâche donnée.
export async function rootTaskId(taskId: string): Promise<string> {
  let currentId = taskId;
  for (let i = 0; i < 50; i++) {
    const t = await prisma.task.findUnique({
      where: { id: currentId },
      select: { parentId: true },
    });
    if (!t || !t.parentId) return currentId;
    currentId = t.parentId;
  }
  return currentId;
}

// Nom simplifié par défaut = nom de fichier sans extension.
function defaultName(fileName: string): string {
  const base = fileName.replace(/\.[^.]+$/, "").trim();
  return base || fileName;
}

async function loadTask(userId: string, taskId: string) {
  const task = await prisma.task.findUnique({
    where: { id: taskId },
    select: { id: true, workspaceId: true },
  });
  if (!task) return null;
  if (!(await getMembership(userId, task.workspaceId))) return null;
  return task;
}

// Téléverse un document : il est ajouté au pool du projet et lié à la tâche.
export async function uploadDocument(
  _prev: DocFormState,
  formData: FormData,
): Promise<DocFormState> {
  const user = await requireUser();
  const t = await getDictionary();
  const taskId = String(formData.get("taskId") ?? "");
  const task = await loadTask(user.id, taskId);
  if (!task) return { error: t.errors.taskNotFoundOrDenied };

  const file = formData.get("file");
  if (!(file instanceof File) || file.size === 0) {
    return { error: t.errors.chooseFile };
  }
  if (file.size > MAX_SIZE) {
    return { error: t.errors.fileTooLarge };
  }

  // Garde-fou de stockage : l'usage actuel + ce fichier doivent tenir dans le
  // quota de la formule (par utilisateur sur les offres payantes, forfait sinon).
  const [ws, activeMembers, usedAgg] = await Promise.all([
    prisma.workspace.findUnique({ where: { id: task.workspaceId }, select: { plan: true } }),
    prisma.membership.count({ where: { workspaceId: task.workspaceId, deactivatedAt: null } }),
    prisma.document.aggregate({ where: { workspaceId: task.workspaceId }, _sum: { size: true } }),
  ]);
  if (ws) {
    const quotaBytes = effectiveStorageMb(ws.plan, activeMembers) * 1024 * 1024;
    const used = usedAgg._sum.size ?? 0;
    if (Number.isFinite(quotaBytes) && used + file.size > quotaBytes) {
      return { error: t.errors.storageQuotaExceeded };
    }
  }

  const providedName = String(formData.get("name") ?? "").trim();
  const bytes = Buffer.from(await file.arrayBuffer());
  const projectTaskId = await rootTaskId(task.id);

  const doc = await prisma.document.create({
    data: {
      kind: "FILE",
      name: providedName || defaultName(file.name),
      fileName: file.name,
      mime: file.type || "application/octet-stream",
      size: file.size,
      data: bytes,
      workspaceId: task.workspaceId,
      projectTaskId,
      uploadedById: user.id,
    },
  });
  await prisma.documentLink.create({ data: { documentId: doc.id, taskId: task.id } });

  // Journal : document ajouté (événement de la tâche, ciblé sur le document).
  await logActivity({
    taskId: task.id,
    actorId: user.id,
    type: "DOCUMENT_ADDED",
    targetName: doc.name,
    targetId: doc.id,
  });

  revalidatePath(`/app/tasks/${task.id}`);
  revalidatePath(`/app/tasks/${projectTaskId}`);
  redirect(`/app/tasks/${task.id}`);
}

// Ajoute un « document lien » : une URL externe (pas de fichier stocké, donc pas
// de consommation de quota de stockage). Il rejoint le pool du projet et se lie
// à la tâche, exactement comme un document fichier.
export async function createLinkDocument(
  _prev: DocFormState,
  formData: FormData,
): Promise<DocFormState> {
  const user = await requireUser();
  const t = await getDictionary();
  const taskId = String(formData.get("taskId") ?? "");
  const task = await loadTask(user.id, taskId);
  if (!task) return { error: t.errors.taskNotFoundOrDenied };

  const rawUrl = String(formData.get("url") ?? "").trim();
  if (!rawUrl) return { error: t.errors.urlRequired };
  if (rawUrl.length > 2048) return { error: t.errors.urlTooLong };

  // Protocole http(s) uniquement (on rejette javascript:, data:, etc.).
  let parsed: URL;
  try {
    parsed = new URL(rawUrl);
  } catch {
    return { error: t.errors.urlInvalid };
  }
  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
    return { error: t.errors.urlInvalid };
  }

  const providedName = String(formData.get("name") ?? "").trim();
  const projectTaskId = await rootTaskId(task.id);

  const doc = await prisma.document.create({
    data: {
      kind: "LINK",
      name: providedName || parsed.host,
      url: rawUrl,
      workspaceId: task.workspaceId,
      projectTaskId,
      uploadedById: user.id,
    },
  });
  await prisma.documentLink.create({ data: { documentId: doc.id, taskId: task.id } });

  // Journal : lien ajouté (événement de la tâche, ciblé sur le document).
  await logActivity({
    taskId: task.id,
    actorId: user.id,
    type: "DOCUMENT_ADDED",
    targetName: doc.name,
    targetId: doc.id,
  });

  revalidatePath(`/app/tasks/${task.id}`);
  revalidatePath(`/app/tasks/${projectTaskId}`);
  redirect(`/app/tasks/${task.id}`);
}

// Joint un document existant du projet à la tâche.
export async function attachDocument(formData: FormData): Promise<void> {
  const user = await requireUser();
  const taskId = String(formData.get("taskId") ?? "");
  const documentId = String(formData.get("documentId") ?? "");
  const task = await loadTask(user.id, taskId);
  if (!task) return;

  const doc = await prisma.document.findUnique({
    where: { id: documentId },
    select: { id: true, projectTaskId: true },
  });
  if (!doc) return;
  // Le document doit appartenir au même projet que la tâche.
  const projectTaskId = await rootTaskId(task.id);
  if (doc.projectTaskId !== projectTaskId) return;

  await prisma.documentLink.upsert({
    where: { documentId_taskId: { documentId: doc.id, taskId: task.id } },
    update: {},
    create: { documentId: doc.id, taskId: task.id },
  });

  revalidatePath(`/app/tasks/${task.id}`);
  redirect(`/app/tasks/${task.id}`);
}

// Retire le lien entre un document et une tâche (ne supprime pas le document).
export async function detachDocument(formData: FormData): Promise<void> {
  const user = await requireUser();
  const taskId = String(formData.get("taskId") ?? "");
  const documentId = String(formData.get("documentId") ?? "");
  const task = await loadTask(user.id, taskId);
  if (!task) return;

  await prisma.documentLink.deleteMany({ where: { documentId, taskId: task.id } });
  revalidatePath(`/app/tasks/${task.id}`);
}

// Renomme le document (nom simplifié affiché).
export async function renameDocument(
  _prev: DocFormState,
  formData: FormData,
): Promise<DocFormState> {
  const user = await requireUser();
  const t = await getDictionary();
  const documentId = String(formData.get("documentId") ?? "");
  const name = String(formData.get("name") ?? "").trim();
  if (!name) return { error: t.errors.nameRequired };

  const doc = await prisma.document.findUnique({
    where: { id: documentId },
    select: { workspaceId: true },
  });
  if (!doc) return { error: t.errors.documentNotFound };
  if (!(await getMembership(user.id, doc.workspaceId))) return { error: t.errors.accessDenied };

  await prisma.document.update({ where: { id: documentId }, data: { name } });
  revalidatePath(`/app/documents/${documentId}`);
  return { error: undefined };
}

// --- Partage externe par lien public ------------------------------------
// Charge un document FILE et vérifie que l'utilisateur a RÉELLEMENT accès à son
// projet (membership actif + accès projet, via canAccessTask sur la tâche
// racine). Renvoie null si introuvable, si ce n'est pas un fichier, ou si
// l'accès est refusé — aucune action de partage n'est alors possible.
async function loadShareableDoc(userId: string, documentId: string) {
  const doc = await prisma.document.findUnique({
    where: { id: documentId },
    select: { id: true, kind: true, projectTaskId: true },
  });
  if (!doc || doc.kind !== "FILE") return null;
  if (!(await canAccessTask(userId, doc.projectTaskId))) return null;
  return doc;
}

export type ShareState = { error?: string } | undefined;

// Active ou coupe le partage externe d'un document.
//  - Activer : génère un shareToken (si absent), shareEnabled=true, sharedAt=now,
//    sharedById=utilisateur. Le lien /d/<token> devient accessible sans compte.
//  - Couper : shareEnabled=false ET shareToken=null → révocation IMMÉDIATE (le
//    lien tombe aussitôt en 404). On garde sharedAt/sharedById à null.
export async function setDocumentShare(
  _prev: ShareState,
  formData: FormData,
): Promise<ShareState> {
  const user = await requireUser();
  const t = await getDictionary();
  const documentId = String(formData.get("documentId") ?? "");
  const enabled = String(formData.get("enabled") ?? "") === "1";

  const doc = await loadShareableDoc(user.id, documentId);
  if (!doc) return { error: t.errors.accessDenied };

  if (enabled) {
    await prisma.document.update({
      where: { id: doc.id },
      data: {
        shareEnabled: true,
        shareToken: generateShareToken(),
        sharedAt: new Date(),
        sharedById: user.id,
      },
    });
  } else {
    await prisma.document.update({
      where: { id: doc.id },
      data: { shareEnabled: false, shareToken: null, sharedAt: null, sharedById: null },
    });
  }

  revalidatePath(`/app/documents/${doc.id}`);
  return { error: undefined };
}

// Régénère le jeton de partage : remplace le token (l'ancien lien cesse
// IMMÉDIATEMENT de fonctionner). Sans effet si le partage n'est pas actif.
export async function regenerateDocumentShareToken(
  _prev: ShareState,
  formData: FormData,
): Promise<ShareState> {
  const user = await requireUser();
  const t = await getDictionary();
  const documentId = String(formData.get("documentId") ?? "");

  const doc = await loadShareableDoc(user.id, documentId);
  if (!doc) return { error: t.errors.accessDenied };

  // updateMany borné à shareEnabled=true : on ne crée pas de lien sur un doc
  // dont le partage est coupé (évite une réactivation implicite par régénération).
  await prisma.document.updateMany({
    where: { id: doc.id, shareEnabled: true },
    data: { shareToken: generateShareToken(), sharedAt: new Date(), sharedById: user.id },
  });

  revalidatePath(`/app/documents/${doc.id}`);
  return { error: undefined };
}

// Supprime définitivement le document (et tous ses liens, en cascade).
export async function deleteDocument(formData: FormData): Promise<void> {
  const user = await requireUser();
  const documentId = String(formData.get("documentId") ?? "");
  const doc = await prisma.document.findUnique({
    where: { id: documentId },
    select: { workspaceId: true, projectTaskId: true },
  });
  if (!doc) return;
  if (!(await getMembership(user.id, doc.workspaceId))) return;

  await prisma.document.delete({ where: { id: documentId } });
  revalidatePath(`/app/tasks/${doc.projectTaskId}`);
  redirect(`/app/tasks/${doc.projectTaskId}`);
}
