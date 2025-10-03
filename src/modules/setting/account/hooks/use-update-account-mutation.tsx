"use client";

import { useRouter } from "next/navigation";
import { startTransition, useActionState, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AccountUpdateSchema, AccountUpdateType } from "@/types/user";
import { authClient } from "@/lib/auth-client";
import { uploadFile } from "@/lib/storage";
import { updateUserAction } from "@/actions/user.actions";
import useToast from "@/hooks/use-toast";
import { splitName } from "@/lib/utils";

const InitialValue = {
  first_name: "",
  last_name: "",
  phone: "",
  image: "",
};

export const useUpdateAccountMutation = () => {
  const { data: session, refetch } = authClient.useSession();
  const router = useRouter();
  const [isPending, setIsPending] = useState(false);
  const [state, formAction] = useActionState(updateUserAction, {
    success: false,
    message: "",
  });

  useToast({ state });

  const formData = useForm<AccountUpdateType>({
    defaultValues: InitialValue,
    resolver: zodResolver(AccountUpdateSchema),
  });

  const { control, handleSubmit } = formData;

  const onSubmit = async (data: AccountUpdateType) => {
    setIsPending(true);

    const form = new FormData();

    for (const key in data) {
      const value = data[key as keyof AccountUpdateType];
      if (value instanceof File) {
        if (value !== undefined) {
          const uploaded = await uploadFile(data.image as File);
          form.append(key, uploaded.name);
        }
      } else if (value !== undefined) {
        if (key != "image") {
          form.append(key, value.toString());
        }
      }
    }

    startTransition(() => {
      formAction({ formData: form, userId: session?.user?.id as string });
    });
  };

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
    if (state?.success) {
      refetch();
      formData.reset({
        ...splitName(state.data?.name || ""),
        phone: state.data?.phone,
        image: state.data?.image || "",
      });
    } else if (state.success === false) {
      formData.reset({
        ...splitName(session?.user.name || ""),
        phone: session?.user.phone,
        image: session?.user.image || "",
      });
    }
    setIsPending(false);
  }, [state, router]);

  return { control, handleSubmit, onSubmit, formData, state, isPending };
};
