// Preuve de non-régression — confidentialité des vues Discussions & Événements.
//
// Reproduit la fuite colmatée : un membre qui SUIT un projet restreint mais n'y a
// PAS accès (pas dans ProjectAccess, pas créateur, pas OWNER d'espace) ne doit
// voir NI sa discussion NI son fil d'événements — y compris une mention passée.
// Vérifie aussi le contrôle inverse : dès qu'on lui accorde l'accès, il revoit tout.
//
// Script autonome (aucune dépendance de test ajoutée), à la façon des autres
// scripts tsx du dépôt. Sème un scénario ISOLÉ dans un espace jetable, exécute les
// VRAIES fonctions de lecture, assène ses assertions, puis NETTOIE tout (finally).
//
// Usage (base pointée par DATABASE_URL, cf. .env — port 5433 en dev) :
//   npx tsx scripts/verify-access-leak.ts
// Sort en code 0 si tout passe, 1 sinon.

import "dotenv/config";
import { prisma } from "@/lib/prisma";
import { getDiscussionRows } from "@/lib/discussions";
import { getEventFeed, countNewEventGroups } from "@/lib/events";
import { getDictionary } from "@/lib/i18n/server";

let failures = 0;
function check(label: string, ok: boolean) {
  console.log(`${ok ? "✅" : "❌"} ${label}`);
  if (!ok) failures++;
}

async function main() {
  const t = await getDictionary("fr");
  const tag = `leak-${Date.now()}`;
  const pwd = "x".repeat(60); // hash factice : aucune authentification ici

  // --- Semis d'un scénario isolé ------------------------------------------
  const workspace = await prisma.workspace.create({ data: { name: `WS ${tag}` } });

  const owner = await prisma.user.create({
    data: { name: "Owner", email: `owner-${tag}@ex.test`, passwordHash: pwd },
  });
  const outsider = await prisma.user.create({
    data: { name: "Outsider", email: `out-${tag}@ex.test`, passwordHash: pwd },
  });

  await prisma.membership.create({
    data: { userId: owner.id, workspaceId: workspace.id, role: "OWNER" },
  });
  await prisma.membership.create({
    data: { userId: outsider.id, workspaceId: workspace.id, role: "MEMBER" },
  });

  // Projet RESTREINT créé par l'owner (l'outsider n'y a AUCUN accès).
  const project = await prisma.task.create({
    data: {
      title: `Projet secret ${tag}`,
      workspaceId: workspace.id,
      createdById: owner.id,
      visibility: "RESTRICTED",
    },
  });
  // Sous-tâche : l'accès doit se résoudre à la racine (le projet).
  const subtask = await prisma.task.create({
    data: {
      title: `Sous-tâche ${tag}`,
      workspaceId: workspace.id,
      createdById: owner.id,
      visibility: "RESTRICTED",
      parentId: project.id,
    },
  });

  // Une discussion (commentaire) sur le projet + des événements.
  await prisma.comment.create({
    data: { taskId: project.id, authorId: owner.id, body: "Message confidentiel" },
  });
  await prisma.taskActivity.create({
    data: { taskId: project.id, actorId: owner.id, type: "COMMENT_ADDED" },
  });
  await prisma.taskActivity.create({
    data: { taskId: subtask.id, actorId: owner.id, type: "STATUS_CHANGED", fromValue: "TODO", toValue: "DONE" },
  });
  // Mention passée de l'outsider sur le projet (événement qui lui est adressé).
  await prisma.taskActivity.create({
    data: { taskId: project.id, actorId: owner.id, type: "MENTIONED", targetUserId: outsider.id },
  });

  // L'owner suit son projet (dans l'app, le créateur suit automatiquement).
  await prisma.taskFollow.create({
    data: { userId: owner.id, taskId: project.id, following: true },
  });
  // L'outsider SUIT le projet et la sous-tâche (étoile conservée après coup).
  await prisma.taskFollow.create({
    data: { userId: outsider.id, taskId: project.id, following: true },
  });
  await prisma.taskFollow.create({
    data: { userId: outsider.id, taskId: subtask.id, following: true },
  });

  try {
    // === 1. SANS accès : rien ne doit fuiter ==============================
    {
      const discussions = await getDiscussionRows(outsider.id, workspace.id);
      check(
        "Discussions masquées pour le non-membre",
        discussions.length === 0,
      );

      const events = await getEventFeed(outsider.id, null, t, false, 100, workspace.id);
      check(
        "Fil d'événements masqué pour le non-membre (y c. mention)",
        events.length === 0,
      );
    }

    // Compteur de non-lus : la mention + les événements ne doivent pas compter.
    const countBefore = await countNewEventGroups(outsider.id, null);

    // L'owner, lui, voit sa propre discussion (contrôle de cohérence).
    {
      const ownerDisc = await getDiscussionRows(owner.id, workspace.id);
      check("Owner voit sa discussion", ownerDisc.some((d) => d.id === project.id));
    }

    // === 2. AVEC accès : tout redevient visible (contrôle inverse) ========
    await prisma.projectAccess.create({
      data: { taskId: project.id, userId: outsider.id, role: "MEMBER" },
    });

    {
      const discussions = await getDiscussionRows(outsider.id, workspace.id);
      check(
        "Discussion visible une fois l'accès accordé",
        discussions.some((d) => d.id === project.id),
      );

      const events = await getEventFeed(outsider.id, null, t, false, 100, workspace.id);
      const taskIds = new Set(events.map((e) => e.task.id));
      check(
        "Événements du projet visibles une fois l'accès accordé",
        taskIds.has(project.id),
      );
      check(
        "Événements de la sous-tâche visibles (accès hérité de la racine)",
        taskIds.has(subtask.id),
      );
    }

    const countAfter = await countNewEventGroups(outsider.id, null);
    check(
      "Compteur de non-lus augmente seulement après accès accordé",
      countAfter > countBefore,
    );
  } finally {
    // --- Nettoyage : la suppression de l'espace cascade tâches, commentaires,
    // activités, suivis et accès ; on supprime ensuite les utilisateurs.
    await prisma.workspace.delete({ where: { id: workspace.id } });
    await prisma.user.deleteMany({ where: { id: { in: [owner.id, outsider.id] } } });
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
    if (failures > 0) {
      console.error(`\n${failures} assertion(s) en échec.`);
      process.exit(1);
    }
    console.log("\nToutes les assertions passent.");
  })
  .catch(async (err) => {
    console.error(err);
    await prisma.$disconnect();
    process.exit(1);
  });
