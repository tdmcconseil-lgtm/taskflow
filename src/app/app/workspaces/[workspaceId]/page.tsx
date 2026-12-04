import Link from "next/link";
import { notFound } from "next/navigation";
import { requireUser, getMembership } from "@/lib/auth/dal";
import { getDictionary, getLocale } from "@/lib/i18n/server";
import { getTaskView, getStructureDepth } from "@/lib/view";
import { prisma } from "@/lib/prisma";
import { buildTaskIndex, toAssigneeInfo, type RawTask, ASSIGNEE_SELECT } from "@/lib/task-tree";
import { getUserOrder } from "@/lib/task-order";
import { UserAvatar } from "@/components/UserAvatar";
import { getEventFeed } from "@/lib/events";
import { getDiscussionRows } from "@/lib/discussions";
import { TaskCollection } from "@/components/TaskCollection";
import { HintBubble } from "@/components/HintBubble";
import { WorkspaceNameEditor } from "@/components/WorkspaceNameEditor";
import { TypeIcon } from "@/components/TypeIcon";
import { StatusBadge, PriorityBadge } from "@/components/badges";
import { WorkspaceTabs } from "@/components/WorkspaceTabs";
import { EventList } from "@/components/EventList";
import { EventFilter } from "@/components/EventFilter";
import { DiscussionList } from "@/components/DiscussionList";
import { PendingInvitations } from "@/components/PendingInvitations";
import { SortControl } from "@/components/SortControl";
import { ResetFilters } from "@/components/ResetFilters";
import { effectiveSort, followTaskOrderBy, sortControlProps } from "@/lib/sort";
import { getUserFilterPrefs, resolveIncludeOwn } from "@/lib/filter-prefs";

export default async function WorkspacePage({
  params,
  searchParams,
}: PageProps<"/app/workspaces/[workspaceId]">) {
  const user = await requireUser();
  const t = await getDictionary();
  const locale = await getLocale();
  const view = await getTaskView();
  const structureDepth = await getStructureDepth();
  const { workspaceId } = await params;
  const sp = await searchParams;
  // Hydrater si absent : l'URL fait foi ; à défaut, préférences mémorisées (compte,
  // portée globale par type — le même réglage que sur les pages globales).
  const prefs = await getUserFilterPrefs(user.id);
  const includeOwn = resolveIncludeOwn(sp.mine, prefs.event);
  const initialTab = sp.tab === "membres" ? "membres" : "projets";
  const taskSort = effectiveSort("task", sp, prefs.task);
  const discussionSort = effectiveSort("discussion", sp, prefs.discussion);
  const eventSort = effectiveSort("event", sp, prefs.event);
  const taskFiltersActive =
    sp.tsort !== undefined || sp.tdir !== undefined || prefs.task != null;
  const discussionFiltersActive =
    sp.dsort !== undefined || sp.ddir !== undefined || prefs.discussion != null;
  const eventFiltersActive =
    sp.mine !== undefined ||
    sp.esort !== undefined ||
    sp.edir !== undefined ||
    prefs.event != null;

  const membership = await getMembership(user.id, workspaceId);
  if (!membership) notFound();

  const [workspace, allTasks, followedTasks, eventGroups, discussionRows] = await Promise.all([
    prisma.workspace.findUnique({
      where: { id: workspaceId },
      select: {
        id: true,
        name: true,
        archivedAt: true,
        _count: { select: { members: true } },
        members: {
          orderBy: { createdAt: "asc" },
          select: {
            id: true,
            role: true,
            deactivatedAt: true,
            user: { select: { ...ASSIGNEE_SELECT, email: true } },
          },
        },
        invitations: {
          where: { acceptedAt: null },
          orderBy: { createdAt: "desc" },
          select: { id: true, email: true, expiresAt: true },
        },
      },
    }),
    // Projets = tâches de 1er niveau. Ordre manuel (position) d'abord, puis du
    // plus récent au plus ancien à position égale (réordonnables en mode édition).
    prisma.task.findMany({
      where: { workspaceId },
      orderBy: [{ position: "asc" }, { createdAt: "desc" }],
      select: {
        id: true,
        title: true,
        description: true,
        status: true,
        priority: true,
        dueDate: true,
        parentId: true,
        assignee: { select: ASSIGNEE_SELECT },
      },
    }),
    prisma.taskFollow.findMany({
      where: { userId: user.id, following: true, task: { workspaceId } },
      orderBy: followTaskOrderBy(taskSort),
      select: {
        task: {
          select: { id: true, title: true, status: true, priority: true, parentId: true },
        },
      },
    }),
    getEventFeed(user.id, user.eventsReadAt ?? null, t, includeOwn, 50, workspaceId, eventSort),
    getDiscussionRows(user.id, workspaceId, discussionSort),
  ]);
  if (!workspace) notFound();

  // Ordre d'affichage personnel de l'utilisateur (projets et sous-tâches).
  const userOrder = await getUserOrder(user.id, allTasks.map((t) => t.id));
  const { roots } = buildTaskIndex(allTasks as RawTask[], userOrder);
  const isAdmin = membership.role === "OWNER" || membership.role === "ADMIN";
  // Confidentialité stricte : seul l'OWNER voit tous les projets de l'espace.
  const seesAllProjects = membership.role === "OWNER";
  const isArchived = workspace.archivedAt !== null;

  // Filtrage d'accès : chacun (y compris un ADMIN d'espace) ne voit que les
  // projets auxquels il a accès — ouverts à tout l'espace, créés par lui, ou
  // dont il est membre (ProjectAccess).
  let visibleRoots = roots;
  if (!seesAllProjects) {
    const allowed = await prisma.task.findMany({
      where: {
        workspaceId,
        parentId: null,
        OR: [
          { visibility: "WORKSPACE" },
          { createdById: user.id },
          { access: { some: { userId: user.id } } },
        ],
      },
      select: { id: true },
    });
    const allowedIds = new Set(allowed.map((t) => t.id));
    visibleRoots = roots.filter((r) => allowedIds.has(r.id));
  }

  // Projets que l'utilisateur ADMINISTRE (canManageProject) parmi ceux visibles :
  // sert à activer, par ligne, l'action « Rattacher » dans l'éditeur de hiérarchie.
  // Contrairement à la promotion (un seul drapeau pour une fratrie homogène), ici
  // l'utilisateur peut gérer certains projets de la liste et pas d'autres.
  // canManageProject = OWNER de l'espace, ou entrée ProjectAccess rôle ADMIN.
  const visibleRootIds = visibleRoots.map((r) => r.id);
  let manageableProjectIds: string[];
  if (membership.role === "OWNER") {
    manageableProjectIds = visibleRootIds;
  } else {
    const adminAccess = await prisma.projectAccess.findMany({
      where: { userId: user.id, role: "ADMIN", taskId: { in: visibleRootIds } },
      select: { taskId: true },
    });
    manageableProjectIds = adminAccess.map((a) => a.taskId);
  }

  const roleLabel = (r: "OWNER" | "ADMIN" | "MEMBER") =>
    r === "MEMBER" ? t.members.roleUser : t.members.roleAdmin;

  // Tâches suivies par l'utilisateur (pour afficher l'œil sur les projets).
  const followedIds = new Set(followedTasks.map((f) => f.task.id));

  const projetsPanel = (
    <TaskCollection
      roots={visibleRoots}
      view={view}
      structureDepth={structureDepth}
      toggleBase={`/app/workspaces/${workspace.id}`}
      newTaskHref={isArchived ? null : `/app/tasks/new?workspace=${workspace.id}`}
      newTaskLabel={t.task.newProject}
      newHint="nouvelle-tache"
      workspaceId={workspace.id}
      reorderScope={{
        parentId: null,
        parentTitle: workspace.name,
        grandParentId: null,
        grandParentTitle: null,
      }}
      manageableProjectIds={manageableProjectIds}
      followedIds={followedIds}
      emptyLabel={t.task.noProjects}
    />
  );

  // Onglet « Membres » de la page de l'espace : lecture seule. La gestion
  // (invitations, rôles, désactivation) se fait dans la page Administration.
  const membresPanel = (
    <div className="space-y-6">
      <p className="text-sm text-zinc-500 dark:text-zinc-400">
        {t.members.list}{" "}
        <span className="text-zinc-400 dark:text-zinc-500">· {t.members.listAdminNote}</span>
      </p>
      <ul className="divide-y divide-zinc-200 overflow-hidden rounded-xl border border-zinc-200 dark:divide-zinc-800 dark:border-zinc-800">
        {workspace.members.map((m) => {
          const deactivated = m.deactivatedAt !== null;
          return (
            <li
              key={m.id}
              className={`flex flex-wrap items-center justify-between gap-3 p-4 ${
                deactivated ? "bg-zinc-50 dark:bg-zinc-800/40" : "bg-white dark:bg-zinc-900"
              }`}
            >
              <div className={`flex min-w-0 items-center gap-3 ${deactivated ? "opacity-60" : ""}`}>
                <UserAvatar user={toAssigneeInfo(m.user)!} className="h-9 w-9" />
                <div className="min-w-0">
                  <p className="font-medium">
                    {m.user.name}
                    {m.user.id === user.id && (
                      <span className="ml-2 text-xs text-zinc-400 dark:text-zinc-500">{t.members.you}</span>
                    )}
                    {deactivated && (
                      <span className="ml-2 rounded-full bg-zinc-200 px-2 py-0.5 text-xs font-normal text-zinc-600 dark:text-zinc-300 dark:bg-zinc-700">
                        {t.members.deactivated}
                      </span>
                    )}
                  </p>
                  <p className="truncate text-sm text-zinc-500 dark:text-zinc-400">{m.user.email}</p>
                </div>
              </div>
              <span className="shrink-0 text-xs font-medium uppercase tracking-wide text-zinc-400 dark:text-zinc-500">
                {roleLabel(m.role)}
                {m.role === "OWNER" && ` ${t.members.creator}`}
              </span>
            </li>
          );
        })}
      </ul>
      <PendingInvitations invitations={workspace.invitations} locale={locale} />
    </div>
  );

  const suiviesPanel = (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-zinc-500 dark:text-zinc-400">{t.workspace.followedDesc}</p>
        {(followedTasks.length > 0 || taskFiltersActive) && (
          <div className="flex flex-wrap items-center gap-2">
            {followedTasks.length > 0 && (
              <SortControl {...sortControlProps("task", sp, t, prefs.task)} />
            )}
            {taskFiltersActive && (
              <ResetFilters contentType="task" params={["tsort", "tdir"]} />
            )}
          </div>
        )}
      </div>
      {followedTasks.length === 0 ? (
        <p className="rounded-xl border border-dashed border-zinc-300 p-8 text-center text-sm text-zinc-500 dark:text-zinc-400 dark:border-zinc-700">
          {t.workspace.followedEmpty}
        </p>
      ) : (
        <ul className="divide-y divide-zinc-200 overflow-hidden rounded-xl border border-zinc-200 dark:divide-zinc-800 dark:border-zinc-800">
          {followedTasks.map((f) => (
            <li key={f.task.id}>
              <Link
                href={`/app/tasks/${f.task.id}`}
                className="flex items-center justify-between gap-3 bg-white p-4 hover:bg-zinc-50 dark:bg-zinc-900 dark:hover:bg-zinc-800/50"
              >
                <span className="inline-flex min-w-0 items-center gap-1.5">
                  <TypeIcon
                    isProject={f.task.parentId === null}
                    label={f.task.parentId === null ? t.task.prefixProject : t.task.prefixTask}
                  />
                  <span
                    className={`truncate text-sm font-medium ${
                      f.task.status === "DONE" ? "text-zinc-400 dark:text-zinc-500 line-through" : ""
                    }`}
                  >
                    {f.task.title}
                  </span>
                </span>
                <div className="flex shrink-0 items-center gap-2">
                  <PriorityBadge priority={f.task.priority} />
                  <StatusBadge status={f.task.status} />
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );

  const evenementsPanel = (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm text-zinc-500 dark:text-zinc-400">{t.workspace.eventsDesc}</p>
        <div className="flex flex-wrap items-center gap-3">
          <EventFilter hideMine={!includeOwn} />
          <div className="flex flex-wrap items-center gap-2">
            {eventGroups.length > 0 && (
              <SortControl {...sortControlProps("event", sp, t, prefs.event)} />
            )}
            {eventFiltersActive && (
              <ResetFilters contentType="event" params={["mine", "esort", "edir"]} />
            )}
          </div>
        </div>
      </div>
      <EventList groups={eventGroups} emptyLabel={t.workspace.eventsEmpty} locale={locale} />
    </div>
  );

  const discussionsPanel = (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-zinc-500 dark:text-zinc-400">{t.workspace.discussionsDesc}</p>
        {(discussionRows.length > 0 || discussionFiltersActive) && (
          <div className="flex flex-wrap items-center gap-2">
            {discussionRows.length > 0 && (
              <SortControl {...sortControlProps("discussion", sp, t, prefs.discussion)} />
            )}
            {discussionFiltersActive && (
              <ResetFilters contentType="discussion" params={["dsort", "ddir"]} />
            )}
          </div>
        )}
      </div>
      <DiscussionList
        rows={discussionRows}
        emptyLabel={t.workspace.discussionsEmpty}
        notFollowingLabel={t.workspace.notFollowing}
        locale={locale}
      />
    </div>
  );

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="flex flex-wrap items-center gap-x-2 gap-y-1 text-2xl font-semibold tracking-tight">
            <span className="text-zinc-400 dark:text-zinc-500">{t.workspace.prefix}</span>
            <WorkspaceNameEditor
              workspaceId={workspace.id}
              name={workspace.name}
              canEdit={isAdmin}
              hint={<HintBubble anchor="projet-tache" />}
            />
          </h1>
        </div>
        {isAdmin && (
          // Entrée dans l'administration : mêmes couleurs que le bouton de sortie
          // (pastille rouge), pour être bien visible et cohérent avec la sortie.
          <Link
            href={`/app/workspaces/${workspace.id}/administration`}
            className="inline-flex items-center gap-1.5 rounded-full bg-red-100 py-1 pl-3 pr-2.5 text-xs font-medium uppercase tracking-wide text-red-700 transition hover:bg-red-200 dark:bg-red-900/60 dark:text-red-200 dark:hover:bg-red-800/60"
          >
            {t.workspace.administration}
            <span className="inline-flex h-5 w-5 items-center justify-center">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="h-3.5 w-3.5"
              >
                <circle cx="12" cy="12" r="3" />
                <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
              </svg>
            </span>
          </Link>
        )}
      </div>

      {isArchived && (
        <div className="rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm dark:border-amber-900 dark:bg-amber-950/40">
          <p className="text-amber-800 dark:text-amber-300">{t.workspace.archivedBanner}</p>
        </div>
      )}

      <WorkspaceTabs
        key={workspace.id}
        workspaceId={workspace.id}
        workspaceName={workspace.name}
        initialTab={initialTab}
        memberCount={workspace._count.members}
        projets={projetsPanel}
        membres={membresPanel}
        suivies={suiviesPanel}
        evenements={evenementsPanel}
        discussions={discussionsPanel}
      />
    </div>
  );
}
