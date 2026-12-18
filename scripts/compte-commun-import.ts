// Reprise des comptes getRIDA dans le compte commun (compte.getrida.com).
// Outil du SUPERADMIN, à lancer une fois avant d'activer ACCOUNT_ISSUER.
//
// Usage (sur le serveur) :
//   docker compose -f docker-compose.prod.yml exec \
//     -e COMPTE_URL=https://compte.getrida.com -e OAUTH_ADMIN_SECRET=<celui de Ma Copro> \
//     app npx tsx scripts/compte-commun-import.ts [--dry-run]
//
// Pour chaque utilisateur getRIDA pas encore rattaché (accountSub vide) :
//  - adresse inconnue du compte commun → compte créé avec le MÊME mot de passe (empreinte
//    argon2id reprise telle quelle) et rattaché tout de suite. À sa première connexion, la
//    personne confirme son adresse une fois (lien reçu par email) ;
//  - adresse déjà connue (ex. compte Ma Copro) → rien n'est modifié : le rattachement se fait
//    à la première connexion, par l'adresse vérifiée, avec le mot de passe du compte commun.
// Relançable sans risque : les comptes déjà rattachés sont ignorés.

import "dotenv/config";
import { prisma } from "@/lib/prisma";

type Result = { email: string; status: "created" | "existing" | "invalid"; sub?: string };

const dryRun = process.argv.includes("--dry-run");
const base = (process.env.COMPTE_URL ?? "").replace(/\/+$/, "");
const secret = process.env.OAUTH_ADMIN_SECRET ?? "";

async function main() {
  if (!base || !secret) {
    console.error("COMPTE_URL et OAUTH_ADMIN_SECRET sont obligatoires.");
    process.exit(1);
  }
  const users = await prisma.user.findMany({
    where: { accountSub: null },
    select: { id: true, email: true, firstName: true, lastName: true, passwordHash: true },
    orderBy: { createdAt: "asc" },
  });
  console.log(`${users.length} compte(s) getRIDA à reprendre${dryRun ? " (essai à blanc)" : ""}.`);

  const counts = { created: 0, existing: 0, invalid: 0 };
  for (let i = 0; i < users.length; i += 200) {
    const batch = users.slice(i, i + 200);
    const res = await fetch(`${base}/api/admin/import-accounts`, {
      method: "POST",
      redirect: "manual",
      headers: { "content-type": "application/json", authorization: `Bearer ${secret}` },
      body: JSON.stringify({
        dryRun,
        accounts: batch.map((u) => ({
          email: u.email,
          firstName: u.firstName,
          lastName: u.lastName,
          passwordHash: u.passwordHash,
        })),
      }),
    });
    if (!res.ok) {
      console.error(`Échec (${res.status}) :`, await res.text());
      process.exit(1);
    }
    const { results } = (await res.json()) as { results: Result[] };
    for (const r of results) {
      counts[r.status]++;
      if (r.status === "existing") console.log(`  déjà dans le compte commun (rattaché à la 1re connexion) : ${r.email}`);
      if (r.status === "invalid") console.log(`  adresse invalide, ignorée : ${r.email}`);
      if (r.status === "created" && r.sub && !dryRun) {
        await prisma.user.updateMany({ where: { email: r.email, accountSub: null }, data: { accountSub: r.sub } });
      }
    }
  }
  console.log(`Créés : ${counts.created} · déjà présents : ${counts.existing} · invalides : ${counts.invalid}`);
  await prisma.$disconnect();
}

main().catch(async (e) => {
  console.error(e);
  await prisma.$disconnect();
  process.exit(1);
});
