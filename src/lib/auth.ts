import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { nextCookies } from "better-auth/next-js";
import { PrismaClient } from "../generated/prisma";
import { admin } from "better-auth/plugins";

const prisma = new PrismaClient();

export const auth = betterAuth({
  user: {
    additionalFields: {
      phone: {
        required: true,
        type: "string",
        input: true,
      },
    },
  },
  emailAndPassword: {
    enabled: true,
  },
  database: prismaAdapter(prisma, {
    provider: "postgresql",
  }),
  session: {
    expiresIn: 60 * 60 * 24 * 1,
    updateAge: 60 * 60 * 24,
  },
  plugins: [
    nextCookies(),
    admin({
      adminUserIds: ["YvudvFFQNQgHlsW5wTFt719SohAXx6qi"],
    }),
  ],
});
