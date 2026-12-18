"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { requireUser, getMembership } from "@/lib/auth/dal";
import { ensureOwner, ensureAdmin } from "@/lib/auth/guards";
import { hashPassword } from "@/lib/auth/password";
import { createSession, getSession, destroySession } from "@/lib/auth/session";
import { accountEnabled } from "@/lib/auth/account";
import { generateInvitationToken, hashToken } from "@/lib/auth/tokens";
import { sendMail, invitationEmail, workspaceAddedEmail, invitationAcceptedEmail } from "@/lib/mail";
import { getDictionary, getLocale, zodError } from "@/lib/i18n/server";
import { locales, defaultLocale, type Locale } from "@/lib/i18n/config";
import { isEmailDomainAllowed } from "@/lib/email-domains";
import { composeName } from "@/lib/name";
import { seatCheck, isPaidPlan } from "@/lib/billing/budget";
import { logMembershipEvent } from "@/lib/billing/membership-events";
import { PLAN_LIMITS } from "@/lib/plans";

export type FormState = { error?: string } | undefined;

// Sièges actifs + 1 : renvoie une clé d'erreur i18n (t.errors.*) si l'ajout d'un
// membre dépasserait le plafond de budget (ou si, sur une offre payante, le
// plafond n'est pas défini), sinon null.
async function seatIssueForAdd(
  workspaceId: string,
  plan: "FREE" | "PRO" | "BUSINESS",
  budgetCapCents: number | null,
) {
  const active = await prisma.membership.count({
    where: { workspaceId, deactivatedAt: null },
  });
  return seatCheck(plan, budgetCapCents, active + 1);
}

const workspaceSchema = z.object({
  name: z.string().trim().min(2, "nameMin2"),
  plan: z.enum(["FREE", "PRO", "BUSINESS"]).default("FREE"),
});

export async function createWorkspace(_prev: FormState, formData: FormData): Promise<FormState> {
  const user = await requireUser();
  const t = await getDictionary();
  const parsed = workspaceSchema.safeParse({
    name: formData.get("name"),
    plan: formData.get("plan") || undefined,
  });
  if (!parsed.success) {
    return { error: zodError(t, parsed.error.issues[0]?.message) };
  }

  // « Offre payante seulement à partir de 6 utilisateurs » : un espace tout juste
  // créé n'a qu'un seul utilisateur actif (le créateur), donc en deçà de la
  // franchise. On force l'offre gratuite ; l'admin pourra passer à une offre
  // payante une fois l'équipe constituée (≥ 6 utilisateurs).
  const plan = isPaidPlan(parsed.data.plan) ? "FREE" : parsed.data.plan;

  const ws = await prisma.workspace.create({
    data: {
      name: parsed.data.name,
      plan,
      members: { create: { userId: user.id, role: "OWNER" } },
    },
  });
  // Le créateur occupe un siège actif dès la création : on l'inscrit au journal.
  await logMembershipEvent(ws.id, user.id, "ACTIVATED");

  revalidatePath("/app");
  // Après création, on arrive sur l'administration du nouvel espace.
  redirect(`/app/workspaces/${ws.id}/administration`);
}

// État du renommage en place : erreur localisée, ou succès (pour refermer le
// champ côté client). Même forme que AdminFormState (cf. actions/admin.ts).
export type RenameWorkspaceState = { error?: string; ok?: boolean } | undefined;

// Longueur max du nom d'un espace. La création (workspaceSchema, plus haut) ne
// pose qu'un minimum (2 caractères) et aucun maximum ; la colonne `name` n'est
// pas bornée en base. On aligne donc le minimum sur la création et on ajoute un
// plafond raisonnable, le nom s'affichant dans le titre, le fil d'Ariane et la
// nav latérale.
const WORKSPACE_NAME_MAX = 80;

const renameSchema = z.object({
  workspaceId: z.string().min(1),
  name: z.string().trim().min(2, "nameMin2").max(WORKSPACE_NAME_MAX, "workspaceNameTooLong"),
});

// Renomme un espace de travail. Réservé aux administrateurs (OWNER ou ADMIN),
// même garde que updateAllowedEmailDomains. Revalide la page de l'espace ET
// `/app` : le nom apparaît aussi dans la nav latérale et sur l'accueil.
export async function renameWorkspace(
  _prev: RenameWorkspaceState,
  formData: FormData,
): Promise<RenameWorkspaceState> {
  const user = await requireUser();
  const t = await getDictionary();

  const parsed = renameSchema.safeParse({
    workspaceId: formData.get("workspaceId"),
    name: formData.get("name") ?? "",
  });
  if (!parsed.success) {
    return { error: zodError(t, parsed.error.issues[0]?.message) };
  }

  const { workspaceId, name } = parsed.data;
  const adminError = await ensureAdmin(user.id, workspaceId);
  if (adminError) return { error: adminError };

  await prisma.workspace.update({
    where: { id: workspaceId },
    data: { name },
  });

  revalidatePath(`/app/workspaces/${workspaceId}`);
  revalidatePath("/app");
  return { ok: true };
}

// Change le rôle d'un membre (admin uniquement ; le créateur n'est pas modifiable).
export async function setMemberRole(
  workspaceId: string,
  targetUserId: string,
  role: "ADMIN" | "MEMBER",
): Promise<void> {
  const user = await requireUser();
  if (await ensureAdmin(user.id, workspaceId)) return;

  const target = await prisma.membership.findFirst({
    where: { userId: targetUserId, workspaceId },
  });
  if (!target || target.role === "OWNER") return;

  await prisma.membership.update({ where: { id: target.id }, data: { role } });
  revalidatePath(`/app/workspaces/${workspaceId}`);
}

// Active / désactive un membre (admin uniquement ; ni soi-même, ni le créateur).
export async function setMemberActive(
  workspaceId: string,
  targetUserId: string,
  active: boolean,
): Promise<void> {
  const user = await requireUser();
  if (await ensureAdmin(user.id, workspaceId)) return;
  if (targetUserId === user.id) return;

  const target = await prisma.membership.findFirst({
    where: { userId: targetUserId, workspaceId },
  });
  if (!target || target.role === "OWNER") return;

  // Réactiver un membre reconsomme un siège : même garde-fou que l'ajout.
  if (active) {
    const ws = await prisma.workspace.findUnique({
      where: { id: workspaceId },
      select: { plan: true, budgetCapCents: true },
    });
    if (ws && (await seatIssueForAdd(workspaceId, ws.plan, ws.budgetCapCents))) return;
  }

  // Changement d'état + journal dans une même transaction (atomique).
  await prisma.$transaction([
    prisma.membership.update({
      where: { id: target.id },
      data: { deactivatedAt: active ? null : new Date() },
    }),
    prisma.membershipEvent.create({
      data: { workspaceId, userId: targetUserId, type: active ? "ACTIVATED" : "DEACTIVATED" },
    }),
  ]);
  revalidatePath(`/app/workspaces/${workspaceId}`);
}

export async function archiveWorkspace(formData: FormData): Promise<void> {
  const user = await requireUser();
  const workspaceId = String(formData.get("workspaceId") ?? "");
  if (!workspaceId) return;
  if (await ensureOwner(user.id, workspaceId)) return;

  await prisma.workspace.update({
    where: { id: workspaceId },
    data: { archivedAt: new Date() },
  });
  revalidatePath("/app");
  // On reste dans l'espace (administration) avec un message de confirmation.
  redirect(`/app/workspaces/${workspaceId}/administration?archived=1`);
}

export async function unarchiveWorkspace(formData: FormData): Promise<void> {
  const user = await requireUser();
  const workspaceId = String(formData.get("workspaceId") ?? "");
  if (!workspaceId) return;
  if (await ensureOwner(user.id, workspaceId)) return;

  await prisma.workspace.update({
    where: { id: workspaceId },
    data: { archivedAt: null },
  });
  revalidatePath("/app");
  redirect(`/app/workspaces/${workspaceId}`);
}

const deleteSchema = z.object({
  workspaceId: z.string().min(1),
  confirmName: z.string(),
});

export async function deleteWorkspace(_prev: FormState, formData: FormData): Promise<FormState> {
  const user = await requireUser();
  const t = await getDictionary();
  const parsed = deleteSchema.safeParse({
    workspaceId: formData.get("workspaceId"),
    confirmName: formData.get("confirmName"),
  });
  if (!parsed.success) return { error: t.errors.invalidData };

  const ownerError = await ensureOwner(user.id, parsed.data.workspaceId);
  if (ownerError) return { error: ownerError };

  const workspace = await prisma.workspace.findUnique({
    where: { id: parsed.data.workspaceId },
    select: { name: true, archivedAt: true },
  });
  if (!workspace) return { error: t.errors.workspaceNotFound };

  // Garde-fou : la suppression n'est possible que sur un espace archivé.
  if (!workspace.archivedAt) {
    return { error: t.errors.archiveFirst };
  }

  // Confirmation forte : le nom saisi doit correspondre exactement.
  if (parsed.data.confirmName.trim() !== workspace.name) {
    return { error: t.errors.nameMismatch };
  }

  // La suppression en cascade retire projets, tâches, membres et invitations.
  await prisma.workspace.delete({ where: { id: parsed.data.workspaceId } });

  revalidatePath("/app");
  redirect("/app");
}

const inviteSchema = z.object({
  workspaceId: z.string().min(1),
  email: z.email("emailInvalid"),
  role: z.enum(["ADMIN", "MEMBER"]).default("MEMBER"),
});

export async function inviteMember(_prev: FormState, formData: FormData): Promise<FormState> {
  const user = await requireUser();
  const t = await getDictionary();
  const parsed = inviteSchema.safeParse({
    workspaceId: formData.get("workspaceId"),
    email: String(formData.get("email") ?? "").trim().toLowerCase(),
    role: formData.get("role") || undefined,
  });
  if (!parsed.success) {
    return { error: zodError(t, parsed.error.issues[0]?.message) };
  }

  const { workspaceId, email, role } = parsed.data;

  // Seul un administrateur peut inviter.
  const adminError = await ensureAdmin(user.id, workspaceId);
  if (adminError) return { error: adminError };

  const workspace = await prisma.workspace.findUnique({
    where: { id: workspaceId },
    select: { name: true, plan: true, budgetCapCents: true, allowedEmailDomains: true },
  });
  if (!workspace) return { error: t.errors.workspaceNotFound };

  // Restriction d'accès par domaine email : on refuse d'inviter / d'ajouter une
  // adresse dont le domaine n'est pas autorisé (liste vide = aucune restriction).
  if (!isEmailDomainAllowed(email, workspace.allowedEmailDomains)) {
    return { error: t.errors.emailDomainNotAllowed };
  }

  // Garde-fou plafond de budget / sièges : les sièges déjà réservés = membres
  // actifs + invitations en attente. On refuse si ce nouvel ajout dépasserait le
  // plafond, ou si le plafond n'est pas défini sur une offre payante.
  const [activeMembers, pendingInvites] = await Promise.all([
    prisma.membership.count({ where: { workspaceId, deactivatedAt: null } }),
    prisma.invitation.count({ where: { workspaceId, acceptedAt: null } }),
  ]);
  const inviteSeatIssue = seatCheck(
    workspace.plan,
    workspace.budgetCapCents,
    activeMembers + pendingInvites + 1,
  );
  if (inviteSeatIssue) return { error: t.errors[inviteSeatIssue] };

  // Compte déjà existant pour cet email ? On l'ajoute DIRECTEMENT à l'espace,
  // sans invitation à accepter. (Email inconnu → flux d'invitation, plus bas.)
  const existingUser = await prisma.user.findUnique({ where: { email } });
  if (existingUser) {
    const already = await getMembership(existingUser.id, workspaceId);
    if (already) return { error: t.errors.alreadyMember };

    // Crée l'appartenance, ou réactive un membre désactivé : l'upsert évite de
    // violer la contrainte unique (userId, workspaceId). Toute invitation en
    // attente pour cet email devient inutile, on la supprime.
    await prisma.$transaction([
      prisma.membership.upsert({
        where: { userId_workspaceId: { userId: existingUser.id, workspaceId } },
        update: { deactivatedAt: null, role },
        create: { userId: existingUser.id, workspaceId, role },
      }),
      prisma.invitation.deleteMany({ where: { email, workspaceId, acceptedAt: null } }),
      // L'upsert aboutit toujours à un membre actif (créé ou réactivé) : on
      // n'arrive ici que si la personne n'est pas déjà membre active (cf. plus haut).
      prisma.membershipEvent.create({
        data: { workspaceId, userId: existingUser.id, type: "ACTIVATED" },
      }),
    ]);

    // Prévient la personne : accès direct, rien à accepter.
    const appUrl = process.env.APP_URL ?? "http://localhost:3001";
    const mail = workspaceAddedEmail(
      { inviterName: user.name, workspaceName: workspace.name, url: `${appUrl}/app` },
      t,
    );
    await sendMail({ to: email, subject: mail.subject, text: mail.body });

    revalidatePath(`/app/workspaces/${workspaceId}`);
    redirect(`/app/workspaces/${workspaceId}/administration?added=${encodeURIComponent(email)}`);
  }

  // Email inconnu : garde-fou du quota d'invitations en attente (par formule),
  // puis création de l'invitation et envoi de l'email d'acceptation.
  if (pendingInvites + 1 > PLAN_LIMITS[workspace.plan].pendingInvites) {
    return { error: t.errors.invitationQuotaExceeded };
  }

  const token = generateInvitationToken();
  const tokenHash = hashToken(token);
  const ttlDays = Number.parseInt(process.env.INVITATION_TTL_DAYS ?? "7", 10);
  const expiresAt = new Date(Date.now() + ttlDays * 24 * 60 * 60 * 1000);

  await prisma.$transaction([
    // Supprime une éventuelle invitation en attente pour le même email/workspace.
    prisma.invitation.deleteMany({
      where: { email, workspaceId, acceptedAt: null },
    }),
    prisma.invitation.create({
      data: { email, tokenHash, workspaceId, invitedById: user.id, expiresAt, role },
    }),
  ]);

  const appUrl = process.env.APP_URL ?? "http://localhost:3001";
  const locale = await getLocale();
  const mail = invitationEmail(
    {
      inviterName: user.name,
      workspaceName: workspace.name,
      acceptUrl: `${appUrl}/invitations/${token}`,
      expiresAt,
    },
    t,
    locale,
  );
  await sendMail({ to: email, subject: mail.subject, text: mail.body });

  revalidatePath(`/app/workspaces/${workspaceId}`);
  redirect(`/app/workspaces/${workspaceId}/administration?sent=${encodeURIComponent(email)}`);
}

// Renvoie l'email d'invitation (admin uniquement). Un nouveau jeton et une
// nouvelle échéance sont générés : l'ancien lien devient caduc. Redirige vers la
// liste avec un indicateur de confirmation.
export async function resendInvitation(formData: FormData): Promise<void> {
  const user = await requireUser();
  const invitationId = String(formData.get("invitationId") ?? "");
  if (!invitationId) return;

  const invitation = await prisma.invitation.findUnique({
    where: { id: invitationId },
    select: { id: true, email: true, workspaceId: true, acceptedAt: true },
  });
  if (!invitation || invitation.acceptedAt) return;

  if (await ensureAdmin(user.id, invitation.workspaceId)) return;

  const workspace = await prisma.workspace.findUnique({
    where: { id: invitation.workspaceId },
    select: { name: true },
  });
  if (!workspace) return;

  const token = generateInvitationToken();
  const tokenHash = hashToken(token);
  const ttlDays = Number.parseInt(process.env.INVITATION_TTL_DAYS ?? "7", 10);
  const expiresAt = new Date(Date.now() + ttlDays * 24 * 60 * 60 * 1000);

  await prisma.invitation.update({
    where: { id: invitation.id },
    data: { tokenHash, expiresAt },
  });

  const appUrl = process.env.APP_URL ?? "http://localhost:3001";
  const t = await getDictionary();
  const locale = await getLocale();
  const mail = invitationEmail(
    {
      inviterName: user.name,
      workspaceName: workspace.name,
      acceptUrl: `${appUrl}/invitations/${token}`,
      expiresAt,
    },
    t,
    locale,
  );
  await sendMail({ to: invitation.email, subject: mail.subject, text: mail.body });

  revalidatePath(`/app/workspaces/${invitation.workspaceId}`);
  redirect(
    `/app/workspaces/${invitation.workspaceId}/administration?sent=${encodeURIComponent(invitation.email)}`,
  );
}

export async function cancelInvitation(formData: FormData): Promise<void> {
  const user = await requireUser();
  const invitationId = String(formData.get("invitationId") ?? "");
  if (!invitationId) return;

  const invitation = await prisma.invitation.findUnique({
    where: { id: invitationId },
    select: { id: true, workspaceId: true, acceptedAt: true },
  });
  if (!invitation || invitation.acceptedAt) return;

  if (await ensureAdmin(user.id, invitation.workspaceId)) return;

  await prisma.invitation.delete({ where: { id: invitation.id } });
  revalidatePath(`/app/workspaces/${invitation.workspaceId}`);
}

// Prévient l'inviteur (dans SA langue) qu'une personne qu'il a invitée a bien
// rejoint l'espace. Appelée après chaque acceptation réussie. Silencieuse si
// l'inviteur n'existe plus ou s'il s'est invité lui-même.
async function notifyInviterAccepted(
  invitedById: string,
  workspaceId: string,
  workspaceName: string,
  memberName: string,
  memberEmail: string,
): Promise<void> {
  const inviter = await prisma.user.findUnique({
    where: { id: invitedById },
    select: { name: true, email: true, locale: true },
  });
  if (!inviter || inviter.email === memberEmail) return;

  const locale: Locale = (locales as readonly string[]).includes(inviter.locale ?? "")
    ? (inviter.locale as Locale)
    : defaultLocale;
  const t = await getDictionary(locale);
  const appUrl = process.env.APP_URL ?? "http://localhost:3001";
  const mail = invitationAcceptedEmail(
    {
      inviterName: inviter.name,
      memberName,
      memberEmail,
      workspaceName,
      url: `${appUrl}/app/workspaces/${workspaceId}`,
    },
    t,
  );
  await sendMail({ to: inviter.email, subject: mail.subject, text: mail.body });
}

const acceptSchema = z
  .object({
    token: z.string().min(1),
    firstName: z.string().trim().min(2, "firstNameMin"),
    lastName: z.string().trim().optional().default(""),
    password: z.string().min(8, "passwordMin8"),
    confirm: z.string(),
  })
  .refine((d) => d.password === d.confirm, {
    message: "passwordsMismatch",
    path: ["confirm"],
  });

export async function acceptInvitation(_prev: FormState, formData: FormData): Promise<FormState> {
  const t = await getDictionary();

  // On valide d'abord le jeton seul : un compte déjà existant pourra rejoindre
  // l'espace sans ressaisir de mot de passe.
  const token = String(formData.get("token") ?? "");
  if (!token) return { error: t.errors.invitationInvalid };

  const tokenHash = hashToken(token);
  const invitation = await prisma.invitation.findUnique({ where: { tokenHash } });

  if (!invitation || invitation.acceptedAt) {
    return { error: t.errors.invitationInvalid };
  }
  if (invitation.expiresAt.getTime() < Date.now()) {
    return { error: t.errors.invitationExpired };
  }

  // Plan + plafond de l'espace, pour le garde-fou de sièges au moment de
  // l'acceptation (les sièges ont pu se remplir depuis l'envoi de l'invitation).
  const invWorkspace = await prisma.workspace.findUnique({
    where: { id: invitation.workspaceId },
    select: { name: true, plan: true, budgetCapCents: true, allowedEmailDomains: true },
  });
  if (!invWorkspace) return { error: t.errors.invitationInvalid };

  // La restriction de domaine a pu être posée (ou durcie) depuis l'envoi de
  // l'invitation : on revérifie l'adresse invitée au moment de l'acceptation.
  if (!isEmailDomainAllowed(invitation.email, invWorkspace.allowedEmailDomains)) {
    return { error: t.errors.emailDomainNotAllowed };
  }

  // Compte déjà existant pour cet email : on l'ajoute à l'espace (s'il n'y est
  // pas déjà) et on le renvoie se connecter — aucun mot de passe requis.
  const existingUser = await prisma.user.findUnique({ where: { email: invitation.email } });
  if (existingUser) {
    const already = await getMembership(existingUser.id, invitation.workspaceId);
    if (!already) {
      const issue = await seatIssueForAdd(
        invitation.workspaceId,
        invWorkspace.plan,
        invWorkspace.budgetCapCents,
      );
      if (issue) return { error: t.errors[issue] };
    }
    const session = await getSession();
    await prisma.$transaction([
      ...(already
        ? []
        : [
            prisma.membership.create({
              data: {
                userId: existingUser.id,
                workspaceId: invitation.workspaceId,
                role: invitation.role,
              },
            }),
            prisma.membershipEvent.create({
              data: {
                workspaceId: invitation.workspaceId,
                userId: existingUser.id,
                type: "ACTIVATED",
              },
            }),
          ]),
      prisma.invitation.update({
        where: { id: invitation.id },
        data: { acceptedAt: new Date() },
      }),
    ]);
    // Rattachement effectif (la personne n'était pas déjà membre) → on prévient
    // l'inviteur. Si elle était déjà dans l'espace, rien de neuf : pas de mail.
    if (!already) {
      await notifyInviterAccepted(
        invitation.invitedById,
        invitation.workspaceId,
        invWorkspace.name,
        existingUser.name,
        existingUser.email,
      );
    }
    // Déjà connecté avec le bon compte → accès direct. Sinon (aucune session, ou
    // une AUTRE session ouverte sur ce poste), on la nettoie et on renvoie se
    // connecter : l'invitation reste liée à l'identité de l'email invité.
    if (session?.userId === existingUser.id) {
      redirect("/app");
    }
    await destroySession();
    if (accountEnabled()) {
      redirect(`/auth/start?next=/app&hint=${encodeURIComponent(existingUser.email)}`);
    }
    redirect("/login");
  }

  // Compte commun getRIDA : les comptes se créent sur compte.getrida.com (voir la page d'invitation).
  if (accountEnabled()) return { error: t.errors.invitationInvalid };

  // Aucun compte : on en crée un (nom + mot de passe requis).
  const parsed = acceptSchema.safeParse({
    token,
    firstName: formData.get("firstName"),
    lastName: formData.get("lastName") || "",
    password: formData.get("password"),
    confirm: formData.get("confirm"),
  });
  if (!parsed.success) {
    return { error: zodError(t, parsed.error.issues[0]?.message) };
  }

  const newUserSeatIssue = await seatIssueForAdd(
    invitation.workspaceId,
    invWorkspace.plan,
    invWorkspace.budgetCapCents,
  );
  if (newUserSeatIssue) return { error: t.errors[newUserSeatIssue] };

  const passwordHash = await hashPassword(parsed.data.password);
  const newUser = await prisma.user.create({
    data: {
      firstName: parsed.data.firstName,
      lastName: parsed.data.lastName,
      name: composeName(parsed.data.firstName, parsed.data.lastName),
      email: invitation.email,
      passwordHash,
      memberships: {
        create: { workspaceId: invitation.workspaceId, role: invitation.role },
      },
    },
  });
  // Nouveau compte créé et rattaché à l'espace : son siège devient actif.
  await logMembershipEvent(invitation.workspaceId, newUser.id, "ACTIVATED");

  await prisma.invitation.update({
    where: { id: invitation.id },
    data: { acceptedAt: new Date() },
  });

  // Nouveau compte rattaché → on prévient l'inviteur dans sa langue.
  await notifyInviterAccepted(
    invitation.invitedById,
    invitation.workspaceId,
    invWorkspace.name,
    newUser.name,
    newUser.email,
  );

  await createSession({ userId: newUser.id });
  redirect("/app");
}

// Déconnecte la session en cours puis revient sur la page d'invitation : garantit
// qu'une invitation est acceptée sous l'identité de l'email invité, jamais sous
// une autre session déjà ouverte sur le poste.
export async function logoutAndReturn(formData: FormData): Promise<void> {
  const token = String(formData.get("token") ?? "");
  // /logout ferme aussi la session du compte commun getRIDA quand il est actif.
  redirect(token ? `/logout?next=${encodeURIComponent(`/invitations/${token}`)}` : "/logout");
}
