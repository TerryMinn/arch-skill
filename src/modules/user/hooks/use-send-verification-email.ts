"use client";

import { sendVerificationEmailAction } from "@/actions/auth.actions";
import useToast from "@/hooks/use-toast";
import { UserI } from "@/types/user";
import { startTransition, useActionState, useEffect } from "react";

type PropsType = {
  user: UserI;
  onOpenChange: () => void;
};

const useSendVerificationEmail = ({ user, onOpenChange }: PropsType) => {
  const [state, formAction, isPending] = useActionState(
    sendVerificationEmailAction,
    {
      message: "",
      success: false,
    }
  );

  useToast({ state });

  useEffect(() => {
    if (state.success && !isPending) {
      onOpenChange();
    }
  }, [state]);

  const handleSend = async () => {
    try {
      startTransition(() => {
        formAction(user.email);
      });
    } catch (error) {
      console.log("Error:", error);
    } finally {
    }
  };

  return { handleSend, isPending };
};

export default useSendVerificationEmail;
