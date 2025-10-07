"use client";

import { deleteUserAction } from "@/actions/user.actions";
import useToast from "@/hooks/use-toast";
import { getQueryParam } from "@/lib/utils";
import { PaginationQuery } from "@/types";
import { ResponseUser, UserI } from "@/types/user";
import { useQueryClient } from "@tanstack/react-query";
import { useSearchParams } from "next/navigation";
import { startTransition, useActionState } from "react";

type PropsType = {
  user: UserI;
  onOpenChange: () => void;
};

const useDeleteUserMutation = ({ user, onOpenChange }: PropsType) => {
  const queryClient = useQueryClient();

  const queryParams = useSearchParams();
  const query = getQueryParam(queryParams) as PaginationQuery;

  const [state, formAction] = useActionState(deleteUserAction, {
    success: false,
    message: "",
  });

  useToast({ state });

  const handleDelete = async () => {
    const previousData = queryClient.getQueryData(["user", {}]);

    try {
      queryClient.setQueryData(["user", query], (preData: ResponseUser) => {
        return {
          ...preData,
          data: preData.data.filter((ele) => ele.id != user.id),
        };
      });

      startTransition(() => {
        formAction(user.id);
      });
      onOpenChange();
    } catch (error) {
      console.log("Error:", error);
      queryClient.setQueryData(["user", query], previousData);
    } finally {
      queryClient.invalidateQueries({ queryKey: ["user", query] });
    }
  };

  return { handleDelete };
};

export default useDeleteUserMutation;
