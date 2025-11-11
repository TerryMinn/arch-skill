import { Prisma, PrismaClient } from "@/generated/prisma";
import { DefaultArgs } from "@/generated/prisma/runtime/library";

import yangonTownships from "../data/yangon.json";
import mandalayTownships from "../data/mandalay.json";
import ayeyarwadyTownships from "../data/ayeyarwady.json";
import bagoTownships from "../data/bago.json";
import magwayTownships from "../data/magway.json";
import sagaingTownships from "../data/sagaing.json";
import tanintharyiTownships from "../data/tanintharyi.json";
import naypyidawTownships from "../data/naypyidaw.json";
import kachinTownships from "../data/kachin.json";
import kayahTownships from "../data/kayah.json";
import kayinTownships from "../data/kayin.json";
import chinTownships from "../data/chin.json";
import monTownships from "../data/mon.json";
import rakhineTownships from "../data/rakhine.json";
import shanTownships from "../data/shan.json";

type TownshipSeedData = {
  slug: string;
  data: string[];
};

const townshipSources: TownshipSeedData[] = [
  { slug: "yangon", data: yangonTownships },
  { slug: "mandalay", data: mandalayTownships },
  { slug: "ayeyarwady", data: ayeyarwadyTownships },
  { slug: "bago", data: bagoTownships },
  { slug: "magway", data: magwayTownships },
  { slug: "sagaing", data: sagaingTownships },
  { slug: "tanintharyi", data: tanintharyiTownships },
  { slug: "naypyidaw", data: naypyidawTownships },
  { slug: "kachin", data: kachinTownships },
  { slug: "kayah", data: kayahTownships },
  { slug: "kayin", data: kayinTownships },
  { slug: "chin", data: chinTownships },
  { slug: "mon", data: monTownships },
  { slug: "rakhine", data: rakhineTownships },
  { slug: "shan", data: shanTownships },
];

async function seedTownships(
  prisma: PrismaClient<Prisma.PrismaClientOptions, never, DefaultArgs>,
  regionSlug: string,
  townshipNames: string[]
) {
  const region = await prisma.region.findFirst({ where: { slug: regionSlug } });

  if (!region) {
    throw new Error(`${regionSlug} Region not found`);
  }

  const townshipData = townshipNames.map((name) => ({
    name,
    slug: name.toLowerCase().replace(/\s+/g, "-"),
    parentId: region.id,
  }));

  await prisma.region.deleteMany({
    where: { slug: { in: townshipData.map((t) => t.slug) } },
  });

  await prisma.region.createMany({
    data: townshipData,
    skipDuplicates: true,
  });

  console.log(
    `✅ ${regionSlug.charAt(0).toUpperCase() + regionSlug.slice(1)} townships seeded`
  );
}

export const cityFactorys = async (
  prisma: PrismaClient<Prisma.PrismaClientOptions, never, DefaultArgs>
) => {
  for (const { slug, data } of townshipSources) {
    await seedTownships(prisma, slug, data);
  }

  console.log("🌏 All townships successfully seeded!");
};
