import useToast from "@/hooks/use-toast";
import { ResponseUser, UserI } from "@/types/user";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQueryClient } from "@tanstack/react-query";
import { startTransition, useActionState, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useSearchParams } from "next/navigation";
import { getQueryParam } from "@/lib/utils";
import { ActionState, PaginationQuery } from "@/types";
import { uploadFile } from "@/lib/storage";
import { CreateAgentSchema, CreateAgentType } from "@/types/agent";
import { createAgentAction } from "@/actions/agent.actions";

const initialValue: CreateAgentType = {
  agentPhoneNumber: "",
  bio: "",
  companyName: "",
  experienceYears: "",
  facebookUrl: "",
  idNumber: "",
  license: "",
  name: "",
  agentProfileUrl: undefined,
};

type SetAgentMutationType = {
  isOpen: boolean;
  onOpenChange: () => void;
  user: UserI;
};

const createAgentWithImage = async (
  prevState: ActionState,
  payload: { formData: FormData; userId: string }
): Promise<{ success: boolean; message: string }> => {
  try {
    const formData = payload.formData;

    const imageFile = formData.get("agentProfileUrl") as File;

    let agentProfileUrl = "";

    if (imageFile && imageFile instanceof File && imageFile.size > 0) {
      const uploaded = await uploadFile(imageFile);
      agentProfileUrl = uploaded.name;
    }

    payload.formData.append("agentProfileUrl", agentProfileUrl);

    return await createAgentAction(prevState, {
      userId: payload.userId,
      formData: payload.formData,
    });
  } catch (error) {
    console.error("Error in createAgentWithImage:", error);
    return {
      success: false,
      message:
        error instanceof Error ? error.message : "Failed to create agent",
    };
  }
};

const useSetAgentMutation = ({
  isOpen,
  onOpenChange,
  user,
}: SetAgentMutationType) => {
  const queryClient = useQueryClient();

  const queryParams = useSearchParams();
  const query = getQueryParam(queryParams) as PaginationQuery;

  const [disable, setDisable] = useState(false);
  const [state, formAction, isPending] = useActionState(createAgentWithImage, {
    success: false,
    message: "",
  });

  useToast({ state });

  const formData = useForm({
    defaultValues: initialValue,
    resolver: zodResolver(CreateAgentSchema),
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
      formData.reset(initialValue);
    }
  }, [isOpen, formData]);

  useEffect(() => {
    if (!isPending && state.message) {
      queryClient.invalidateQueries({ queryKey: ["user", query] });
    }
  }, [state]);

  useEffect(() => {
    if (user) {
      formData.reset({
        ...initialValue,
        agentPhoneNumber: user.phone,
        agentProfileUrl: user.image || undefined,
        name: user.name,
      });
    } else {
      formData.reset(initialValue);
    }
  }, [user]);

  const onSubmit = async (data: CreateAgentType) => {
    const previousData = queryClient.getQueryData(["user", {}]);

    try {
      const form = new FormData();
      queryClient.setQueryData(["user", query], (preData: ResponseUser) => {
        return {
          ...preData,
          data: preData.data.map((ele) =>
            ele.id == user.id
              ? {
                  ...ele,
                  isAgent: true,
                }
              : ele
          ),
        };
      });

      for (const key in data) {
        const value = data[key as keyof CreateAgentType];

        if (value !== undefined && key !== "confirm") {
          if (key === "agentProfileUrl" && value instanceof File) {
            form.append(key, value);
          } else if (key !== "agentProfileUrl") {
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
  };

  return { formData, onSubmit, disable, isPending };
};

export default useSetAgentMutation;
