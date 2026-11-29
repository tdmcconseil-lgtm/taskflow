import Link from "next/link";
import { ButtonLink } from "@/components/Button";
import { notFound } from "next/navigation";
import { requireUser, getMembership } from "@/lib/auth/dal";
import { canAccessTask, getRootProject, canManageProject } from "@/lib/access";
import { getDictionary, getLocale } from "@/lib/i18n/server";
import { prisma } from "@/lib/prisma";
import { linkify } from "@/lib/linkify";
import { PriorityBadge } from "@/components/badges";
import { StatusSelect } from "@/components/StatusSelect";
import { DeleteTaskButton } from "@/components/DeleteTaskButton";
import { TaskTabs } from "@/components/TaskTabs";
import { ScrollToTarget } from "@/components/ScrollToTarget";
import { TaskFollowers } from "@/components/TaskFollowers";
import { DescriptionReveal } from "@/components/DescriptionReveal";
import { HintBubble } from "@/components/HintBubble";
import { TaskForm } from "@/components/TaskForm";
import { TaskCollection } from "@/components/TaskCollection";
import { TypeIcon } from "@/components/TypeIcon";
import { UserAvatar } from "@/components/UserAvatar";
import { CommentBox } from "@/components/CommentBox";
import { EditableComment } from "@/components/EditableComment";
import { ActivityFeed } from "@/components/ActivityFeed";
import { TaskDocuments } from "@/components/TaskDocuments";
import { TaskDecisions } from "@/components/TaskDecisions";
import { updateTask } from "@/lib/actions/tasks";
import { toggleFollow } from "@/lib/actions/discussion";
import { buildTaskIndex, toAssigneeInfo, type RawTask, ASSIGNEE_SELECT } from "@/lib/task-tree";
import { getUserOrder } from "@/lib/task-order";
import { getTaskView, getTaskTab, getStructureDepth, parseTaskTab } from "@/lib/view";
import { formatDate, isOverdue } from "@/lib/labels";
import { cardClass } from "@/components/ui";

export default async function TaskDetailPage({
  params,
  searchParams,
}: PageProps<"/app/tasks/[taskId]">) {
  const user = await requireUser();
  const t = await getDictionary();
  const locale = await getLocale();
  const { taskId } = await params;
  const sp = await searchParams;
  const editing = sp.edit === "1";
  const view = await getTaskView();
  const structureDepth = await getStructureDepth();
  // Onglet : priorité au paramètre d'URL (depuis le flux d'événements), sinon la
  // préférence conservée en cookie. `target` cible un élément exact à surligner.
  const initialTab =
    parseTaskTab(typeof sp.tab === "string" ? sp.tab : undefined) ?? (await getTaskTab());
  const target = typeof sp.target === "string" ? sp.target : undefined;

  const task = await prisma.task.findUnique({
    where: { id: taskId },
    select: {
      id: true,
      title: true,
      description: true,
      status: true,
      priority: true,
      dueDate: true,
      parentId: true,
      assigneeId: true,
      workspaceId: true,
      assignee: { select: ASSIGNEE_SELECT },
      comments: {
        orderBy: { createdAt: "desc" },
        select: {
          id: true,
          body: true,
          createdAt: true,
          editedAt: true,
          authorId: true,
          author: { select: { name: true } },
        },
      },
      followers: { where: { userId: user.id }, select: { following: true, lastReadAt: true } },
    },
  });
  if (!task) notFound();
  if (!(await getMembership(user.id, task.workspaceId))) notFound();
  if (!(await canAccessTask(user.id, task.id))) notFound();

  const isFollowing = task.followers[0]?.following === true;
  // Messages non lus du chat (seulement si l'on suit la tâche) — affichés sur
  // l'onglet tant qu'il n'est pas ouvert.
  const lastReadAt = task.followers[0]?.lastReadAt ?? null;
  const chatUnread = isFollowing
    ? task.comments.filter((c) => !lastReadAt || c.createdAt > lastReadAt).length
    : 0;

  const [workspace, allTasks, followerRows, activities, docLinks, poolDocs, ownDecisions] = await Promise.all([
    prisma.workspace.findUnique({
      where: { id: task.workspaceId },
      select: {
        id: true,
        name: true,
        members: {
          orderBy: { createdAt: "asc" },
          select: { user: { select: { id: true, name: true } } },
        },
      },
    }),
    prisma.task.findMany({
      where: { workspaceId: task.workspaceId },
      orderBy: [{ position: "asc" }, { createdAt: "asc" }],
      select: {
        id: true,
        title: true,
        description: true,
        status: true,
        priority: true,
        dueDate: true,
        parentId: true,
        assignee: { select: ASSIGNEE_SELECT },
        _count: { select: { documentLinks: true } },
      },
    }),
    prisma.taskFollow.findMany({
      where: { taskId: task.id, following: true },
      orderBy: { createdAt: "asc" },
      select: { user: { select: ASSIGNEE_SELECT } },
    }),
    prisma.taskActivity.findMany({
      where: { taskId: task.id },
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        type: true,
        fromValue: true,
        toValue: true,
        targetName: true,
        createdAt: true,
        actor: { select: ASSIGNEE_SELECT },
      },
    }),
    prisma.documentLink.findMany({
      where: { taskId: task.id },
      orderBy: { createdAt: "desc" },
      select: { document: { select: { id: true, name: true, kind: true, fileName: true, url: true } } },
    }),
    task.parentId === null
      ? prisma.document.findMany({
          where: { projectTaskId: task.id },
          orderBy: { createdAt: "desc" },
          select: { id: true, name: true, kind: true, fileName: true, url: true },
        })
      : Promise.resolve(
          [] as {
            id: string;
            name: string;
            kind: "FILE" | "LINK";
            fileName: string | null;
            url: string | null;
          }[],
        ),
    prisma.decision.findMany({
      where: { taskId: task.id },
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        content: true,
        isProjectDecision: true,
        createdAt: true,
        createdBy: { select: { name: true } },
        document: { select: { id: true, name: true } },
      },
    }),
  ]);
  if (!workspace) notFound();

  const linkedDocs = docLinks.map((l) => l.document);

  const rawTasks: RawTask[] = allTasks.map((t) => ({
    ...t,
    attachmentCount: t._count.documentLinks,
  }));
  // Ordre d'affichage personnel de l'utilisateur (sous-tâches de chaque niveau).
  const userOrder = await getUserOrder(user.id, allTasks.map((rt) => rt.id));
  const { byId } = buildTaskIndex(rawTasks, userOrder);
  const children = byId.get(task.id)?.children ?? [];

  // Sous-tâches directes que l'utilisateur courant suit (pour l'œil 👁).
  const childIds = children.map((c) => c.id);
  const myChildFollows =
    childIds.length > 0
      ? await prisma.taskFollow.findMany({
          where: { userId: user.id, following: true, taskId: { in: childIds } },
          select: { taskId: true },
        })
      : [];
  const followedChildIds = new Set(myChildFollows.map((f) => f.taskId));

  // Fil d'Ariane : espace › ancêtres › tâche courante.
  const rawById = new Map(allTasks.map((t) => [t.id, t]));
  const ancestors: { id: string; title: string }[] = [];
  let cursor = task.parentId;
  while (cursor) {
    const a = rawById.get(cursor);
    if (!a) break;
    ancestors.unshift({ id: a.id, title: a.title });
    cursor = a.parentId;
  }

  const detailHref = `/app/tasks/${task.id}`;
  const members = workspace.members.map((m) => m.user);
  const nameById = Object.fromEntries(members.map((m) => [m.id, m.name]));

  // Documents du projet (tâche racine) — proposés dans le chat via « $ » et
  // utilisés pour afficher les références de document dans les messages.
  const rootId = ancestors[0]?.id ?? task.id;
  const projectDocs = await prisma.document.findMany({
    where: { projectTaskId: rootId },
    orderBy: { createdAt: "desc" },
    select: { id: true, name: true },
  });
  const docNameById = Object.fromEntries(
    [...projectDocs, ...linkedDocs].map((d) => [d.id, d.name]),
  );

  // Suiveurs de la tâche (onglet « Suivie par ») + membres pouvant être ajoutés.
  const followerList = followerRows.map((f) => toAssigneeInfo(f.user)!);
  const followerCount = followerList.length;
  const followerIds = new Set(followerList.map((f) => f.id));
  const followerCandidates = members.filter((m) => !followerIds.has(m.id));

  // Un cran au-dessus de la tâche courante : sous-tâche → tâche parente ;
  // projet racine → l'espace. Toujours défini (au minimum l'espace).
  const upHref = task.parentId
    ? `/app/tasks/${task.parentId}`
    : `/app/workspaces/${task.workspaceId}`;

  const breadcrumb = (
    <nav className="flex min-w-0 items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400">
      {/* Chemin : UNE seule ligne, jamais de wrap ; les libellés trop longs
          s'abrègent en « … » (le conteneur masque le débordement). */}
      <div className="flex min-w-0 flex-1 items-center gap-1 overflow-hidden whitespace-nowrap">
        <Link
          href={`/app/workspaces/${workspace.id}`}
          className="min-w-0 shrink truncate hover:underline"
        >
          {workspace.name}
        </Link>
        {ancestors.map((a) => (
          <span key={a.id} className="flex min-w-0 shrink items-center gap-1">
            <span className="shrink-0 text-zinc-300 dark:text-zinc-600">›</span>
            <Link href={`/app/tasks/${a.id}`} className="min-w-0 truncate hover:underline">
              {a.title}
            </Link>
          </span>
        ))}
        <span className="shrink-0 text-zinc-300 dark:text-zinc-600">›</span>
        <span className="min-w-0 shrink truncate text-zinc-700 dark:text-zinc-300">
          {task.title}
        </span>
      </div>
      {/* Contrôle « Remonter » seul (flèche + mot), en fin de fil, toujours
          visible : navigue d'un cran au-dessus. */}
      <Link
        href={upHref}
        title={t.task.goUp}
        aria-label={t.task.goUp}
        className="inline-flex shrink-0 items-center gap-1 text-indigo-600 hover:underline dark:text-indigo-400"
      >
        <span aria-hidden>↑</span>
        <span>{t.task.goUp}</span>
      </Link>
    </nav>
  );

  // --- Mode édition ---
  if (editing) {
    return (
      <div className="mx-auto max-w-2xl space-y-6">
        {breadcrumb}
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-semibold tracking-tight">{t.task.edit}</h1>
          <Link href={detailHref} className="text-sm text-zinc-500 dark:text-zinc-400 hover:underline">
            {t.task.cancel}
          </Link>
        </div>
        <div className={cardClass}>
          <TaskForm
            action={updateTask}
            members={members}
            hidden={{ taskId: task.id }}
            defaults={{
              title: task.title,
              description: task.description ?? undefined,
              assigneeId: task.assigneeId ?? undefined,
              priority: task.priority,
              dueDate: task.dueDate ? task.dueDate.toISOString().slice(0, 10) : undefined,
            }}
            submitLabel={t.task.save}
          />
        </div>

        <div className="flex items-center justify-between border-t border-zinc-200 pt-4 dark:border-zinc-800">
          <span className="text-sm text-zinc-500 dark:text-zinc-400">{t.task.deleteHint}</span>
          <DeleteTaskButton taskId={task.id} />
        </div>
      </div>
    );
  }

  // --- Mode lecture ---
  const overdue = isOverdue(task.dueDate) && task.status !== "DONE";
  const isTopLevel = task.parentId === null;
  // Projet (tâche racine) : qui peut gérer ses membres (OWNER / admin de projet) ?
  // Sert aussi de garde pour la promotion d'une tâche de 1er niveau en projet,
  // déclenchée depuis le bouton « Remonter » de l'éditeur de hiérarchie (le
  // projet racine affiché ici EST le projet source de ses tâches de 1er niveau).
  const projectRoot = isTopLevel ? await getRootProject(task.id) : null;
  const canManageMembers = projectRoot ? await canManageProject(user.id, projectRoot) : false;

  // Décisions propres à la tâche.
  const decisionItems = ownDecisions.map((d) => ({
    id: d.id,
    content: d.content,
    isProjectDecision: d.isProjectDecision,
    createdAt: d.createdAt,
    authorName: d.createdBy.name,
    document: d.document,
  }));

  // Remontée « décision projet » : sur la tâche racine, les décisions marquées
  // de tout le projet (racine + descendants).
  let projectDecisionItems: ((typeof decisionItems)[number] & {
    taskId: string;
    taskTitle: string;
  })[] = [];
  if (isTopLevel) {
    const projectTaskIds: string[] = [];
    const collect = (id: string) => {
      projectTaskIds.push(id);
      for (const c of byId.get(id)?.children ?? []) collect(c.id);
    };
    collect(task.id);
    const rows = await prisma.decision.findMany({
      where: { taskId: { in: projectTaskIds }, isProjectDecision: true },
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        content: true,
        isProjectDecision: true,
        createdAt: true,
        taskId: true,
        task: { select: { title: true } },
        createdBy: { select: { name: true } },
        document: { select: { id: true, name: true } },
      },
    });
    projectDecisionItems = rows.map((d) => ({
      id: d.id,
      content: d.content,
      isProjectDecision: d.isProjectDecision,
      createdAt: d.createdAt,
      authorName: d.createdBy.name,
      document: d.document,
      taskId: d.taskId,
      taskTitle: d.task.title,
    }));
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      {breadcrumb}

      {/* Encadré d'en-tête : titre, suivi, statut, Modifier et données */}
      <div className="space-y-5 rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <h1
            className={`flex items-center gap-2 text-2xl font-semibold tracking-tight ${
              task.status === "DONE" ? "text-zinc-400 dark:text-zinc-500 line-through" : ""
            }`}
          >
            <TypeIcon
              isProject={task.parentId === null}
              label={task.parentId === null ? t.task.prefixProject : t.task.prefixTask}
              className="h-5 w-5"
            />
            {task.title}
          </h1>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <form action={toggleFollow}>
            <input type="hidden" name="taskId" value={task.id} />
            <button
              type="submit"
              title={isFollowing ? t.task.unsubscribeTitle : t.task.subscribeTitle}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-sm font-medium transition ${
                isFollowing
                  ? "border-indigo-300 bg-indigo-50 text-indigo-600 dark:border-indigo-700 dark:bg-indigo-950/40 dark:text-indigo-400"
                  : "border-zinc-300 text-zinc-500 dark:text-zinc-400 hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-800"
              }`}
            >
              <span aria-hidden>👁</span>
              <span>{isFollowing ? t.task.subscribed : t.task.subscribe}</span>
            </button>
          </form>
          <StatusSelect taskId={task.id} status={task.status} />
          {canManageMembers && (
            <ButtonLink href={`/app/tasks/${task.id}/members`} variant="secondary">
              {t.task.projectMembers}
            </ButtonLink>
          )}
          {/* Rattacher ce projet sous un autre projet (le démoter en sous-tâche).
              Réservé à un admin du projet (même garde que « Membres »). */}
          {canManageMembers && (
            <ButtonLink href={`/app/tasks/${task.id}/attach`} variant="secondary">
              {t.task.attachToProject}
            </ButtonLink>
          )}
          <ButtonLink href={`${detailHref}?edit=1`} variant="primary" shortcutKey="e" title={`${t.task.edit} · E`}>
            {t.task.edit}
          </ButtonLink>
        </div>
      </div>

        <DescriptionReveal
          banner={
            <dl className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <dt className="text-xs text-zinc-400 dark:text-zinc-500">
                  {t.task.assignee}
                  <HintBubble anchor="assigner" className="ml-1.5" />
                </dt>
                <dd className="mt-1 text-sm">
                  {task.assignee ? (
                    <span className="inline-flex items-center gap-2">
                      <UserAvatar user={toAssigneeInfo(task.assignee)!} className="h-6 w-6" />
                      {task.assignee.name}
                    </span>
                  ) : (
                    t.task.unassigned
                  )}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-zinc-400 dark:text-zinc-500">
                  {t.task.dueDate}
                  <HintBubble anchor="echeance" className="ml-1.5" />
                </dt>
                <dd
                  className={`mt-1 text-sm ${
                    overdue ? "font-medium text-red-600 dark:text-red-400" : ""
                  }`}
                >
                  {task.dueDate ? formatDate(task.dueDate, locale) : "—"}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-zinc-400 dark:text-zinc-500">
                  {t.task.priority}
                  <HintBubble anchor="priorite" className="ml-1.5" />
                </dt>
                <dd className="mt-1">
                  <PriorityBadge priority={task.priority} />
                </dd>
              </div>
            </dl>
          }
          description={task.description}
          rendered={task.description ? linkify(task.description) : null}
        />
      </div>

      {/* Onglets : Sous-tâches, Documents, Conversation, Suivi, Activité */}
      <ScrollToTarget targetId={target} />
      <TaskTabs
        taskId={task.id}
        initialTab={initialTab}
        chatUnread={chatUnread}
        counts={{
          sous: children.length,
          chat: task.comments.length,
          decisions: decisionItems.length,
          docs: linkedDocs.length + poolDocs.length,
          followers: followerCount,
          activite: activities.length,
        }}
        activity={<ActivityFeed activities={activities} />}
        subtasks={
          <TaskCollection
            roots={children}
            view={view}
            structureDepth={structureDepth}
            toggleBase={detailHref}
            newTaskHref={`/app/tasks/new?parent=${task.id}`}
            newTaskLabel={t.task.newSubtask}
            newHint="sous-tache"
            workspaceId={task.workspaceId}
            reorderScope={{
              parentId: task.id,
              parentTitle: task.title,
              grandParentId: task.parentId,
              grandParentTitle: ancestors[ancestors.length - 1]?.title ?? null,
            }}
            // Sur une tâche racine (projet), « Remonter » sur une tâche de 1er
            // niveau la transforme en projet : réservé à un admin du projet.
            canPromoteToProject={canManageMembers}
            followedIds={followedChildIds}
            emptyLabel={isTopLevel ? t.task.noTasksInProject : t.task.noSubtasks}
          />
        }
        documents={
          <TaskDocuments
            taskId={task.id}
            isTopLevel={isTopLevel}
            linked={linkedDocs}
            pool={poolDocs}
          />
        }
        decisions={
          <TaskDecisions
            taskId={task.id}
            isTopLevel={isTopLevel}
            decisions={decisionItems}
            projectDecisions={projectDecisionItems}
          />
        }
        chat={
          <div className="space-y-4">
            <CommentBox
              taskId={task.id}
              members={members}
              taskDocuments={linkedDocs}
              projectDocuments={projectDocs}
            />
            {task.comments.length === 0 ? (
              <p className="text-sm italic text-zinc-400 dark:text-zinc-500">
                {t.task.chatEmpty}
              </p>
            ) : (
              <ul className="space-y-3">
                {task.comments.map((c) => (
                  <EditableComment
                    key={c.id}
                    comment={{
                      id: c.id,
                      body: c.body,
                      createdAt: c.createdAt,
                      editedAt: c.editedAt,
                      authorId: c.authorId,
                      authorName: c.author.name,
                    }}
                    currentUserId={user.id}
                    names={nameById}
                    docs={docNameById}
                    taskId={task.id}
                    members={members}
                    taskDocuments={linkedDocs}
                    projectDocuments={projectDocs}
                  />
                ))}
              </ul>
            )}
          </div>
        }
        followers={
          <TaskFollowers
            taskId={task.id}
            followers={followerList}
            candidates={followerCandidates}
            currentUserId={user.id}
          />
        }
      />
    </div>
  );
}
