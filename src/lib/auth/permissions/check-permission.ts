"use server";

import { auth } from "../auth";
import { headers } from "next/headers";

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
      permission,
    },
  });

  return data;
};
