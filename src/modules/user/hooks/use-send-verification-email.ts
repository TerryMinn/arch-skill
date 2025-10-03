"use client";

import { sendVerificationEmailAction } from "@/actions/auth.actions";
import { UserI } from "@/types/user";
import { useState } from "react";
import { toast } from "sonner";

type PropsType = {
  user: UserI;
  onOpenChange: () => void;
};

const useSendVerificationEmail = ({ user, onOpenChange }: PropsType) => {
  const [isPending, setIsPending] = useState(false);

  const send = async () => {
    setIsPending(true);
    try {
      await sendVerificationEmailAction(user.email);
      toast.success("Verification email sent successfully");
    } catch (error) {
      console.log("Error:", error);
      toast.error(
        (error as Error).message || "Error sending verification email"
      );
    } finally {
      onOpenChange();
      setIsPending(false);
    }
  };

  return { send, isPending };
};

export default useSendVerificationEmail;
