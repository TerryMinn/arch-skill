"use client";

import { createAdAction, updateAdAction } from "@/actions/ad.actions";
import { createAgentAction, updateAgentAction } from "@/actions/agent.actions";
import {
  createPaymentSystemAction,
  updatePaymentSystemAction,
} from "@/actions/payment-system.action";
import { createUserAction, updateUserAction } from "@/actions/user.actions";
import { ActionState } from "@/types";
import { uploadFile } from "./storage";

export const createAgentWithImage = async (
  prevState: ActionState,
  payload: { formData: FormData; userId: string },
): Promise<{ success: boolean; message: string }> => {
  try {
    const formData = payload.formData;

    const imageFile = formData.get("agentProfileUrl") as File;
    const companyLogoFile = formData.get("companyLogo") as File;

    let agentProfileUrl = "";
    let companyLogoUrl = "";

    if (imageFile && imageFile instanceof File && imageFile.size > 0) {
      const uploaded = await uploadFile(imageFile, "agent");
      agentProfileUrl = uploaded;
    }

    if (
      companyLogoFile &&
      companyLogoFile instanceof File &&
      companyLogoFile.size > 0
    ) {
      const uploadedLogo = await uploadFile(companyLogoFile, "company");
      companyLogoUrl = uploadedLogo;
    }

    payload.formData.set("agentProfileUrl", agentProfileUrl);
    payload.formData.set("companyLogo", companyLogoUrl);

    return createAgentAction(prevState, {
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
  { userId, formData }: { userId: string; formData: FormData },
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
  formData: FormData,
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
  payload: { formData: FormData; agentId: string },
): Promise<{ success: boolean; message: string }> => {
  try {
    const formData = payload.formData;

    const imageFile = formData.get("agentProfileUrl") as File;
    const companyLogoFile = formData.get("companyLogo") as File;

    let agentProfileUrl = "";
    let companyLogoUrl = "";

    if (imageFile && imageFile instanceof File && imageFile.size > 0) {
      const uploaded = await uploadFile(imageFile, "agent");
      agentProfileUrl = uploaded;
    }

    if (
      companyLogoFile &&
      companyLogoFile instanceof File &&
      companyLogoFile.size > 0
    ) {
      const uploadedLogo = await uploadFile(companyLogoFile, "company");
      companyLogoUrl = uploadedLogo;
    }

    payload.formData.set("agentProfileUrl", agentProfileUrl);
    payload.formData.set("companyLogo", companyLogoUrl);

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

export const createPaymentSystemWithImage = async (
  prevState: ActionState,
  formData: FormData,
): Promise<{ success: boolean; message: string }> => {
  try {
    const imageFile = formData.get("qr") as File;

    let imageUrl = "";

    if (imageFile && imageFile instanceof File && imageFile.size > 0) {
      const uploaded = await uploadFile(imageFile, "payment-system");
      imageUrl = uploaded;
    }

    const payloadFormData = new FormData();

    for (const [key, value] of formData.entries()) {
      if (key !== "qr") {
        payloadFormData.append(key, value);
      }
    }

    if (imageUrl) {
      payloadFormData.append("qr", imageUrl);
    }

    return await createPaymentSystemAction(prevState, payloadFormData);
  } catch (error) {
    console.error("Error in createWithImage:", error);
    return {
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Failed to create paymentSystem",
    };
  }
};

export const updatePaymentSystemWithImage = async (
  prevState: ActionState,
  {
    paymentSystemId,
    formData,
  }: { paymentSystemId: string; formData: FormData },
): Promise<{ success: boolean; message: string }> => {
  try {
    const imageFile = formData.get("qr") as File;

    let imageUrl = "";

    if (imageFile && imageFile instanceof File && imageFile.size > 0) {
      const uploaded = await uploadFile(imageFile, "payment-system");
      imageUrl = uploaded;
    }

    const payloadFormData = new FormData();

    for (const [key, value] of formData.entries()) {
      if (key !== "qr") {
        payloadFormData.append(key, value);
      }
    }

    payloadFormData.append("qr", imageUrl || "");

    return await updatePaymentSystemAction(prevState, {
      paymentSystemId,
      formData: payloadFormData,
    });
  } catch (error) {
    console.error("Error in updatedWithImage:", error);
    return {
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Failed to update the payment system",
    };
  }
};

export const createAdWithImage = async (
  prevState: ActionState,
  formData: FormData,
): Promise<{ success: boolean; message: string }> => {
  try {
    const imageFile = formData.get("imageUrl") as File;

    let imageUrl = "";

    if (imageFile && imageFile instanceof File && imageFile.size > 0) {
      const uploaded = await uploadFile(imageFile, "ad");
      imageUrl = uploaded;
    }

    const payloadFormData = new FormData();

    for (const [key, value] of formData.entries()) {
      if (key !== "imageUrl") {
        payloadFormData.set(key, value);
      }
    }

    if (imageUrl) {
      payloadFormData.set("imageUrl", imageUrl);
    }

    return await createAdAction(prevState, payloadFormData);
  } catch (error) {
    console.error("Error in createWithImage:", error);
    return {
      success: false,
      message:
        error instanceof Error ? error.message : "Failed to create the ad",
    };
  }
};

export const updateAdWithImage = async (
  prevState: ActionState,
  { adId, formData }: { adId: string; formData: FormData },
): Promise<{ success: boolean; message: string }> => {
  try {
    const imageFile = formData.get("imageUrl") as File;

    let imageUrl = "";

    if (imageFile && imageFile instanceof File && imageFile.size > 0) {
      const uploaded = await uploadFile(imageFile, "payment-system");
      imageUrl = uploaded;
    }

    const payloadFormData = new FormData();

    for (const [key, value] of formData.entries()) {
      if (key !== "imageUrl") {
        payloadFormData.set(key, value);
      }
    }

    payloadFormData.set("imageUrl", imageUrl || "");

    return await updateAdAction(prevState, {
      adId,
      formData: payloadFormData,
    });
  } catch (error) {
    console.error("Error in updatedWithImage:", error);
    return {
      success: false,
      message:
        error instanceof Error ? error.message : "Failed to update the ad",
    };
  }
};
