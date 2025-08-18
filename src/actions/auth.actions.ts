"use server";
import "server-only";
import { auth } from "@/lib/auth";

export const loginAction = async (
  state: unknown,
  payload: {
    email: string;
    password: string;
  }
) => {
  try {
    const response = await auth.api.signInEmail({
      body: {
        email: payload.email,
        password: payload.password,
      },
    });

    return {
      ...response,
      data: response.user,
      error: null,
      message: "Login successful",
      statusCode: 200,
      success: true,
    };
  } catch (error) {
    return {
      data: null,
      error: (error as Error).message,
      message: (error as Error).message,
      statusCode: 401,
      success: false,
    };
  }
};
