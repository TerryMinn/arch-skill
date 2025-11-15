/*
  Warnings:

  - You are about to drop the column `areaType` on the `Properties` table. All the data in the column will be lost.
  - Added the required column `advertiser` to the `Properties` table without a default value. This is not possible if the table is not empty.
  - Added the required column `length` to the `Properties` table without a default value. This is not possible if the table is not empty.
  - Added the required column `width` to the `Properties` table without a default value. This is not possible if the table is not empty.
  - Changed the type of `priceRange` on the `PropertyPrices` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- CreateEnum
CREATE TYPE "public"."Advertiser" AS ENUM ('OWNER', 'AGENT');

-- CreateEnum
CREATE TYPE "public"."PropertyStatus" AS ENUM ('APPROVED', 'PENDING', 'REJECTED');

-- CreateEnum
CREATE TYPE "public"."HostelType" AS ENUM ('MALE', 'FEMALE', 'MARRIED', 'ALL');

-- CreateEnum
CREATE TYPE "public"."PropertyOrderType" AS ENUM ('RENT', 'SALE');

-- CreateEnum
CREATE TYPE "public"."PaymentPlanType" AS ENUM ('NORMAL', 'PREMIUM');

-- CreateEnum
CREATE TYPE "public"."AgentApprovalStatus" AS ENUM ('APPROVED', 'PENDING', 'REJECTED');

-- DropIndex
DROP INDEX "public"."Properties_areaType_idx";

-- AlterTable
ALTER TABLE "public"."Properties" DROP COLUMN "areaType",
ADD COLUMN     "advertiser" "public"."Advertiser" NOT NULL,
ADD COLUMN     "hostelType" "public"."HostelType",
ADD COLUMN     "length" DOUBLE PRECISION NOT NULL,
ADD COLUMN     "status" "public"."PropertyStatus" NOT NULL DEFAULT 'PENDING',
ADD COLUMN     "type" "public"."PropertyOrderType" NOT NULL DEFAULT 'SALE',
ADD COLUMN     "width" DOUBLE PRECISION NOT NULL,
ALTER COLUMN "nearByPlace" DROP NOT NULL;

-- AlterTable
ALTER TABLE "public"."PropertyPrices" DROP COLUMN "priceRange",
ADD COLUMN     "priceRange" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "public"."agents" ADD COLUMN     "approvalStatus" "public"."AgentApprovalStatus" NOT NULL DEFAULT 'PENDING',
ADD COLUMN     "companyLogo" TEXT,
ALTER COLUMN "companyName" DROP NOT NULL;

-- DropEnum
DROP TYPE "public"."AreaType";

-- DropEnum
DROP TYPE "public"."PriceRange";

-- CreateTable
CREATE TABLE "public"."comments" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "propertyId" TEXT NOT NULL,
    "content" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "isNew" BOOLEAN NOT NULL DEFAULT true,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "comments_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."saved_properties" (
    "id" TEXT NOT NULL,
    "saveUserId" TEXT NOT NULL,
    "propertyId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "saved_properties_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."transactions" (
    "id" TEXT NOT NULL,
    "createdBy" TEXT NOT NULL,
    "amount" BIGINT NOT NULL,
    "transactionId" TEXT NOT NULL,
    "phoneNumber" TEXT NOT NULL,
    "customerName" TEXT NOT NULL,
    "documentUrl" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "paymentSystemId" TEXT NOT NULL,

    CONSTRAINT "transactions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."property_transacations" (
    "id" TEXT NOT NULL,
    "propertyId" TEXT NOT NULL,
    "plan" "public"."PaymentPlanType" NOT NULL,
    "transactionId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "property_transacations_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."PaymentSystem" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "qr" TEXT NOT NULL,
    "accountNumber" TEXT NOT NULL,
    "createdById" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "PaymentSystem_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "comments_userId_idx" ON "public"."comments"("userId");

-- CreateIndex
CREATE INDEX "comments_propertyId_idx" ON "public"."comments"("propertyId");

-- CreateIndex
CREATE INDEX "saved_properties_saveUserId_idx" ON "public"."saved_properties"("saveUserId");

-- CreateIndex
CREATE INDEX "saved_properties_propertyId_idx" ON "public"."saved_properties"("propertyId");

-- CreateIndex
CREATE INDEX "transactions_createdBy_idx" ON "public"."transactions"("createdBy");

-- CreateIndex
CREATE UNIQUE INDEX "property_transacations_propertyId_key" ON "public"."property_transacations"("propertyId");

-- CreateIndex
CREATE UNIQUE INDEX "property_transacations_transactionId_key" ON "public"."property_transacations"("transactionId");

-- CreateIndex
CREATE INDEX "property_transacations_propertyId_idx" ON "public"."property_transacations"("propertyId");

-- CreateIndex
CREATE INDEX "PropertyPrices_priceRange_idx" ON "public"."PropertyPrices"("priceRange");

-- AddForeignKey
ALTER TABLE "public"."comments" ADD CONSTRAINT "comments_userId_fkey" FOREIGN KEY ("userId") REFERENCES "public"."user"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."comments" ADD CONSTRAINT "comments_propertyId_fkey" FOREIGN KEY ("propertyId") REFERENCES "public"."Properties"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."saved_properties" ADD CONSTRAINT "saved_properties_propertyId_fkey" FOREIGN KEY ("propertyId") REFERENCES "public"."Properties"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."saved_properties" ADD CONSTRAINT "saved_properties_saveUserId_fkey" FOREIGN KEY ("saveUserId") REFERENCES "public"."user"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."transactions" ADD CONSTRAINT "transactions_createdBy_fkey" FOREIGN KEY ("createdBy") REFERENCES "public"."user"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."transactions" ADD CONSTRAINT "transactions_paymentSystemId_fkey" FOREIGN KEY ("paymentSystemId") REFERENCES "public"."PaymentSystem"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."property_transacations" ADD CONSTRAINT "property_transacations_propertyId_fkey" FOREIGN KEY ("propertyId") REFERENCES "public"."Properties"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."property_transacations" ADD CONSTRAINT "property_transacations_transactionId_fkey" FOREIGN KEY ("transactionId") REFERENCES "public"."transactions"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."PaymentSystem" ADD CONSTRAINT "PaymentSystem_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES "public"."user"("id") ON DELETE CASCADE ON UPDATE CASCADE;
