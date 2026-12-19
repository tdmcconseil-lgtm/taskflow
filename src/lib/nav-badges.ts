import "server-only";
import { prisma } from "@/lib/prisma";
import { countNewEventGroups } from "@/lib/events";

/**
 * Pastilles du menu de getRIDA : discussions non lues (parmi les tâches encore suivies)
 * et événements nouveaux depuis la dernière consultation. Leur somme est aussi affichée
 * sur la page « Compte getRIDA » (compte.getrida.com), à côté de l'appli.
 */
export async function navBadgeCounts(
  userId: string,
  eventsReadAt: Date | null,
): Promise<{ discussions: number; events: number }> {
  const follows = await prisma.taskFollow.findMany({
    where: { userId, following: true },
    select: {
      lastReadAt: true,
      task: {
        select: {
          comments: { orderBy: { createdAt: "desc" }, take: 1, select: { createdAt: true } },
        },
      },
    },
  });
  const discussions = follows.filter((f) => {
    const last = f.task.comments[0]?.createdAt;
    return !!last && (!f.lastReadAt || last > f.lastReadAt);
  }).length;
  const events = await countNewEventGroups(userId, eventsReadAt);
  return { discussions, events };
}
