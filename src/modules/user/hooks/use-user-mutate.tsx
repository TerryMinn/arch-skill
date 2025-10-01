import { createUserAction } from "@/actions/user.actions";
import useToast from "@/hooks/use-toast";
import { AddNewUserSchema, AddNewUserType, ResponseUser } from "@/types/user";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQueryClient } from "@tanstack/react-query";
import { startTransition, useActionState, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useSearchParams } from "next/navigation";
import { getQueryParam } from "@/lib/utils";
import { PaginationQuery } from "@/types";
import { uploadFile } from "@/lib/storage";

const initalValue: AddNewUserType = {
  first_name: "Terry",
  last_name: "Show",
  email: "terry@gmail.com",
  password: "Pokemon@32",
  image: undefined,
  phone: "09453493851",
  confirmPassword: "Pokemon@32",
  confirm: true,
};

type UserMutateType = {
  isOpen: boolean;
  onOpenChange: () => void;
};

const useUserMutate = ({ isOpen, onOpenChange }: UserMutateType) => {
  const queryClient = useQueryClient();

  const queryParams = useSearchParams();
  const query = getQueryParam(queryParams) as PaginationQuery;

  const [disable, setDisable] = useState(false);
  const [state, formAction,isPending] = useActionState(createUserAction, {
    success: false,
    message: "",
  });

  useToast({ state });

  const formData = useForm({
    defaultValues: initalValue,
    resolver: zodResolver(AddNewUserSchema),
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
    if (!isOpen) {
      formData.reset(initalValue);
    }
  }, [isOpen, formData]);

  const onAction = async (data: AddNewUserType) => {
    const previousData = queryClient.getQueryData(["user", {}]);
    const form = new FormData();
    queryClient.setQueryData(["user", query], (preData: ResponseUser) => {
      return {
        ...preData,
        data: [
          {
            ...data,
            id: preData.data.length + 1,
            name: data.first_name + " " + data.last_name,
            createdAt: new Date(),
            updatedAt: new Date(),
          },
          ...preData.data,
        ],
      };
    });

    for (const key in data) {
      const value = data[key as keyof AddNewUserType];
      if (value instanceof File) {
        if (value !== undefined) {
          const uploaded = await uploadFile(data.image as File);
          form.append(key, uploaded.name);
        }
      } else if (value !== undefined && key !== "confirm") {
        form.append(key, value.toString());
      }
    }


    try {
      startTransition(() => {
        formAction(form);
      });
      onOpenChange();
    } catch (error) {
      queryClient.setQueryData(["user", query], previousData);
      console.log(error);
    } finally {
      queryClient.invalidateQueries({ queryKey: ["user", query] });
    }
  };

  return { formData, onAction, disable,isPending };
};

export default useUserMutate;
