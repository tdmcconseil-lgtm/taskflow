-- CreateTable
CREATE TABLE "UserFilterPreference" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "contentType" TEXT NOT NULL,
    "sortKey" TEXT,
    "sortDir" TEXT,
    "showProjects" BOOLEAN,
    "includeOwn" BOOLEAN,
    "ideaFilter" TEXT,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "UserFilterPreference_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "UserFilterPreference_userId_idx" ON "UserFilterPreference"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "UserFilterPreference_userId_contentType_key" ON "UserFilterPreference"("userId", "contentType");

-- AddForeignKey
ALTER TABLE "UserFilterPreference" ADD CONSTRAINT "UserFilterPreference_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
