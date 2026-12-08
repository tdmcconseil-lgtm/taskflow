-- Partage externe d'un document par lien public (fichiers FILE uniquement).
-- shareToken : code aléatoire ~256 bits (base64url) stocké en clair, @unique,
-- mis à null quand le partage est coupé ou régénéré (révocation immédiate).

-- AlterTable
ALTER TABLE "Document" ADD COLUMN     "shareEnabled" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "shareToken" TEXT,
ADD COLUMN     "sharedAt" TIMESTAMP(3),
ADD COLUMN     "sharedById" TEXT;

-- CreateIndex
CREATE UNIQUE INDEX "Document_shareToken_key" ON "Document"("shareToken");

-- AddForeignKey
ALTER TABLE "Document" ADD CONSTRAINT "Document_sharedById_fkey" FOREIGN KEY ("sharedById") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;
