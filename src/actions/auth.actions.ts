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

export const sendVerificationEmailAction = async (email: string) => {
  const response = await auth.api.sendVerificationEmail({
    body: {
      email,
      callbackURL: process.env.EMAIL_VERIFY_REDIRECT_URL as string,
    },
    asResponse: true,
  });

  console.log({ response });

  if (response.status != 200) {
    const errorData = await response.json();
    console.error("Error response:", {
      status: response.status,
      statusText: response.statusText,
      data: errorData,
    });
    throw new Error(errorData.message || `HTTP ${response.status}`);
  }

  const data = await response.json();
  return data;
};
