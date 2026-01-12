"use server";

import { auth } from "@/lib/auth/auth";
import jwt from "jsonwebtoken";
import { headers } from "next/headers";

export const getJWTToken = async () => {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session?.user.id) {
      throw new Error("You don't have access to perfrom this action");
    }
    const token = jwt.sign(
      {
        userId: session.user.id,
      },
      process.env.JWT_SECRET!,
      { expiresIn: "15m" }
    );

    return {
      message: "Successfully generated the token",
      success: true,
      data: token,
    };
  } catch (error) {
    console.log("Error while generating token: ", error);
    return {
      message: (error as Error)?.message || "Failed to generate the token",
      success: false,
      data: null,
    };
  }
};
