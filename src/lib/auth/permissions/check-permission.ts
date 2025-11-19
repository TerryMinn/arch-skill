"use server";

import { headers } from "next/headers";
import { auth } from "../auth";

export const checkUserPermission = async (permission: object) => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  const userId = session?.user.id;

  if (!userId) {
    throw new Error("Please Log in first!");
  }

  const data = await auth.api.userHasPermission({
    body: {
      userId,
      permissions: permission,
      role: session?.user?.role as "user" | "admin",
    },
  });

  return data;
};
