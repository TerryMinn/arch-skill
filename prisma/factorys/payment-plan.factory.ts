import { Prisma, PrismaClient } from "@/generated/prisma";
import paymentPlanData from "../data/payment-plan.json";
import { DefaultArgs } from "@/generated/prisma/runtime/library";

export const paymentPlanFactory = async (
  prisma: PrismaClient<Prisma.PrismaClientOptions, never, DefaultArgs>
) => {
  await prisma.paymentPlan.deleteMany({
    where: {
      percentage: { in: paymentPlanData.map((plan) => plan.percentage) },
    },
  });

  await prisma.paymentPlan.createMany({
    data: paymentPlanData,
    skipDuplicates: true,
  });

  console.log("Seeded Payment Plans");
};
