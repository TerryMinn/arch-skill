import { Prisma, PrismaClient } from "@/generated/prisma";
import regions from "../data/regions.json";
import { DefaultArgs } from "@/generated/prisma/runtime/library";

export const regionFactorys = async (
  prisma: PrismaClient<Prisma.PrismaClientOptions, never, DefaultArgs>
) => {
  for (const region of regions) {
    const existingRegion = await prisma.region.findFirst({
      where: { slug: region.slug },
    });
    if (!existingRegion) {
      await prisma.region.create({ data: region });
      console.log("Created region:", region.name);
    } else {
      console.log("Region already exists:", region.name);
    }
  }
  console.log("Regions seeding completed.");
};
