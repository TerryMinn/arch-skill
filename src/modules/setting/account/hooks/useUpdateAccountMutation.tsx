"use client"

import { useRouter } from "next/navigation";
import {  useActionState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AccountUpdateSchema, AccountUpdateType } from "@/types/user";
import { loginAction } from "@/actions/auth.actions";
import { toast } from "sonner";

const InitialValue = {
    first_name: "",
    last_name: "",
    phone: "",
}

export const useUpdateAccountMutation = () => {
  const router = useRouter();
  const [state, isPending] = useActionState(loginAction, undefined);
   const formData = useForm<AccountUpdateType>({
         defaultValues: InitialValue,
            resolver: zodResolver(AccountUpdateSchema),
    })

      const { control, handleSubmit } = formData;


  const onSubmit = async (_: AccountUpdateType) => {
    try {
      
    } catch (e) {
      console.log(e);
    }
  };

  useEffect(() => {
    if (state?.success) {
      toast.success("Update successful");
    }
  }, [state, router]);

  return { control, handleSubmit, onSubmit, isPending, formData, state };
};
