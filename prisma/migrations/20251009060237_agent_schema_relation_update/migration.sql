/*
  Warnings:

  - A unique constraint covering the columns `[userId]` on the table `agents` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `createdById` to the `agents` table without a default value. This is not possible if the table is not empty.
  - Changed the type of `facebookUrl` on the `agents` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- AlterTable
ALTER TABLE "public"."agents" ADD COLUMN     "createdById" TEXT NOT NULL,
DROP COLUMN "facebookUrl",
ADD COLUMN     "facebookUrl" JSONB NOT NULL;

-- AlterTable
ALTER TABLE "public"."user" ADD COLUMN     "isAgent" BOOLEAN NOT NULL DEFAULT false;

-- CreateIndex
CREATE UNIQUE INDEX "agents_userId_key" ON "public"."agents"("userId");

-- AddForeignKey
ALTER TABLE "public"."agents" ADD CONSTRAINT "agents_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES "public"."user"("id") ON DELETE CASCADE ON UPDATE CASCADE;
