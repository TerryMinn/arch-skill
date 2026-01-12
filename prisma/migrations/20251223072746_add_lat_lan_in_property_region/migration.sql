/*
  Warnings:

  - Added the required column `createdById` to the `property_types` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "Properties" DROP CONSTRAINT "Properties_propertyPriceId_fkey";

-- DropForeignKey
ALTER TABLE "Properties" DROP CONSTRAINT "Properties_propertyRegionId_fkey";

-- DropForeignKey
ALTER TABLE "Properties" DROP CONSTRAINT "Properties_propertyTypeId_fkey";

-- DropForeignKey
ALTER TABLE "PropertyImages" DROP CONSTRAINT "PropertyImages_propertyId_fkey";

-- DropForeignKey
ALTER TABLE "PropertyPrices" DROP CONSTRAINT "PropertyPrices_paymentPlanId_fkey";

-- DropForeignKey
ALTER TABLE "PropertyRegions" DROP CONSTRAINT "PropertyRegions_regionId_fkey";

-- DropForeignKey
ALTER TABLE "PropertyRegions" DROP CONSTRAINT "PropertyRegions_townShipId_fkey";

-- DropForeignKey
ALTER TABLE "agent_property_types" DROP CONSTRAINT "agent_property_types_agentId_fkey";

-- DropForeignKey
ALTER TABLE "agent_property_types" DROP CONSTRAINT "agent_property_types_propertyTypeId_fkey";

-- DropForeignKey
ALTER TABLE "agent_regions" DROP CONSTRAINT "agent_regions_agentId_fkey";

-- DropForeignKey
ALTER TABLE "agent_regions" DROP CONSTRAINT "agent_regions_regionId_fkey";

-- DropForeignKey
ALTER TABLE "comments" DROP CONSTRAINT "comments_propertyId_fkey";

-- DropForeignKey
ALTER TABLE "comments" DROP CONSTRAINT "comments_userId_fkey";

-- DropForeignKey
ALTER TABLE "property_transacations" DROP CONSTRAINT "property_transacations_propertyId_fkey";

-- DropForeignKey
ALTER TABLE "property_transacations" DROP CONSTRAINT "property_transacations_transactionId_fkey";

-- DropForeignKey
ALTER TABLE "regions" DROP CONSTRAINT "regions_parentId_fkey";

-- DropForeignKey
ALTER TABLE "saved_properties" DROP CONSTRAINT "saved_properties_propertyId_fkey";

-- DropForeignKey
ALTER TABLE "saved_properties" DROP CONSTRAINT "saved_properties_saveUserId_fkey";

-- DropForeignKey
ALTER TABLE "transactions" DROP CONSTRAINT "transactions_createdBy_fkey";

-- DropForeignKey
ALTER TABLE "transactions" DROP CONSTRAINT "transactions_paymentSystemId_fkey";

-- AlterTable
ALTER TABLE "PropertyRegions" ADD COLUMN     "latitude" DOUBLE PRECISION,
ADD COLUMN     "longitude" DOUBLE PRECISION,
ALTER COLUMN "googleMapUrl" DROP NOT NULL;

-- AlterTable
ALTER TABLE "property_types" ADD COLUMN     "createdById" TEXT NOT NULL;

-- AddForeignKey
ALTER TABLE "property_types" ADD CONSTRAINT "property_types_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "regions" ADD CONSTRAINT "regions_parentId_fkey" FOREIGN KEY ("parentId") REFERENCES "regions"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "agent_regions" ADD CONSTRAINT "agent_regions_agentId_fkey" FOREIGN KEY ("agentId") REFERENCES "agents"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "agent_regions" ADD CONSTRAINT "agent_regions_regionId_fkey" FOREIGN KEY ("regionId") REFERENCES "regions"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "agent_property_types" ADD CONSTRAINT "agent_property_types_agentId_fkey" FOREIGN KEY ("agentId") REFERENCES "agents"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "agent_property_types" ADD CONSTRAINT "agent_property_types_propertyTypeId_fkey" FOREIGN KEY ("propertyTypeId") REFERENCES "property_types"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PropertyRegions" ADD CONSTRAINT "PropertyRegions_regionId_fkey" FOREIGN KEY ("regionId") REFERENCES "regions"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PropertyRegions" ADD CONSTRAINT "PropertyRegions_townShipId_fkey" FOREIGN KEY ("townShipId") REFERENCES "regions"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PropertyPrices" ADD CONSTRAINT "PropertyPrices_paymentPlanId_fkey" FOREIGN KEY ("paymentPlanId") REFERENCES "PaymentPlan"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PropertyImages" ADD CONSTRAINT "PropertyImages_propertyId_fkey" FOREIGN KEY ("propertyId") REFERENCES "Properties"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Properties" ADD CONSTRAINT "Properties_propertyPriceId_fkey" FOREIGN KEY ("propertyPriceId") REFERENCES "PropertyPrices"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Properties" ADD CONSTRAINT "Properties_propertyRegionId_fkey" FOREIGN KEY ("propertyRegionId") REFERENCES "PropertyRegions"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Properties" ADD CONSTRAINT "Properties_propertyTypeId_fkey" FOREIGN KEY ("propertyTypeId") REFERENCES "property_types"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "comments" ADD CONSTRAINT "comments_userId_fkey" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "comments" ADD CONSTRAINT "comments_propertyId_fkey" FOREIGN KEY ("propertyId") REFERENCES "Properties"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "saved_properties" ADD CONSTRAINT "saved_properties_propertyId_fkey" FOREIGN KEY ("propertyId") REFERENCES "Properties"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "saved_properties" ADD CONSTRAINT "saved_properties_saveUserId_fkey" FOREIGN KEY ("saveUserId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "transactions" ADD CONSTRAINT "transactions_createdBy_fkey" FOREIGN KEY ("createdBy") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "transactions" ADD CONSTRAINT "transactions_paymentSystemId_fkey" FOREIGN KEY ("paymentSystemId") REFERENCES "PaymentSystem"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "property_transacations" ADD CONSTRAINT "property_transacations_propertyId_fkey" FOREIGN KEY ("propertyId") REFERENCES "Properties"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "property_transacations" ADD CONSTRAINT "property_transacations_transactionId_fkey" FOREIGN KEY ("transactionId") REFERENCES "transactions"("id") ON DELETE CASCADE ON UPDATE CASCADE;
