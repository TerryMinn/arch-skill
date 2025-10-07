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

const updateUserWithImage = async (
  prevState: { success: boolean; message: string },
  { userId, formData }: { userId: string; formData: FormData }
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

    return await updateUserAction(prevState, {
      userId,
      formData: userFormData,
    });
  } catch (error) {
    console.error("Error in updateUserWithImage:", error);
    return {
      success: false,
      message: error instanceof Error ? error.message : "Failed to update user",
    };
  }
};

const useEditUserMutation = ({ onOpenChange, user }: UserMutateType) => {
  const queryClient = useQueryClient();

  const queryParams = useSearchParams();
  const query = getQueryParam(queryParams) as PaginationQuery;

  const [disable, setDisable] = useState(false);
  const [state, formAction, isPending] = useActionState(updateUserWithImage, {
    success: false,
    message: "",
  });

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
    if (!isPending && state.message) {
      queryClient.invalidateQueries({ queryKey: ["user", query] });
    }
  }, [state]);

  const onSubmit = async (data: UpdateUserType) => {
    const previousData = queryClient.getQueryData(["user", {}]);
    const form = new FormData();
    let previewImage: string = "";

    if (data.image && data.image instanceof File) {
      previewImage = URL.createObjectURL(data.image as File);
    }

    queryClient.setQueryData(["user", query], (preData: ResponseUser) => {
      return {
        ...preData,
        data: preData.data.map((ele) =>
          ele.id == user.id
            ? {
                ...ele,
                name: data.first_name + " " + data.last_name,
                phone: data.phone,
                image: previewImage || ele.image,
              }
            : ele
        ),
      };
    });

    try {
      for (const key in data) {
        const value = data[key as keyof UpdateUserType];

        if (value !== undefined && key !== "confirm") {
          if (key === "image" && value instanceof File) {
            form.append(key, value);
          } else if (key !== "image") {
            form.append(key, value.toString());
          }
        }
      }

      startTransition(() => {
        formAction({ userId: user.id, formData: form });
      });
      onOpenChange();
    } catch (error) {
      queryClient.setQueryData(["user", query], previousData);
      console.log(error);
    }
    // finally {
    //   queryClient.invalidateQueries({ queryKey: ["user", query] });
    // }
  };

  return { formData, onSubmit, disable, isPending };
};

export default useEditUserMutation;
