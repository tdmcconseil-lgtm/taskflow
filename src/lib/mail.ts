// Transport email.
//  - MAIL_TRANSPORT="console" : les emails sont affichés dans la console du
//    serveur (mock, aucun envoi réel) ;
//  - MAIL_TRANSPORT="smtp"    : envoi via SMTP. En dev, on pointe sur Mailpit
//    (docker-compose) qui capture tout — boîte web sur http://localhost:8026.
//
// Les mails de NOTIFICATION sont multipart : une version texte (fallback, avec
// les URL en clair) ET une version HTML où chaque objet nommé (tâche, espace,
// élément d'activité) est un lien cliquable. Tout nom interpolé est échappé en
// HTML (anti-injection). Les mails transactionnels restent en texte seul.

import nodemailer, { type Transporter } from "nodemailer";
import type { Dictionary } from "@/lib/i18n/dictionaries/fr";
import type { Locale } from "@/lib/i18n/config";
import { APP_URL } from "@/lib/seo/urls";

// Logo d'en-tête des e-mails. Les clients mail NE rendent PAS le SVG : on sert
// donc un PNG couleur (sur fond clair = en-tête de la carte blanche), en URL
// ABSOLUE construite depuis APP_URL (prod = https://project.getrida.com, dev = 3001).
const EMAIL_LOGO_URL = `${APP_URL}/getrida-logo-email.png`;

const INTL_LOCALE: Record<Locale, string> = {
  fr: "fr-FR", en: "en-US", es: "es-ES", de: "de-DE", it: "it-IT",
  pt: "pt-PT", nl: "nl-NL", pl: "pl-PL", tr: "tr-TR", sv: "sv-SE",
  da: "da-DK", fi: "fi-FI", cs: "cs-CZ", zh: "zh-CN", ja: "ja-JP",
};

type Mail = {
  to: string;
  subject: string;
  text: string;
  // Corps HTML optionnel (mail multipart). Absent = texte seul.
  html?: string;
  // En-têtes additionnels (ex. List-Unsubscribe pour les notifications).
  headers?: Record<string, string>;
};

let cachedTransport: Transporter | null = null;
function smtpTransport(): Transporter {
  if (cachedTransport) return cachedTransport;
  const host = process.env.SMTP_HOST ?? "localhost";
  const port = Number.parseInt(process.env.SMTP_PORT ?? "1026", 10);
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  cachedTransport = nodemailer.createTransport({
    host,
    port,
    // Mailpit local : pas de TLS ni d'auth. En prod, fournir SMTP_USER/PASS.
    secure: false,
    auth: user && pass ? { user, pass } : undefined,
  });
  return cachedTransport;
}

export async function sendMail(mail: Mail): Promise<void> {
  const transport = process.env.MAIL_TRANSPORT ?? "console";

  if (transport === "console") {
    console.log(
      [
        "",
        "──────────── EMAIL (mock console) ────────────",
        `À      : ${mail.to}`,
        `Sujet  : ${mail.subject}`,
        "",
        mail.text,
        "──────────────────────────────────────────────",
        "",
      ].join("\n"),
    );
    return;
  }

  if (transport === "smtp") {
    const from = process.env.MAIL_FROM ?? "getRIDA <no-reply@taskflow.local>";
    // Redirection de test (préprod) : si MAIL_REDIRECT_TO est défini, tous les
    // mails partent vers cette adresse quel que soit le destinataire réel, qui
    // est rappelé dans le sujet. Non défini en prod → aucun effet.
    const redirectTo = process.env.MAIL_REDIRECT_TO?.trim();
    const to = redirectTo || mail.to;
    const subject = redirectTo ? `[→ ${mail.to}] ${mail.subject}` : mail.subject;
    await smtpTransport().sendMail({
      from,
      to,
      subject,
      text: mail.text,
      ...(mail.html ? { html: mail.html } : {}),
      ...(mail.headers ? { headers: mail.headers } : {}),
    });
    return;
  }

  throw new Error(`Transport email non supporté : ${transport}`);
}

export function emailChangeEmail(
  params: {
    name: string;
    newEmail: string;
    confirmUrl: string;
    expiresAt: Date;
  },
  t: Dictionary,
  locale: Locale,
): { subject: string; body: string } {
  const expires = params.expiresAt.toLocaleString(INTL_LOCALE[locale]);
  return {
    subject: t.email.changeSubject,
    body: t.email.changeBody
      .replace("{name}", params.name)
      .replace("{newEmail}", params.newEmail)
      .replace("{url}", params.confirmUrl)
      .replace("{expires}", expires),
  };
}

export function passwordResetEmail(
  params: {
    name: string;
    resetUrl: string;
    expiresAt: Date;
  },
  t: Dictionary,
  locale: Locale,
): { subject: string; body: string } {
  const expires = params.expiresAt.toLocaleString(INTL_LOCALE[locale]);
  return {
    subject: t.email.resetSubject,
    body: t.email.resetBody
      .replace("{name}", params.name)
      .replace("{url}", params.resetUrl)
      .replace("{expires}", expires),
  };
}

export function invitationEmail(
  params: {
    inviterName: string;
    workspaceName: string;
    acceptUrl: string;
    expiresAt: Date;
  },
  t: Dictionary,
  locale: Locale,
): { subject: string; body: string } {
  const expires = params.expiresAt.toLocaleString(INTL_LOCALE[locale]);
  return {
    subject: t.email.inviteSubject
      .replace("{inviter}", params.inviterName)
      .replace("{workspace}", params.workspaceName),
    body: t.email.inviteBody
      .replace("{inviter}", params.inviterName)
      .replace("{workspace}", params.workspaceName)
      .replace("{url}", params.acceptUrl)
      .replace("{expires}", expires),
  };
}

// Envoyé quand on ajoute DIRECTEMENT à un espace une personne qui a déjà un
// compte getRIDA : aucune invitation à accepter, le lien pointe vers l'app.
export function workspaceAddedEmail(
  params: {
    inviterName: string;
    workspaceName: string;
    url: string;
  },
  t: Dictionary,
): { subject: string; body: string } {
  return {
    subject: t.email.addedSubject
      .replace("{inviter}", params.inviterName)
      .replace("{workspace}", params.workspaceName),
    body: t.email.addedBody
      .replace("{inviter}", params.inviterName)
      .replace("{workspace}", params.workspaceName)
      .replace("{url}", params.url),
  };
}

// Envoyé à l'INVITEUR quand la personne qu'il a invitée a bien rejoint l'espace
// (compte créé via l'invitation, ou compte existant rattaché). Rédigé dans la
// langue de l'inviteur, pas celle du nouvel arrivant.
export function invitationAcceptedEmail(
  params: {
    inviterName: string;
    memberName: string;
    memberEmail: string;
    workspaceName: string;
    url: string;
  },
  t: Dictionary,
): { subject: string; body: string } {
  return {
    subject: t.email.inviteAcceptedSubject
      .replace("{member}", params.memberName)
      .replace("{workspace}", params.workspaceName),
    body: t.email.inviteAcceptedBody
      .replace("{inviter}", params.inviterName)
      .replace("{member}", params.memberName)
      .replace("{email}", params.memberEmail)
      .replace("{workspace}", params.workspaceName)
      .replace("{url}", params.url),
  };
}

// --- Rendu HTML sobre -------------------------------------------------------
// Styles en ligne (les clients mail ignorent les <style>/classes). Palette
// neutre, lisible sur fond clair comme en mode sombre auto des clients.

const C = {
  text: "#18181b",
  muted: "#71717a",
  link: "#4f46e5",
  border: "#e4e4e7",
  bg: "#f4f4f5",
  card: "#ffffff",
};

// Échappe les 5 caractères sensibles HTML d'un texte interpolé (anti-injection).
export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// Échappe un fragment de texte littéral + convertit les retours ligne en <br>.
function escapeHtmlText(value: string): string {
  return escapeHtml(value).replace(/\n/g, "<br>");
}

function anchor(href: string, label: string): string {
  return `<a href="${escapeHtml(href)}" style="color:${C.link};text-decoration:underline;">${escapeHtml(label)}</a>`;
}

// Une valeur de jeton : texte brut, éventuellement lié par un href.
type Token = { text: string; href?: string };
type Tokens = Record<string, Token>;

// Remplace les {clés} d'un gabarit par leur valeur brute (version texte).
function renderText(template: string, tokens: Tokens): string {
  return template.replace(/\{(\w+)\}/g, (whole, key) => {
    const tok = tokens[key];
    return tok ? tok.text : whole;
  });
}

// Rend une ligne/paragraphe en HTML : littéraux échappés, jetons liés (si href)
// ou simplement échappés, jetons inconnus laissés tels quels (échappés).
function renderHtmlInline(template: string, tokens: Tokens): string {
  let out = "";
  let last = 0;
  const re = /\{(\w+)\}/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(template)) !== null) {
    out += escapeHtmlText(template.slice(last, m.index));
    const tok = tokens[m[1]];
    if (tok) out += tok.href ? anchor(tok.href, tok.text) : escapeHtml(tok.text);
    else out += escapeHtmlText(m[0]);
    last = re.lastIndex;
  }
  out += escapeHtmlText(template.slice(last));
  return out;
}

// Rend un gabarit multi-paragraphes (séparés par une ligne vide) en <p>.
function renderHtmlBody(template: string, tokens: Tokens): string {
  return template
    .split("\n\n")
    .map((para) => `<p style="margin:0 0 16px;line-height:1.6;color:${C.text};">${renderHtmlInline(para, tokens)}</p>`)
    .join("");
}

function ctaButton(href: string, label: string): string {
  return `<p style="margin:24px 0;"><a href="${escapeHtml(href)}" style="display:inline-block;background:${C.link};color:#ffffff;text-decoration:none;padding:10px 20px;border-radius:8px;font-weight:600;">${escapeHtml(label)} →</a></p>`;
}

function footerHtml(manageUrl: string, manageLabel: string): string {
  return (
    `<hr style="border:none;border-top:1px solid ${C.border};margin:24px 0 16px;">` +
    `<p style="margin:0;font-size:13px;line-height:1.5;color:${C.muted};">` +
    `${anchor(manageUrl, manageLabel)}<br>— getRIDA` +
    `</p>`
  );
}

// Enveloppe le contenu dans un document HTML email complet et sobre.
function htmlDocument(inner: string): string {
  return (
    `<!doctype html><html lang="fr"><head>` +
    `<meta charset="utf-8">` +
    `<meta name="viewport" content="width=device-width,initial-scale=1">` +
    `</head>` +
    `<body style="margin:0;padding:0;background:${C.bg};">` +
    `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${C.bg};padding:24px 0;">` +
    `<tr><td align="center">` +
    `<table role="presentation" width="560" cellpadding="0" cellspacing="0" style="max-width:560px;width:100%;background:${C.card};border:1px solid ${C.border};border-radius:12px;">` +
    `<tr><td style="padding:28px 32px;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;font-size:15px;color:${C.text};">` +
    `<img src="${EMAIL_LOGO_URL}" alt="getRIDA" width="140" style="height:auto;display:block;border:0;margin:0 0 24px;">` +
    inner +
    `</td></tr></table>` +
    `</td></tr></table>` +
    `</body></html>`
  );
}

// --- Notifications ---------------------------------------------------------
// Gabarits rendus dans la langue du DESTINATAIRE. Chaque mail porte un pied de
// page « gérer mes notifications » et un en-tête List-Unsubscribe pointant vers
// la même page (délivrabilité + désinscription en un clic côté client).

export type NotificationMail = { subject: string; text: string; html: string; headers: Record<string, string> };

export type InstantParams = {
  name: string; // destinataire
  actor: string; // auteur de l'action
  task: string; // titre de la tâche
  workspace: string;
  taskHref: string; // lien vers la tâche
  workspaceHref: string; // lien vers l'espace
  manageUrl: string; // lien vers les préférences de notification
};

function unsubscribeHeaders(manageUrl: string): Record<string, string> {
  return { "List-Unsubscribe": `<${manageUrl}>` };
}

// Construit un mail de notification instantanée à partir d'un gabarit de phrase
// (sans la ligne « Voir la tâche », ajoutée ici) et des jetons liables.
function instantMail(
  subjectKey: string,
  bodyKey: string,
  p: InstantParams,
  tokens: Tokens,
  t: Dictionary,
): NotificationMail {
  const subject = subjectKey
    .replace("{actor}", p.actor)
    .replace("{task}", p.task)
    .replace("{workspace}", p.workspace);

  const text =
    `${renderText(bodyKey, tokens)}\n\n` +
    `${t.email.notifyCtaTask} :\n${p.taskHref}\n\n` +
    `${t.email.notifyFooter.replace("{manage}", p.manageUrl)}`;

  const html = htmlDocument(
    renderHtmlBody(bodyKey, tokens) +
      ctaButton(p.taskHref, t.email.notifyCtaTask) +
      footerHtml(p.manageUrl, t.email.notifyManageLabel),
  );

  return { subject, text, html, headers: unsubscribeHeaders(p.manageUrl) };
}

function baseTokens(p: InstantParams): Tokens {
  return {
    name: { text: p.name },
    actor: { text: p.actor },
    task: { text: p.task, href: p.taskHref },
    workspace: { text: p.workspace, href: p.workspaceHref },
  };
}

export function notifyMentionEmail(p: InstantParams, t: Dictionary): NotificationMail {
  return instantMail(t.email.notifyMentionSubject, t.email.notifyMentionBody, p, baseTokens(p), t);
}

export function notifyAssignedEmail(p: InstantParams, t: Dictionary): NotificationMail {
  return instantMail(t.email.notifyAssignedSubject, t.email.notifyAssignedBody, p, baseTokens(p), t);
}

export function notifyFollowerAddedEmail(p: InstantParams, t: Dictionary): NotificationMail {
  return instantMail(t.email.notifyFollowerSubject, t.email.notifyFollowerBody, p, baseTokens(p), t);
}

// Gabarit instantané générique (catégorie Discussions / Modifications réglée sur
// « Immédiat »). `detail` = describeActivity déjà traduit ; `detailHref` pointe
// vers l'emplacement exact de l'événement sur la fiche de tâche.
export function notifyUpdateEmail(
  p: InstantParams & { detail: string; detailHref: string },
  t: Dictionary,
): NotificationMail {
  const tokens: Tokens = {
    ...baseTokens(p),
    detail: { text: p.detail, href: p.detailHref },
  };
  return instantMail(t.email.notifyUpdateSubject, t.email.notifyUpdateBody, p, tokens, t);
}

// Digest : un seul mail listant les nouveautés groupées par tâche. Chaque groupe
// porte les liens de sa tâche et de son espace ; chaque ligne lie l'activité
// vers son emplacement exact.
export type DigestLine = { actor: string; detail: string; detailHref: string };
export type DigestGroup = {
  task: string;
  taskHref: string;
  workspace: string;
  workspaceHref: string;
  lines: DigestLine[];
};

export function digestEmail(
  params: {
    name: string;
    manageUrl: string;
    groups: DigestGroup[];
  },
  t: Dictionary,
): NotificationMail {
  const lineText = (g: DigestGroup, l: DigestLine) =>
    t.email.digestLine.replace("{actor}", l.actor).replace("{detail}", l.detail);
  // En HTML, la puce vient du <li> : on rend directement « acteur + détail lié »
  // sans la décoration texte (« · ») du gabarit `digestLine`.
  const lineHtml = (l: DigestLine) =>
    `<li style="margin:0 0 6px;line-height:1.5;">${escapeHtml(l.actor)} ${anchor(l.detailHref, l.detail)}</li>`;

  // Version texte (fallback, URL en clair).
  const textBlocks = params.groups.map((g) => {
    const header = t.email.digestTaskHeader.replace("{task}", g.task).replace("{workspace}", g.workspace);
    const lines = g.lines.map((l) => lineText(g, l)).join("\n");
    return `${header}\n${g.taskHref}\n${lines}`;
  });
  const text = [
    t.email.digestIntro.replace("{name}", params.name),
    ...textBlocks,
    t.email.digestFooter.replace("{manage}", params.manageUrl),
  ].join("\n\n");

  // Version HTML : titres liés + liste d'activités liées.
  const htmlBlocks = params.groups.map((g) => {
    const header = renderHtmlInline(t.email.digestTaskHeader, {
      task: { text: g.task, href: g.taskHref },
      workspace: { text: g.workspace, href: g.workspaceHref },
    });
    const lis = g.lines.map(lineHtml).join("");
    return (
      `<div style="margin:0 0 20px;">` +
      `<p style="margin:0 0 6px;font-weight:600;line-height:1.5;color:${C.text};">${header}</p>` +
      `<ul style="margin:0;padding-left:18px;color:${C.muted};">${lis}</ul>` +
      `</div>`
    );
  });
  const html = htmlDocument(
    `<p style="margin:0 0 20px;line-height:1.6;color:${C.text};">${renderHtmlInline(t.email.digestIntro, { name: { text: params.name } })}</p>` +
      htmlBlocks.join("") +
      footerHtml(params.manageUrl, t.email.notifyManageLabel),
  );

  return { subject: t.email.digestSubject, text, html, headers: unsubscribeHeaders(params.manageUrl) };
}
