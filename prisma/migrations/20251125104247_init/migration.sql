-- CreateEnum
CREATE TYPE "public"."Advertiser" AS ENUM ('OWNER', 'AGENT');

-- CreateEnum
CREATE TYPE "public"."PropertyStatus" AS ENUM ('APPROVED', 'PENDING', 'REJECTED');

-- CreateEnum
CREATE TYPE "public"."FurnishType" AS ENUM ('FURNISHED', 'SEMI_FURNISHED', 'UNFURNISHED');

-- CreateEnum
CREATE TYPE "public"."HostelType" AS ENUM ('MALE', 'FEMALE', 'MARRIED', 'ALL');

-- CreateEnum
CREATE TYPE "public"."BedAndBathRooms" AS ENUM ('ONE', 'TWO', 'THREE', 'FOUR', 'ABOVE_FIVE');

-- CreateEnum
CREATE TYPE "public"."OwnerShip" AS ENUM ('FREEHOLD', 'LEASEHOLD', 'GOVERNMENT_GRANT');

-- CreateEnum
CREATE TYPE "public"."PropertyOrderType" AS ENUM ('RENT', 'SALE');

-- CreateEnum
CREATE TYPE "public"."PaymentPlanType" AS ENUM ('NORMAL', 'PREMIUM');

-- CreateEnum
CREATE TYPE "public"."AgentApprovalStatus" AS ENUM ('APPROVED', 'PENDING', 'REJECTED');

-- CreateTable
CREATE TABLE "public"."user" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "emailVerified" BOOLEAN NOT NULL,
    "image" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "phone" TEXT NOT NULL,
    "banExpires" TIMESTAMP(3),
    "banReason" TEXT,
    "banned" BOOLEAN DEFAULT false,
    "isAgent" BOOLEAN NOT NULL DEFAULT false,
    "role" TEXT,

    CONSTRAINT "user_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."session" (
    "id" TEXT NOT NULL,
    "expiresAt" TIMESTAMP(3) NOT NULL,
    "token" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "ipAddress" TEXT,
    "userAgent" TEXT,
    "userId" TEXT NOT NULL,
    "impersonatedBy" TEXT,

    CONSTRAINT "session_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."account" (
    "id" TEXT NOT NULL,
    "accountId" TEXT NOT NULL,
    "providerId" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "accessToken" TEXT,
    "refreshToken" TEXT,
    "idToken" TEXT,
    "accessTokenExpiresAt" TIMESTAMP(3),
    "refreshTokenExpiresAt" TIMESTAMP(3),
    "scope" TEXT,
    "password" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "account_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."verification" (
    "id" TEXT NOT NULL,
    "identifier" TEXT NOT NULL,
    "value" TEXT NOT NULL,
    "expiresAt" TIMESTAMP(3) NOT NULL,
    "createdAt" TIMESTAMP(3),
    "updatedAt" TIMESTAMP(3),

    CONSTRAINT "verification_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."agents" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "createdById" TEXT NOT NULL,
    "agentPhoneNumber" TEXT NOT NULL,
    "license" TEXT NOT NULL,
    "idNumber" TEXT NOT NULL,
    "companyName" TEXT,
    "companyLogo" TEXT,
    "experienceYears" INTEGER NOT NULL,
    "agentProfileUrl" TEXT NOT NULL,
    "urls" JSONB NOT NULL,
    "bio" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "approvalStatus" "public"."AgentApprovalStatus" NOT NULL DEFAULT 'PENDING',

    CONSTRAINT "agents_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."property_types" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "property_types_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."regions" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "parentId" TEXT,

    CONSTRAINT "regions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."agent_regions" (
    "id" TEXT NOT NULL,
    "agentId" TEXT NOT NULL,
    "regionId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "agent_regions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."agent_property_types" (
    "id" TEXT NOT NULL,
    "agentId" TEXT NOT NULL,
    "propertyTypeId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "agent_property_types_pkey" PRIMARY KEY ("id")
);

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
    "priceRange" TEXT NOT NULL,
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
    "slug" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "propertyVideo" TEXT,
    "title" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "length" DOUBLE PRECISION NOT NULL,
    "width" DOUBLE PRECISION NOT NULL,
    "furnish" "public"."FurnishType" NOT NULL,
    "bedRooms" "public"."BedAndBathRooms" NOT NULL,
    "bathRooms" "public"."BedAndBathRooms" NOT NULL,
    "floorLevel" INTEGER NOT NULL,
    "ownerShip" "public"."OwnerShip" NOT NULL,
    "advertiser" "public"."Advertiser" NOT NULL,
    "sellerName" TEXT NOT NULL,
    "contactNo" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "contactTime" TIMESTAMP(3) NOT NULL,
    "facilities" TEXT[],
    "nearByPlace" TEXT,
    "socialLinks" TEXT[],
    "isPublish" BOOLEAN NOT NULL,
    "status" "public"."PropertyStatus" NOT NULL DEFAULT 'PENDING',
    "type" "public"."PropertyOrderType" NOT NULL DEFAULT 'SALE',
    "createdById" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "hostelType" "public"."HostelType",

    CONSTRAINT "Properties_pkey" PRIMARY KEY ("id")
);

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
    "accountName" TEXT NOT NULL DEFAULT '',
    "createdById" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "PaymentSystem_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "user_email_key" ON "public"."user"("email");

-- CreateIndex
CREATE UNIQUE INDEX "user_phone_key" ON "public"."user"("phone");

-- CreateIndex
CREATE INDEX "user_createdAt_idx" ON "public"."user"("createdAt");

-- CreateIndex
CREATE INDEX "user_updatedAt_idx" ON "public"."user"("updatedAt");

-- CreateIndex
CREATE UNIQUE INDEX "session_token_key" ON "public"."session"("token");

-- CreateIndex
CREATE INDEX "session_userId_idx" ON "public"."session"("userId");

-- CreateIndex
CREATE INDEX "session_expiresAt_idx" ON "public"."session"("expiresAt");

-- CreateIndex
CREATE INDEX "account_userId_idx" ON "public"."account"("userId");

-- CreateIndex
CREATE INDEX "account_providerId_idx" ON "public"."account"("providerId");

-- CreateIndex
CREATE INDEX "verification_identifier_idx" ON "public"."verification"("identifier");

-- CreateIndex
CREATE INDEX "verification_expiresAt_idx" ON "public"."verification"("expiresAt");

-- CreateIndex
CREATE UNIQUE INDEX "agents_userId_key" ON "public"."agents"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "agents_code_key" ON "public"."agents"("code");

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
CREATE INDEX "agent_regions_agentId_idx" ON "public"."agent_regions"("agentId");

-- CreateIndex
CREATE INDEX "agent_regions_regionId_idx" ON "public"."agent_regions"("regionId");

-- CreateIndex
CREATE INDEX "agent_property_types_agentId_idx" ON "public"."agent_property_types"("agentId");

-- CreateIndex
CREATE INDEX "agent_property_types_propertyTypeId_idx" ON "public"."agent_property_types"("propertyTypeId");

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
CREATE UNIQUE INDEX "Properties_code_key" ON "public"."Properties"("code");

-- CreateIndex
CREATE INDEX "Properties_propertyTypeId_idx" ON "public"."Properties"("propertyTypeId");

-- CreateIndex
CREATE INDEX "Properties_createdById_idx" ON "public"."Properties"("createdById");

-- CreateIndex
CREATE INDEX "Properties_isPublish_idx" ON "public"."Properties"("isPublish");

-- CreateIndex
CREATE INDEX "Properties_createdAt_idx" ON "public"."Properties"("createdAt");

-- CreateIndex
CREATE INDEX "Properties_updatedAt_idx" ON "public"."Properties"("updatedAt");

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

-- AddForeignKey
ALTER TABLE "public"."session" ADD CONSTRAINT "session_userId_fkey" FOREIGN KEY ("userId") REFERENCES "public"."user"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."account" ADD CONSTRAINT "account_userId_fkey" FOREIGN KEY ("userId") REFERENCES "public"."user"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."agents" ADD CONSTRAINT "agents_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES "public"."user"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."agents" ADD CONSTRAINT "agents_userId_fkey" FOREIGN KEY ("userId") REFERENCES "public"."user"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."regions" ADD CONSTRAINT "regions_parentId_fkey" FOREIGN KEY ("parentId") REFERENCES "public"."regions"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."agent_regions" ADD CONSTRAINT "agent_regions_agentId_fkey" FOREIGN KEY ("agentId") REFERENCES "public"."agents"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."agent_regions" ADD CONSTRAINT "agent_regions_regionId_fkey" FOREIGN KEY ("regionId") REFERENCES "public"."regions"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."agent_property_types" ADD CONSTRAINT "agent_property_types_agentId_fkey" FOREIGN KEY ("agentId") REFERENCES "public"."agents"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."agent_property_types" ADD CONSTRAINT "agent_property_types_propertyTypeId_fkey" FOREIGN KEY ("propertyTypeId") REFERENCES "public"."property_types"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."PropertyRegions" ADD CONSTRAINT "PropertyRegions_regionId_fkey" FOREIGN KEY ("regionId") REFERENCES "public"."regions"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."PropertyRegions" ADD CONSTRAINT "PropertyRegions_townShipId_fkey" FOREIGN KEY ("townShipId") REFERENCES "public"."regions"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."PropertyPrices" ADD CONSTRAINT "PropertyPrices_paymentPlanId_fkey" FOREIGN KEY ("paymentPlanId") REFERENCES "public"."PaymentPlan"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."PropertyImages" ADD CONSTRAINT "PropertyImages_propertyId_fkey" FOREIGN KEY ("propertyId") REFERENCES "public"."Properties"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Properties" ADD CONSTRAINT "Properties_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES "public"."user"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Properties" ADD CONSTRAINT "Properties_propertyPriceId_fkey" FOREIGN KEY ("propertyPriceId") REFERENCES "public"."PropertyPrices"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Properties" ADD CONSTRAINT "Properties_propertyRegionId_fkey" FOREIGN KEY ("propertyRegionId") REFERENCES "public"."PropertyRegions"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Properties" ADD CONSTRAINT "Properties_propertyTypeId_fkey" FOREIGN KEY ("propertyTypeId") REFERENCES "public"."property_types"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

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
