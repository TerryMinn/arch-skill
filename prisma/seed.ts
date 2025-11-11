import { auth } from "../src/lib/auth/auth";
import { PaymentPlanType, PrismaClient } from "../src/generated/prisma";
import { regionFactorys } from "./factorys/region.factory";
import { cityFactorys } from "./factorys/city.factory";
import { PropertiesFactorys } from "./factorys/properties-type.factory";
import { paymentPlanFactory } from "./factorys/payment-plan.factory";
import { PaymentSystemFactory } from "./factorys/payment-system.factory";

const prisma = new PrismaClient();

async function seed() {
  console.log("Starting seed process...");

  const requiredEnvVars = [
    "NEXT_PUBLIC_SUPER_ADMIN_EMAIL",
    "NEXT_PUBLIC_SUPER_ADMIN_PASSWORD",
    "NEXT_PUBLIC_SUPER_ADMIN_NAME",
    "NEXT_PUBLIC_SUPER_ADMIN_PHONE",
  ];

  const missingEnvVars = requiredEnvVars.filter(
    (envVar) => !process.env[envVar]
  );

  if (missingEnvVars.length > 0) {
    console.error("Missing required environment variables:", missingEnvVars);
    process.exit(1);
  }

  console.log("Environment variables found:");
  console.log("- Email:", process.env.NEXT_PUBLIC_SUPER_ADMIN_EMAIL);
  console.log("- Name:", process.env.NEXT_PUBLIC_SUPER_ADMIN_NAME);
  console.log("- Phone:", process.env.NEXT_PUBLIC_SUPER_ADMIN_PHONE);

  try {
    // Seed regions
    await regionFactorys(prisma);
    await cityFactorys(prisma);
    await PropertiesFactorys(prisma);
    await paymentPlanFactory(prisma);
    await PaymentSystemFactory(prisma);

    // Check if user already exists
    const existingUser = await prisma.user.findUnique({
      where: {
        email: process.env.NEXT_PUBLIC_SUPER_ADMIN_EMAIL || "",
      },
    });
    if (existingUser) {
      console.log("User already exists with email:", existingUser.email);
      // Check if phone is also the same
      if (existingUser.phone === process.env.NEXT_PUBLIC_SUPER_ADMIN_PHONE) {
        console.log("User with same phone already exists");
        console.log("ADMIN USER ALREADY EXISTS - SEEDING COMPLETED");
        return;
      } else {
        console.log(
          "ERROR: Email already exists but with different phone number"
        );
        return;
      }
    }
    console.log("Attempting to create super admin user directly...");
    const res = await auth.api.signUpEmail({
      body: {
        email: process.env.NEXT_PUBLIC_SUPER_ADMIN_EMAIL || "",
        password: process.env.NEXT_PUBLIC_SUPER_ADMIN_PASSWORD || "",
        name: process.env.NEXT_PUBLIC_SUPER_ADMIN_NAME || "",
        phone: process.env.NEXT_PUBLIC_SUPER_ADMIN_PHONE || "",
      },
    });
    if (!res) {
      console.log("Error during signup: No response received");
      return;
    }
    console.log("ADMIN SEEDING SUCCESSFUL");
    console.log("Created user:", res.user);
  } catch (error) {
    console.error("Error during seeding:", error);
    throw error;
  }
}

seed()
  .then(async () => {
    console.log("Seed process completed successfully");
    await prisma.$disconnect();
    process.exit(0);
  })
  .catch(async (error) => {
    console.error("Fatal error during seeding:", error);
    await prisma.$disconnect();
    process.exit(1);
  });
