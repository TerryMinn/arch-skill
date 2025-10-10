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
      formData.reset({
        banReason: "",
        confirm: false,
      });
    }
  }, [state]);

  const onSubmit = async (data: BanUserType) => {
    const previousData = queryClient.getQueryData(["user", {}]);

    try {
      queryClient.setQueryData(["user", query], (preData: ResponseUser) => {
        return {
          ...preData,
          data: preData.data.map((ele) => {
            return ele.id === user.id
              ? { ...ele, banned: true, banReason: data.banReason }
              : ele;
          }),
        };
      });

      startTransition(() => {
        formAction({ payload: data, userId: user.id });
      });
      onOpenChange();
    } catch (error) {
      console.error("Error: ", error);
      queryClient.setQueryData(["user", query], previousData);
    } finally {
      queryClient.invalidateQueries({ queryKey: ["user", query] });
    }
  };

  return { formData, onSubmit, disable, isPending };
};

export default useBanUserMutation;
