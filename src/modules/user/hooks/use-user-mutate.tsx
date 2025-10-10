import { createUserAction } from "@/actions/user.actions";
import useToast from "@/hooks/use-toast";
import { AddNewUserSchema, AddNewUserType, ResponseUser } from "@/types/user";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQueryClient } from "@tanstack/react-query";
import { startTransition, useActionState, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useSearchParams } from "next/navigation";
import { getQueryParam } from "@/lib/utils";
import { ActionState, PaginationQuery } from "@/types";
import { uploadFile } from "@/lib/storage";

const initalValue: AddNewUserType = {
  first_name: "",
  last_name: "",
  email: "",
  password: "",
  image: undefined,
  phone: "",
  confirmPassword: "",
};

type UserMutateType = {
  isOpen: boolean;
  onOpenChange: () => void;
};

const createUserWithImage = async (
  prevState: ActionState,
  formData: FormData
): Promise<{ success: boolean; message: string }> => {
  try {
    const imageFile = formData.get("image") as File;

    let imageUrl = "";

    if (imageFile && imageFile instanceof File && imageFile.size > 0) {
      const uploaded = await uploadFile(imageFile);
      imageUrl = uploaded.name;
    }

    const userFormData = new FormData();

    for (const [key, value] of formData.entries()) {
      if (key !== "image") {
        userFormData.append(key, value);
      }
    }

    if (imageUrl) {
      userFormData.append("image", imageUrl);
    }

    return await createUserAction(prevState, userFormData);
  } catch (error) {
    console.error("Error in createWithImage:", error);
    return {
      success: false,
      message: error instanceof Error ? error.message : "Failed to create user",
    };
  }
};

const useUserMutate = ({ isOpen, onOpenChange }: UserMutateType) => {
  const queryClient = useQueryClient();

  const queryParams = useSearchParams();
  const query = getQueryParam(queryParams) as PaginationQuery;

  const [disable, setDisable] = useState(false);
  const [state, formAction, isPending] = useActionState(createUserWithImage, {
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

  useEffect(() => {
    if (!isPending && state.message) {
      queryClient.invalidateQueries({ queryKey: ["user", query] });
    }
  }, [state]);

  const onSubmit = async (data: AddNewUserType) => {
    const previousData = queryClient.getQueryData(["user", {}]);

    try {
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

        if (value !== undefined && key !== "confirm") {
          if (key === "image" && value instanceof File) {
            form.append(key, value);
          } else if (key !== "image") {
            form.append(key, value.toString());
          }
        }
      }

      startTransition(() => {
        formAction(form);
      });
      onOpenChange();
    } catch (error) {
      queryClient.setQueryData(["user", query], previousData);
      console.log(error);
    }
  };

  return { formData, onSubmit, disable, isPending };
};

export default useUserMutate;
