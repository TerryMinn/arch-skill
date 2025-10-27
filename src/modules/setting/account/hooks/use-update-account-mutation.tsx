"use client";

import { useRouter } from "next/navigation";
import { startTransition, useActionState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AccountUpdateSchema, AccountUpdateType } from "@/types/user";
import { authClient } from "@/lib/auth/auth-client";
import { uploadFile } from "@/lib/storage";
import { updateUserAction } from "@/actions/user.actions";
import useToast from "@/hooks/use-toast";
import { splitName } from "@/lib/utils";
import { ActionState } from "@/types";

const InitialValue = {
  first_name: "",
  last_name: "",
  phone: "",
  image: "",
};

const updateAccountWithImageUpload = async (
  prevState: ActionState,
  { userId, formData }: { userId: string; formData: FormData }
): Promise<ActionState> => {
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

export const useUpdateAccountMutation = () => {
  const { data: session, refetch } = authClient.useSession();
  const router = useRouter();
  const [state, formAction, isPending] = useActionState(
    updateAccountWithImageUpload,
    {
      success: false,
      message: "",
    }
  );

  useToast({ state });

  const formData = useForm<AccountUpdateType>({
    defaultValues: InitialValue,
    resolver: zodResolver(AccountUpdateSchema),
  });

  const { control, handleSubmit } = formData;

  useEffect(() => {
    if (session?.user) {
      formData.reset({
        ...splitName(session.user.name),
        phone: session.user.phone,
        image: session.user.image || "",
      });
    }
  }, [session?.user, formData]);

  useEffect(() => {
    if (!isPending && state.message) {
      refetch();
      if (state.success === false) {
        formData.reset({
          ...splitName(session?.user.name || ""),
          phone: session?.user.phone,
          image: session?.user.image || "",
        });
      }
    }
  }, [state, router]);

  const onSubmit = async (data: AccountUpdateType) => {
    try {
      const form = new FormData();

      for (const key in data) {
        const value = data[key as keyof AccountUpdateType];

        if (value !== undefined) {
          if (key === "image" && value instanceof File) {
            form.append(key, value);
          } else if (key !== "image") {
            form.append(key, value.toString());
          }
        }
      }

      startTransition(() => {
        formAction({ userId: session?.user?.id as string, formData: form });
      });
    } catch (error) {
      console.log(error);
    }
  };

  return { control, handleSubmit, onSubmit, formData, state, isPending };
};
