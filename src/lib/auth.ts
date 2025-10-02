import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { APIError, createAuthMiddleware } from "better-auth/api";
import { nextCookies } from "better-auth/next-js";
import { admin } from "better-auth/plugins";
import { PrismaClient } from "../generated/prisma";
import { sendEmail } from "./email";
import VerificationTemplate from "@/components/shared/email/verification-template";

const prisma = new PrismaClient();

export const auth = betterAuth({
  user: {
    additionalFields: {
      phone: {
        required: true,
        type: "string",
        input: true,
      },
      role: {
        type: "string",
        defaultValue: "user",
      },
    },
  },
  emailVerification: {
    sendVerificationEmail: async ({ user, url, token }, request) => {
      if (user.emailVerified) {
        throw new Error("Email is already verified");
      }

      await sendEmail({
        to: user.email,
        subject: "Verify your email address",
        content: VerificationTemplate({
          name: user.name,
          verificationUrl: url,
        }),
      });
    },
  },

  emailAndPassword: {
    enabled: true,
  },
  database: prismaAdapter(prisma, {
    provider: "postgresql",
  }),
  hooks: {
    before: createAuthMiddleware(async (ctx) => {
      if (ctx.path !== "/sign-in/email") {
        return;
      }

      const user = await prisma.user.findUnique({
        where: {
          email: ctx.body?.email,
        },
      });

      if (user?.role != "admin") {
        throw new APIError("BAD_REQUEST", {
          message: "You don't have access to enter the dashboard",
        });
      }
    }),
  },
  session: {
    expiresIn: 60 * 60 * 24 * 1,
    updateAge: 60 * 60 * 24,
  },
  plugins: [
    nextCookies(),
    admin({
      adminUserIds: [process.env?.NEXT_PUBLIC_SUPER_ADMIN_ID || ""],
    }),
  ],
});
