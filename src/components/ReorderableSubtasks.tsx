"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { PriorityBadge } from "@/components/badges";
import { TypeIcon } from "@/components/TypeIcon";
import { EyeIcon } from "@/components/EyeIcon";
import { UserAvatar } from "@/components/UserAvatar";
import { TaskControls } from "@/components/TaskControls";
import { DescriptionPreview } from "@/components/DescriptionPreview";
import { reorderTasks } from "@/lib/actions/tasks";
import { useT } from "@/lib/i18n/context";
import type { AssigneeInfo } from "@/lib/task-tree";
import type { TaskStatus, TaskPriority } from "@/generated/prisma/client";

export type SubtaskItem = {
  id: string;
  title: string;
  description: string | null;
  status: TaskStatus;
  priority: TaskPriority;
  assignee: AssigneeInfo | null;
  due: string | null;
  overdue: boolean;
  childCount: number;
  attachmentCount: number;
  followed: boolean;
};

export function ReorderableSubtasks({
  parentId,
  workspaceId,
  items,
}: {
  // Fratrie réordonnée : une tâche (sous-tâches) ou null (projets racine de l'espace).
  parentId: string | null;
  workspaceId: string;
  items: SubtaskItem[];
}) {
  const dict = useT();
  const isProject = parentId === null;
  const [order, setOrder] = useState<SubtaskItem[]>(items);
  const [dragId, setDragId] = useState<string | null>(null);
  const orderRef = useRef<string[]>(items.map((i) => i.id));

  // Resynchronise si la composition de la liste change (ajout / suppression).
  const membership = items.map((i) => i.id).slice().sort().join(",");
  useEffect(() => {
    setOrder(items);
    orderRef.current = items.map((i) => i.id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [membership]);

  useEffect(() => {
    orderRef.current = order.map((i) => i.id);
  }, [order]);

  function onEnter(overId: string) {
    if (!dragId || dragId === overId) return;
    setOrder((prev) => {
      const from = prev.findIndex((x) => x.id === dragId);
      const to = prev.findIndex((x) => x.id === overId);
      if (from < 0 || to < 0) return prev;
      const copy = prev.slice();
      const [moved] = copy.splice(from, 1);
      copy.splice(to, 0, moved);
      return copy;
    });
  }

  function onDrop() {
    if (dragId) reorderTasks(parentId, orderRef.current, workspaceId);
    setDragId(null);
  }

  return (
    <ul className="divide-y divide-zinc-200 overflow-hidden rounded-xl border border-zinc-200 dark:divide-zinc-800 dark:border-zinc-800">
      {order.map((t) => {
        const done = t.status === "DONE";
        return (
          <li
            key={t.id}
            onDragEnter={() => onEnter(t.id)}
            onDragOver={(e) => e.preventDefault()}
            className={`flex items-center gap-2 p-3 ${
              done ? "bg-zinc-50 dark:bg-zinc-800/40" : "bg-white dark:bg-zinc-900"
            } ${dragId === t.id ? "opacity-40" : ""}`}
          >
            <span
              draggable
              onDragStart={() => setDragId(t.id)}
              onDragEnd={onDrop}
              title={dict.task.dragToReorder}
              className="shrink-0 cursor-grab select-none px-1 text-zinc-300 active:cursor-grabbing dark:text-zinc-600"
            >
              ⠿
            </span>

            <div className="min-w-0 flex-1">
              <div className="flex min-w-0 items-center gap-1.5">
                <TypeIcon
                  isProject={isProject}
                  label={isProject ? dict.task.prefixProject : dict.task.prefixTask}
                />
                <Link
                  href={`/app/tasks/${t.id}`}
                  draggable={false}
                  className={`truncate font-medium hover:underline ${done ? "text-zinc-400 dark:text-zinc-600" : ""}`}
                >
                  {t.title}
                </Link>
                {t.followed && (
                  <span
                    className="shrink-0 text-indigo-600 dark:text-indigo-400"
                    title={dict.task.subscribed}
                    aria-label={dict.task.subscribed}
                  >
                    <EyeIcon className="h-[18px] w-[18px]" />
                  </span>
                )}
              </div>
              {/* Aperçu de description : 1re ligne par défaut (hauteur uniforme),
                  dépliable via « afficher plus » si le texte dépasse une ligne. */}
              <DescriptionPreview
                description={t.description}
                className={done ? "text-zinc-400 dark:text-zinc-600" : "text-zinc-500 dark:text-zinc-400"}
              />
              <div
                className={`mt-1 flex flex-wrap items-center gap-2 text-xs ${
                  done ? "text-zinc-400 dark:text-zinc-600" : "text-zinc-500 dark:text-zinc-400"
                }`}
              >
                {t.assignee ? (
                  <span className="inline-flex items-center gap-1">
                    <UserAvatar user={t.assignee} className="h-4 w-4" />
                    {t.assignee.name}
                  </span>
                ) : (
                  <span>{dict.task.unassigned}</span>
                )}
                {t.due && (
                  <span className={t.overdue ? "font-medium text-red-600 dark:text-red-400" : ""}>
                    📅 {t.due}
                  </span>
                )}
                {t.attachmentCount > 0 && (
                  <span title={dict.task.attachments}>📎 {t.attachmentCount}</span>
                )}
                {t.childCount > 0 && (
                  <span>
                    {t.childCount}{" "}
                    {t.childCount > 1 ? dict.task.subtasksWord : dict.task.subtaskWord}
                  </span>
                )}
              </div>
            </div>

            <div className="flex items-center gap-1">
              <PriorityBadge priority={t.priority} />
              <Link
                href={`/app/tasks/new?parent=${t.id}`}
                draggable={false}
                title={dict.task.addSubtask}
                className="rounded-md px-2 py-1 text-sm text-zinc-400 dark:text-zinc-500 hover:bg-zinc-100 hover:text-indigo-600 dark:hover:bg-zinc-800"
              >
                +
              </Link>
              <TaskControls taskId={t.id} status={t.status} />
            </div>
          </li>
        );
      })}
    </ul>
  );
}
