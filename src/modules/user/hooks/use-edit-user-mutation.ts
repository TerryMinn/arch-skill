import { updateUserAction } from "@/actions/user.actions";
import useToast from "@/hooks/use-toast";
import {
  ResponseUser,
  UpdateUserSchema,
  UpdateUserType,
  UserI,
} from "@/types/user";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQueryClient } from "@tanstack/react-query";
import { startTransition, useActionState, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useSearchParams } from "next/navigation";
import { getQueryParam, splitName } from "@/lib/utils";
import { PaginationQuery } from "@/types";
import { uploadFile } from "@/lib/storage";

const initalValue: UpdateUserType = {
  first_name: "",
  last_name: "",
  image: undefined,
  phone: "",
};

type UserMutateType = {
  isOpen: boolean;
  onOpenChange: () => void;
  user: UserI;
};

const useEditUserMutation = ({ onOpenChange, user }: UserMutateType) => {
  const queryClient = useQueryClient();

  const queryParams = useSearchParams();
  const query = getQueryParam(queryParams) as PaginationQuery;

  const [disable, setDisable] = useState(false);
  const [state, formAction, isLoading] = useActionState(updateUserAction, {
    success: false,
    message: "",
  });

  const [isPending, setIsPending] = useState(false);

  useToast({ state });

  const formData = useForm({
    defaultValues: initalValue,
    resolver: zodResolver(UpdateUserSchema),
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
    if (user) {
      const { first_name, last_name } = splitName(user.name);

      formData.reset({
        confirm: false,
        first_name,
        last_name,
        image: user.image || "",
        phone: user.phone,
      });
    }
  }, [user, formData]);

  useEffect(() => {
    if (!isLoading) {
      if (state.success) {
        setIsPending(false);
        onOpenChange();
      } else if (state.message && !state.success) {
        setIsPending(false);
      }
    }
  }, [state]);

  const onSubmit = async (data: UpdateUserType) => {
    setIsPending(true);
    const previousData = queryClient.getQueryData(["user", {}]);
    const form = new FormData();

    queryClient.setQueryData(["user", query], (preData: ResponseUser) => {
      return {
        ...preData,
        data: preData.data.map((ele) =>
          ele.id == user.id
            ? {
                ...ele,
                name: data.first_name + " " + data.last_name,
                phone: data.phone,
              }
            : ele
        ),
      };
    });

    for (const key in data) {
      const value = data[key as keyof UpdateUserType];
      if (value instanceof File) {
        if (value !== undefined) {
          const uploaded = await uploadFile(data.image as File);
          form.append(key, uploaded.name);
        }
      } else if (value !== undefined && key !== "confirm") {
        if (key != "image") {
          form.append(key, value.toString());
        }
      }
    }

    try {
      startTransition(() => {
        formAction({ userId: user.id, formData: form });
      });
    } catch (error) {
      setIsPending(false);
      queryClient.setQueryData(["user", query], previousData);
      console.log(error);
    } finally {
      queryClient.invalidateQueries({ queryKey: ["user", query] });
    }
  };

  return { formData, onSubmit, disable, isPending };
};

export default useEditUserMutation;
