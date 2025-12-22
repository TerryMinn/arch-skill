import { Prisma, PrismaClient } from "@/generated/prisma";
import { DefaultArgs } from "@/generated/prisma/runtime/library";
import propertiesTypeData from "../data/properties_type.json";

export async function PropertiesFactorys(
  params: PrismaClient<Prisma.PrismaClientOptions, never, DefaultArgs>
) {
  const propertiesType = propertiesTypeData.map((type) => ({
    name: type.name,
    slug: type.slug,
      createdById:""
  }));

  await params.propertyType.deleteMany({
    where: { slug: { in: propertiesType.map((type) => type.slug) } },
  });

  await params.propertyType.createMany({
    data: propertiesType,
    skipDuplicates: true,
  });

  console.log("✅ Seeded Properties Type...");
}
