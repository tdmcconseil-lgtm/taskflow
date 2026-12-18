// Couche d'URL partagée de l'application.
//
// Centralise la construction d'URL ABSOLUES (requises dans les emails, où un
// chemin relatif n'a aucun sens). La base vient de `APP_URL` ; en prod elle vaut
// `https://project.getrida.com`. Le repli `http://localhost:3001` ne sert qu'en dev et
// ne doit jamais sortir en production.
//
// Ce module est volontairement sans dépendance runtime (pas de Prisma, pas de
// `next/headers`) pour rester importable aussi bien côté serveur que depuis les
// gabarits d'email.

import type { TaskActivityType } from "@/generated/prisma/client";
import type { TaskTab } from "@/lib/view";

// Base absolue de l'app, sans slash final.
export function appUrl(): string {
  return (process.env.APP_URL ?? "http://localhost:3001").replace(/\/+$/, "");
}

// Fiche d'une tâche.
export function taskUrl(taskId: string): string {
  return `${appUrl()}/app/tasks/${taskId}`;
}

// Onglet de la fiche de tâche à ouvrir selon le type d'événement. Même mapping
// que le flux d'activité in-app (cf. `EventList`), pour que les liens des emails
// mènent exactement au même endroit que les liens de l'application.
export function tabForActivityType(type: TaskActivityType): TaskTab {
  switch (type) {
    case "COMMENT_ADDED":
    case "MENTIONED":
      return "chat";
    case "DECISION_ADDED":
      return "decisions";
    case "DOCUMENT_ADDED":
      return "docs";
    case "SUBTASK_ADDED":
    case "SUBTASK_REMOVED":
      return "sous";
    default:
      return "activite";
  }
}

// Lien profond vers l'emplacement exact d'un événement sur la fiche de tâche :
// ouvre le bon onglet et, si un élément est ciblé (commentaire, décision,
// document…), le surligne. Identique au lien du flux d'activité in-app.
export function taskTargetUrl(taskId: string, tab: TaskTab, targetId?: string | null): string {
  const base = `${taskUrl(taskId)}?tab=${tab}`;
  return targetId ? `${base}&target=${encodeURIComponent(targetId)}` : base;
}

// Fiche d'un espace de travail.
export function workspaceUrl(workspaceId: string): string {
  return `${appUrl()}/app/workspaces/${workspaceId}`;
}

// Fiche d'un document.
export function documentUrl(documentId: string): string {
  return `${appUrl()}/app/documents/${documentId}`;
}

// Préférences de notification (cible du pied « gérer mes notifications » et de
// l'en-tête List-Unsubscribe).
export function profileNotificationsUrl(): string {
  return `${appUrl()}/app/profile#notifications`;
}
