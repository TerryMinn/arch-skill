import { ActionState, NavItem, UrlsType } from "@/types";
import { clsx, type ClassValue } from "clsx";
import { ReadonlyURLSearchParams } from "next/navigation";
import { twMerge } from "tailwind-merge";
import { uploadFile } from "./storage";
import { createAgentAction, updateAgentAction } from "@/actions/agent.actions";
import { createUserAction, updateUserAction } from "@/actions/user.actions";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function checkIsActive(href: string, item: NavItem) {
  if (typeof window === "undefined") return undefined;
  const url = new URL(item.url as string, window.location.origin);
  return href === url.pathname;
}

export function getQueryParam(query: ReadonlyURLSearchParams) {
  const queryParams: { [key: string]: string } = {};
  for (const [key, value] of query.entries()) {
    queryParams[key] = value;
  }
  return queryParams;
}

export function splitName(fullName: string) {
  if (!fullName) {
    return {
      first_name: "",
      last_name: "",
    };
  }

  const parts = fullName.trim().split(/\s+/);

  let firstName = "";
  let lastName = "";

  if (parts.length === 1) {
    firstName = parts[0];
    lastName = "";
  } else {
    lastName = parts.pop() as string;
    firstName = parts.join(" ");
  }

  return {
    first_name: firstName,
    last_name: lastName,
  };
}

export const findSpecificProviderUrl = (provider: string, urls: UrlsType) => {
  return urls.find((el) => el.provider == provider);
};

export const createAgentWithImage = async (
  prevState: ActionState,
  payload: { formData: FormData; userId: string }
): Promise<{ success: boolean; message: string }> => {
  try {
    const formData = payload.formData;

    const imageFile = formData.get("agentProfileUrl") as File;

    let agentProfileUrl = "";

    if (imageFile && imageFile instanceof File && imageFile.size > 0) {
      const uploaded = await uploadFile(imageFile, "agent");
      agentProfileUrl = uploaded;
    }

    payload.formData.append("agentProfileUrl", agentProfileUrl);

    return await createAgentAction(prevState, {
      userId: payload.userId,
      formData: payload.formData,
    });
  } catch (error) {
    console.error("Error in createAgentWithImage:", error);
    return {
      success: false,
      message:
        error instanceof Error ? error.message : "Failed to create agent",
    };
  }
};

export const updateUserWithImage = async (
  prevState: { success: boolean; message: string },
  { userId, formData }: { userId: string; formData: FormData }
): Promise<{ success: boolean; message: string }> => {
  try {
    const imageFile = formData.get("image") as File;

    let imageUrl = "";

    if (imageFile && imageFile instanceof File && imageFile.size > 0) {
      const uploaded = await uploadFile(imageFile, "user");
      imageUrl = uploaded;
    }

    const userFormData = new FormData();

    for (const [key, value] of formData.entries()) {
      if (key !== "image") {
        userFormData.append(key, value);
      }
    }

    if (imageUrl) {
      userFormData.append("image", imageUrl);
    }

    return await updateUserAction(prevState, {
      userId,
      formData: userFormData,
    });
  } catch (error) {
    console.error("Error in updateUserWithImage:", error);
    return {
      success: false,
      message: error instanceof Error ? error.message : "Failed to update user",
    };
  }
};

export const createUserWithImage = async (
  prevState: ActionState,
  formData: FormData
): Promise<{ success: boolean; message: string }> => {
  try {
    const imageFile = formData.get("image") as File;

    let imageUrl = "";

    if (imageFile && imageFile instanceof File && imageFile.size > 0) {
      const uploaded = await uploadFile(imageFile, "user");
      imageUrl = uploaded;
    }

    const userFormData = new FormData();

    for (const [key, value] of formData.entries()) {
      if (key !== "image") {
        userFormData.append(key, value);
      }
    }

    if (imageUrl) {
      userFormData.append("image", imageUrl);
    }

    return await createUserAction(prevState, userFormData);
  } catch (error) {
    console.error("Error in createWithImage:", error);
    return {
      success: false,
      message: error instanceof Error ? error.message : "Failed to create user",
    };
  }
};

export const updateAgentWithImage = async (
  prevState: ActionState,
  payload: { formData: FormData; agentId: string }
): Promise<{ success: boolean; message: string }> => {
  try {
    const formData = payload.formData;

    const imageFile = formData.get("agentProfileUrl") as File;

    let agentProfileUrl = "";

    if (imageFile && imageFile instanceof File && imageFile.size > 0) {
      const uploaded = await uploadFile(imageFile, "agent");
      agentProfileUrl = uploaded;
    }

    payload.formData.append("agentProfileUrl", agentProfileUrl);

    return await updateAgentAction(prevState, {
      agentId: payload.agentId,
      formData: payload.formData,
    });
  } catch (error) {
    console.error("Error in updateAgentWithImage:", error);
    return {
      success: false,
      message:
        error instanceof Error ? error.message : "Failed to create agent",
    };
  }
};

export const getOrdinalSuffix = (floor: number) => {
  if (floor === 1) return "st";
  if (floor === 2) return "nd";
  if (floor === 3) return "rd";
  return "th";
};
