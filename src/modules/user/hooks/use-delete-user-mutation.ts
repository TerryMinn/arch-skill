"use client";

import { sendVerificationEmailAction } from "@/actions/auth.actions";
import { deleteUserAction } from "@/actions/user.actions";
import { getQueryParam } from "@/lib/utils";
import { PaginationQuery } from "@/types";
import { ResponseUser, UserI } from "@/types/user";
import { useQueryClient } from "@tanstack/react-query";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

type PropsType = {
  user: UserI;
  onOpenChange: () => void;
};

const useDeleteUserMutation = ({ user, onOpenChange }: PropsType) => {
  const [isPending, setIsPending] = useState(false);
  const queryClient = useQueryClient();

  const queryParams = useSearchParams();
  const query = getQueryParam(queryParams) as PaginationQuery;

  const send = async () => {
    setIsPending(true);

    try {
      await deleteUserAction(user.id);
      queryClient.setQueryData(["user", query], (preData: ResponseUser) => {
        return {
          ...preData,
          data: preData.data.filter((ele) => ele.id != user.id),
        };
      });
      toast.success("User deleted successfully");
    } catch (error) {
      console.log("Error:", error);
      toast.error((error as Error).message || "Error while deleting the user");
    } finally {
      queryClient.invalidateQueries({ queryKey: ["user", query] });

      onOpenChange();
      setIsPending(false);
    }
  };

  return { send, isPending };
};

export default useDeleteUserMutation;
