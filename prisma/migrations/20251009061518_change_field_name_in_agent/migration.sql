/*
  Warnings:

  - You are about to drop the column `facebookUrl` on the `agents` table. All the data in the column will be lost.
  - Added the required column `urls` to the `agents` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "public"."agents" DROP COLUMN "facebookUrl",
ADD COLUMN     "urls" JSONB NOT NULL;
