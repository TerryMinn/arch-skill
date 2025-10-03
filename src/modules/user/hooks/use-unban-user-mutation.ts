"use client";

import { unbanUserAction } from "@/actions/user.actions";
import { UserI } from "@/types/user";
import { useState } from "react";
import { toast } from "sonner";

type PropsType = {
  user: UserI;
  onOpenChange: () => void;
};

const useUnbanUserMutation = ({ user, onOpenChange }: PropsType) => {
  const [isPending, setIsPending] = useState(false);

  const unban = async () => {
    setIsPending(true);
    try {
      await unbanUserAction(user.id);

      toast.success("Successfully unban the user");
    } catch (error) {
      toast.error((error as Error).message || "Error while unbanning the user");
    } finally {
      onOpenChange();

      setIsPending(false);
    }
  };

  return { unban, isPending };
};

export default useUnbanUserMutation;
