import { Prisma, PrismaClient } from "@/generated/prisma";
import { DefaultArgs } from "@/generated/prisma/runtime/library";
import paymentSystemData from "../data/payment-system.json";

export const PaymentSystemFactory = async (
  prisma: PrismaClient<Prisma.PrismaClientOptions, never, DefaultArgs>
) => {
  await prisma.paymentSystem.deleteMany({
    where: { name: { in: paymentSystemData.map((system) => system.name) } },
  });

  await prisma.paymentSystem.createMany({
    data: paymentSystemData.map((system) => ({
      ...system,
      updatedAt: new Date(),
    })),
    skipDuplicates: true,
  });

  console.log("Payment systems seeded successfully");
};
