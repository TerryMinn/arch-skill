import { authClient } from "../src/lib/auth-client";
async function seed() {
  try {
    const res = await authClient.signUp.email({
      email: process.env.NEXT_PUBLIC_SUPER_ADMIN_EMAIL || "",
      password: process.env.NEXT_PUBLIC_SUPER_ADMIN_PASSWORD || "",
      name: process.env.NEXT_PUBLIC_SUPER_ADMIN_NAME || "",
      phone: process.env.NEXT_PUBLIC_SUPER_ADMIN_PHONE || "",
    });

    if (res.error !== null) {
      console.log(res.error.message);
      return;
    }

    console.log("ADMIN SEEDING SUCCESSFULL");
  } catch (error) {
    console.log(error);
    throw error;
  }
}

seed()
  .catch((error) => {
    console.error("Fatal error during seeding:", error);
    process.exit(1);
  })
  .finally(() => {
    process.exit();
  });
