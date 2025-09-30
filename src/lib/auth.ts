import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { APIError, createAuthMiddleware } from "better-auth/api";
import { nextCookies } from "better-auth/next-js";
import { admin } from "better-auth/plugins";
import { PrismaClient } from "../generated/prisma";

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
  hooks: {
    // This callbacks get triggered after the login
    before: createAuthMiddleware(async (ctx) => {
      // Check the requested route, if not the validation will be triggered even for the other unrelated paths
      if (ctx.path !== "/sign-in/email") {
        return;
      }

      const user = await prisma.user.findUnique({
        where: {
          email: ctx.body?.email,
        },
      });

      // Validate the role 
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
