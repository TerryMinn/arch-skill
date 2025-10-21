-- CreateEnum
CREATE TYPE "public"."PriceRange" AS ENUM ('BELOW_50000', 'B_50000_100000', 'B_100000_200000', 'ABOVE_200000');

-- CreateEnum
CREATE TYPE "public"."AreaType" AS ENUM ('CONDO', 'APARTMENT', 'DETACHED_HOUSE', 'LAND', 'OFFICE');

-- CreateEnum
CREATE TYPE "public"."FurnishType" AS ENUM ('FURNISHED', 'SEMI_FURNISHED', 'UNFURNISHED');

-- CreateEnum
CREATE TYPE "public"."BedAndBathRooms" AS ENUM ('ONE', 'TWO', 'THREE', 'FOUR', 'ABOVE_FIVE');

-- CreateEnum
CREATE TYPE "public"."OwnerShip" AS ENUM ('FREEHOLD', 'LEASEHOLD', 'GOVERNMENT_GRANT');

-- CreateTable
CREATE TABLE "public"."PropertyRegions" (
    "id" TEXT NOT NULL,
    "regionId" TEXT NOT NULL,
    "townShipId" TEXT NOT NULL,
    "googleMapUrl" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "PropertyRegions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."PaymentPlan" (
    "id" TEXT NOT NULL,
    "percentage" BIGINT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "PaymentPlan_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."PropertyPrices" (
    "id" TEXT NOT NULL,
    "isNegotiable" BOOLEAN NOT NULL,
    "priceRange" "public"."PriceRange" NOT NULL,
    "price" BIGINT NOT NULL,
    "pricePerFt" BIGINT,
    "pricePerArca" BIGINT,
    "paymentPlanId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "PropertyPrices_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."PropertyImages" (
    "id" TEXT NOT NULL,
    "imageUrl" TEXT NOT NULL,
    "isCover" BOOLEAN NOT NULL,
    "order" INTEGER NOT NULL,
    "propertyId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "PropertyImages_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."Properties" (
    "id" TEXT NOT NULL,
    "propertyTypeId" TEXT NOT NULL,
    "propertyPriceId" TEXT NOT NULL,
    "propertyRegionId" TEXT NOT NULL,
    "propertyVideo" TEXT,
    "title" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "areaType" "public"."AreaType" NOT NULL,
    "furnish" "public"."FurnishType" NOT NULL,
    "bedRooms" "public"."BedAndBathRooms" NOT NULL,
    "bathRooms" "public"."BedAndBathRooms" NOT NULL,
    "floorLevel" INTEGER NOT NULL,
    "ownerShip" "public"."OwnerShip" NOT NULL,
    "sellerName" TEXT NOT NULL,
    "contactNo" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "contactTime" TIMESTAMP(3) NOT NULL,
    "facilities" TEXT[],
    "nearByPlace" TEXT NOT NULL,
    "socialLinks" TEXT[],
    "isPublish" BOOLEAN NOT NULL,
    "createdById" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Properties_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "PropertyRegions_regionId_idx" ON "public"."PropertyRegions"("regionId");

-- CreateIndex
CREATE INDEX "PropertyRegions_townShipId_idx" ON "public"."PropertyRegions"("townShipId");

-- CreateIndex
CREATE INDEX "PropertyPrices_price_idx" ON "public"."PropertyPrices"("price");

-- CreateIndex
CREATE INDEX "PropertyPrices_priceRange_idx" ON "public"."PropertyPrices"("priceRange");

-- CreateIndex
CREATE INDEX "PropertyPrices_paymentPlanId_idx" ON "public"."PropertyPrices"("paymentPlanId");

-- CreateIndex
CREATE INDEX "PropertyImages_propertyId_idx" ON "public"."PropertyImages"("propertyId");

-- CreateIndex
CREATE INDEX "PropertyImages_isCover_idx" ON "public"."PropertyImages"("isCover");

-- CreateIndex
CREATE UNIQUE INDEX "Properties_propertyPriceId_key" ON "public"."Properties"("propertyPriceId");

-- CreateIndex
CREATE UNIQUE INDEX "Properties_propertyRegionId_key" ON "public"."Properties"("propertyRegionId");

-- CreateIndex
CREATE INDEX "Properties_propertyTypeId_idx" ON "public"."Properties"("propertyTypeId");

-- CreateIndex
CREATE INDEX "Properties_createdById_idx" ON "public"."Properties"("createdById");

-- CreateIndex
CREATE INDEX "Properties_isPublish_idx" ON "public"."Properties"("isPublish");

-- CreateIndex
CREATE INDEX "Properties_areaType_idx" ON "public"."Properties"("areaType");

-- CreateIndex
CREATE INDEX "Properties_createdAt_idx" ON "public"."Properties"("createdAt");

-- CreateIndex
CREATE INDEX "Properties_updatedAt_idx" ON "public"."Properties"("updatedAt");

-- CreateIndex
CREATE INDEX "account_userId_idx" ON "public"."account"("userId");

-- CreateIndex
CREATE INDEX "account_providerId_idx" ON "public"."account"("providerId");

-- CreateIndex
CREATE INDEX "agent_property_types_agentId_idx" ON "public"."agent_property_types"("agentId");

-- CreateIndex
CREATE INDEX "agent_property_types_propertyTypeId_idx" ON "public"."agent_property_types"("propertyTypeId");

-- CreateIndex
CREATE INDEX "agent_regions_agentId_idx" ON "public"."agent_regions"("agentId");

-- CreateIndex
CREATE INDEX "agent_regions_regionId_idx" ON "public"."agent_regions"("regionId");

-- CreateIndex
CREATE INDEX "agents_createdAt_idx" ON "public"."agents"("createdAt");

-- CreateIndex
CREATE INDEX "agents_updatedAt_idx" ON "public"."agents"("updatedAt");

-- CreateIndex
CREATE INDEX "agents_companyName_idx" ON "public"."agents"("companyName");

-- CreateIndex
CREATE INDEX "property_types_slug_idx" ON "public"."property_types"("slug");

-- CreateIndex
CREATE INDEX "regions_slug_idx" ON "public"."regions"("slug");

-- CreateIndex
CREATE INDEX "regions_parentId_idx" ON "public"."regions"("parentId");

-- CreateIndex
CREATE INDEX "session_userId_idx" ON "public"."session"("userId");

-- CreateIndex
CREATE INDEX "session_expiresAt_idx" ON "public"."session"("expiresAt");

-- CreateIndex
CREATE INDEX "user_createdAt_idx" ON "public"."user"("createdAt");

-- CreateIndex
CREATE INDEX "user_updatedAt_idx" ON "public"."user"("updatedAt");

-- CreateIndex
CREATE INDEX "verification_identifier_idx" ON "public"."verification"("identifier");

-- CreateIndex
CREATE INDEX "verification_expiresAt_idx" ON "public"."verification"("expiresAt");

-- AddForeignKey
ALTER TABLE "public"."PropertyRegions" ADD CONSTRAINT "PropertyRegions_regionId_fkey" FOREIGN KEY ("regionId") REFERENCES "public"."regions"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."PropertyRegions" ADD CONSTRAINT "PropertyRegions_townShipId_fkey" FOREIGN KEY ("townShipId") REFERENCES "public"."regions"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."PropertyPrices" ADD CONSTRAINT "PropertyPrices_paymentPlanId_fkey" FOREIGN KEY ("paymentPlanId") REFERENCES "public"."PaymentPlan"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."PropertyImages" ADD CONSTRAINT "PropertyImages_propertyId_fkey" FOREIGN KEY ("propertyId") REFERENCES "public"."Properties"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Properties" ADD CONSTRAINT "Properties_propertyTypeId_fkey" FOREIGN KEY ("propertyTypeId") REFERENCES "public"."property_types"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Properties" ADD CONSTRAINT "Properties_propertyPriceId_fkey" FOREIGN KEY ("propertyPriceId") REFERENCES "public"."PropertyPrices"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Properties" ADD CONSTRAINT "Properties_propertyRegionId_fkey" FOREIGN KEY ("propertyRegionId") REFERENCES "public"."PropertyRegions"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Properties" ADD CONSTRAINT "Properties_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES "public"."user"("id") ON DELETE CASCADE ON UPDATE CASCADE;
