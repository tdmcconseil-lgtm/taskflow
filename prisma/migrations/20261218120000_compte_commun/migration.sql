-- Compte commun getRIDA (connexion unique sur compte.getrida.com, OpenID Connect).
-- accountSub : identifiant du compte commun (claim « sub »), unique.
-- passwordHash : vide pour les comptes créés par le compte commun.

-- AlterTable
ALTER TABLE "User" ADD COLUMN     "accountSub" TEXT,
ALTER COLUMN "passwordHash" SET DEFAULT '';

-- CreateIndex
CREATE UNIQUE INDEX "User_accountSub_key" ON "User"("accountSub");
