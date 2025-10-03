import { banUserAction } from "@/actions/user.actions";
import useToast from "@/hooks/use-toast";
import { BanUserSchema, BanUserType, ResponseUser, UserI } from "@/types/user";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQueryClient } from "@tanstack/react-query";
import { startTransition, useActionState, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useSearchParams } from "next/navigation";
import { getQueryParam } from "@/lib/utils";
import { PaginationQuery } from "@/types";
import { toast } from "sonner";

type UserMutateType = {
  onOpenChange: () => void;
  user: UserI;
};

const useBanUserMutation = ({ onOpenChange, user }: UserMutateType) => {
  const queryClient = useQueryClient();

  const queryParams = useSearchParams();
  const query = getQueryParam(queryParams) as PaginationQuery;

  const [disable, setDisable] = useState(false);
  const [state, formAction, isPending] = useActionState(banUserAction, {
    success: false,
    message: "",
  });

  useToast({ state });

  const formData = useForm({
    resolver: zodResolver(BanUserSchema),
  });

  useEffect(() => {
    const subscription = formData.watch((value) => {
      if (value.confirm) {
        setDisable(false);
      } else {
        setDisable(true);
      }
    });
    return () => subscription.unsubscribe();
  }, [formData]);

  useEffect(() => {
    if (state.success) {
      onOpenChange();
    }
  }, [state]);

  const onSubmit = async (data: BanUserType) => {
    const previousData = queryClient.getQueryData(["user", {}]);
    queryClient.setQueryData(["user", query], (preData: ResponseUser) => {
      return {
        ...preData,
        data: preData.data.map((curUser) => {
          return curUser.id === user.id
            ? { ...user, banned: true, banReason: data.banReason }
            : curUser;
        }),
      };
    });

    try {
      startTransition(() => {
        formAction({ payload: data, userId: user.id });
      });
    } catch (error) {
      queryClient.setQueryData(["user", query], previousData);
      toast.error((error as Error).message || "Failed to ban the user");
    } finally {
      queryClient.invalidateQueries({ queryKey: ["user", query] });
    }
  };

  return { formData, onSubmit, disable, isPending };
};

export default useBanUserMutation;
