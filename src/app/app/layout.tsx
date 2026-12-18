import Link from "next/link";
import { headers, cookies } from "next/headers";
import { requireUser } from "@/lib/auth/dal";
import { prisma } from "@/lib/prisma";
import { logout } from "@/lib/actions/auth";
import { accountConfig, accountHomeUrl } from "@/lib/auth/account";
import { countNewEventGroups } from "@/lib/events";
import { getUserOrder } from "@/lib/task-order";
import { applyUserOrder } from "@/lib/task-tree";
import { FramedAvatar } from "@/components/FramedAvatar";
import { WorkspaceNav } from "@/components/WorkspaceNav";
import { BrandLogo } from "@/components/BrandLogo";
import { NavLinks } from "@/components/NavLinks";
import { IdeasNavLink } from "@/components/IdeasNavLink";
import { SuperadminNavLink } from "@/components/SuperadminNavLink";
import { isSuperAdmin } from "@/lib/auth/superadmin";
import { MobileDrawer } from "@/components/MobileDrawer";
import { getLocale, getDictionary } from "@/lib/i18n/server";
import { MenuLocaleSwitcher } from "@/components/MenuLocaleSwitcher";
import { ThemeToggle } from "@/components/ThemeToggle";
import { KeyboardShortcuts } from "@/components/KeyboardShortcuts";
import { getDiscoverySettings } from "@/lib/discovery.server";
import { DiscoveryProvider } from "@/components/DiscoveryProvider";
import { DiscoveryMenuControl } from "@/components/DiscoveryMenuControl";

export default async function AppLayout({ children }: LayoutProps<"/app">) {
  const user = await requireUser();
  const locale = await getLocale();
  const t = await getDictionary(locale);
  const account = accountConfig();

  // Thème choisi (cookie par appareil) : utilisé pour afficher l'interrupteur dans
  // le bon état dès le rendu serveur. Absent = choix jamais fait (préférence système).
  const themeCookie = (await cookies()).get("tf_theme")?.value;
  const initialDark = themeCookie === "dark" ? true : themeCookie === "light" ? false : undefined;

  // Réglages du mode découverte (aide à la prise en main) de l'utilisateur.
  const discovery = await getDiscoverySettings(user.id);

  // Espaces où l'utilisateur est administrateur (il y voit tous les projets).
  const memberships = await prisma.membership.findMany({
    where: { userId: user.id, deactivatedAt: null },
    select: { workspaceId: true, role: true },
  });
  // Confidentialité stricte : seul l'OWNER voit tous les projets de ses espaces
  // (les ADMIN d'espace suivent la visibilité par projet comme tout le monde).
  const ownerWorkspaceIds = memberships
    .filter((m) => m.role === "OWNER")
    .map((m) => m.workspaceId);

  const workspaces = await prisma.workspace.findMany({
    where: {
      members: { some: { userId: user.id, deactivatedAt: null } },
      archivedAt: null,
    },
    orderBy: { createdAt: "asc" },
    include: {
      // Les « projets » sont les tâches de 1er niveau (sans parent), filtrés
      // selon l'accès : visibles par tout l'espace, créés par l'utilisateur,
      // partagés avec lui, ou tous s'il est administrateur de l'espace.
      tasks: {
        where: {
          parentId: null,
          OR: [
            { visibility: "WORKSPACE" },
            { createdById: user.id },
            { access: { some: { userId: user.id } } },
            { workspaceId: { in: ownerWorkspaceIds } },
          ],
        },
        orderBy: [{ position: "asc" }, { createdAt: "asc" }],
        select: { id: true, title: true },
      },
    },
  });

  // Ordre d'affichage PERSONNEL des projets dans le menu : chaque utilisateur
  // trie les projets d'un espace à sa guise (via le réordonnancement), ce qui se
  // reflète ici. Les projets non triés suivent l'ordre partagé par défaut.
  const menuOrder = await getUserOrder(
    user.id,
    workspaces.flatMap((w) => w.tasks.map((t) => t.id)),
  );
  const orderedWorkspaces = workspaces.map((w) => ({
    ...w,
    tasks: applyUserOrder(w.tasks, menuOrder),
  }));

  // Nombre de discussions non lues (parmi les tâches encore suivies).
  const follows = await prisma.taskFollow.findMany({
    where: { userId: user.id, following: true },
    select: {
      taskId: true,
      lastReadAt: true,
      task: {
        select: {
          comments: { orderBy: { createdAt: "desc" }, take: 1, select: { createdAt: true } },
        },
      },
    },
  });
  const unreadCount = follows.filter((f) => {
    const last = f.task.comments[0]?.createdAt;
    return !!last && (!f.lastReadAt || last > f.lastReadAt);
  }).length;

  // Nombre d'événements nouveaux depuis la dernière consultation.
  const eventsCount = await countNewEventGroups(user.id, user.eventsReadAt ?? null);

  // Espaces à recouvrer (suspendus ou avec une facture échue impayée) : pastille
  // sur le bouclier superadmin. Requête réservée aux superadmins.
  const recoveryCount = isSuperAdmin(user)
    ? await prisma.workspace.count({
        where: {
          OR: [
            { suspendedAt: { not: null } },
            { invoices: { some: { status: "PENDING", dueAt: { lt: new Date() } } } },
          ],
        },
      })
    : 0;

  // Espace en cours de visite — on ne déplie que ses projets dans le menu.
  const pathname = (await headers()).get("x-pathname") ?? "";
  let activeWorkspaceId: string | null = null;
  const wsMatch = pathname.match(/^\/app\/workspaces\/([^/]+)/);
  if (wsMatch) {
    activeWorkspaceId = wsMatch[1];
  } else {
    const taskMatch = pathname.match(/^\/app\/tasks\/([^/]+)/);
    if (taskMatch) {
      const t = await prisma.task.findUnique({
        where: { id: taskMatch[1] },
        select: { workspaceId: true },
      });
      activeWorkspaceId = t?.workspaceId ?? null;
    }
  }
  // Hors d'un espace/tâche (Accueil, Discussions, Événements…), aucun espace
  // n'est déplié : la liste des projets est repliée et l'item de menu courant
  // est surligné à sa place.

  const nav = (
    <>
      <Link href="/" aria-label={t.common.appName} className="mb-6 flex items-center">
        <BrandLogo className="h-8" />
      </Link>

      <nav className="flex-1 space-y-6 overflow-y-auto">
        <NavLinks
          labels={{ home: t.nav.home, tasks: t.nav.tasks, discussions: t.nav.discussions, events: t.nav.events }}
          unreadCount={unreadCount}
          eventsCount={eventsCount}
        />

        <WorkspaceNav
          workspaces={orderedWorkspaces}
          initialActiveId={activeWorkspaceId}
          labels={{ title: t.nav.spaces, newWorkspace: t.nav.newWorkspace, noProject: t.nav.noProject }}
        />
      </nav>

      {/* Module Idées : simple ampoule, juste au-dessus du sélecteur de langue. */}
      <div className="flex items-center gap-1">
        <IdeasNavLink label={t.nav.ideas} />
        {/* Console superadmin : bouclier, visible des seuls superadmins. */}
        {isSuperAdmin(user) && (
          <SuperadminNavLink label={t.nav.superadmin} recoveryCount={recoveryCount} />
        )}
      </div>

      {/* Langue : sélecteur déroulant (ouverture vers le haut) tout en bas du menu. */}
      <MenuLocaleSwitcher locale={locale} label={t.common.language} />

      {/* Thème clair / sombre : interrupteur tout en bas du menu (vert = sombre). */}
      <ThemeToggle label={t.theme.darkMode} initialDark={initialDark} />

      {/* Mode découverte : interrupteur on/off rapide + lien vers le réglage
          complet (onglet « Découverte » du profil, avec « Revoir le tour »). */}
      <DiscoveryMenuControl />
    </>
  );

  return (
    <DiscoveryProvider
      initialEnabled={discovery.enabled}
      initialDismissed={discovery.dismissedHints}
      tourCompleted={discovery.tourCompleted}
    >
      <div className="flex min-h-full flex-1">
      <KeyboardShortcuts
        labels={{
          title: t.shortcuts.title,
          primary: t.shortcuts.primary,
          edit: t.shortcuts.edit,
          cancel: t.shortcuts.cancel,
          close: t.shortcuts.close,
        }}
      />
      {/* Barre latérale (bureau) */}
      <aside className="hidden w-64 shrink-0 flex-col border-r border-zinc-200 bg-white p-4 md:flex dark:border-zinc-800 dark:bg-zinc-900">
        {nav}
      </aside>

      {/* Zone principale */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex items-center justify-between border-b border-zinc-200 bg-white px-4 py-3 sm:px-6 dark:border-zinc-800 dark:bg-zinc-900">
          <div className="flex items-center gap-2">
            {/* Menu en tiroir (mobile) : reprend la même navigation */}
            <MobileDrawer>{nav}</MobileDrawer>
            <Link href="/" aria-label={t.common.appName} className="flex items-center md:hidden">
              <BrandLogo className="h-7" />
            </Link>
          </div>
          <div className="flex items-center gap-3 sm:gap-4">
            {/* Compte commun : retour au compte getRIDA et à la liste des applis. */}
            {account && (
              <a
                href={accountHomeUrl(account, locale)}
                aria-label={t.nav.myApps}
                title={t.nav.myApps}
                className="flex h-8 w-8 items-center justify-center rounded-lg text-zinc-600 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <rect x="3" y="3" width="7" height="7" rx="1.5" />
                  <rect x="14" y="3" width="7" height="7" rx="1.5" />
                  <rect x="3" y="14" width="7" height="7" rx="1.5" />
                  <rect x="14" y="14" width="7" height="7" rx="1.5" />
                </svg>
              </a>
            )}
            <Link
              href="/app/profile"
              className="flex items-center gap-2 text-sm font-medium text-zinc-700 hover:underline dark:text-zinc-300"
            >
              <FramedAvatar
                src={`/api/avatar/${user.id}?v=${user.photoUpdatedAt?.getTime() ?? 0}`}
                fx={user.photoX}
                fy={user.photoY}
                zoom={user.photoZoom}
                fallback={user.name.trim()[0]?.toUpperCase() ?? "?"}
                className="h-7 w-7 shrink-0 rounded-full bg-zinc-200 text-xs font-semibold text-zinc-600 dark:text-zinc-300 dark:bg-zinc-700"
              />
              <span className="hidden sm:inline">{user.name}</span>
            </Link>
            <form action={logout}>
              <button
                type="submit"
                className="rounded-lg border border-zinc-300 px-3 py-1.5 text-sm hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-800"
              >
                {t.nav.logout}
              </button>
            </form>
          </div>
        </header>

        <main className="flex-1 px-3 py-4 sm:px-3 sm:py-6">{children}</main>
      </div>
      </div>
    </DiscoveryProvider>
  );
}
