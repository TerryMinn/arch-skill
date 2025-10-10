import useToast from "@/hooks/use-toast";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQueryClient } from "@tanstack/react-query";
import { startTransition, useActionState, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useSearchParams } from "next/navigation";
import { findSpecificProviderUrl, getQueryParam } from "@/lib/utils";
import { ActionState, PaginationQuery, UrlsType } from "@/types";
import { uploadFile } from "@/lib/storage";
import {
  CreateAgentSchema,
  CreateAgentType,
  ResponseAgent,
} from "@/types/agent";
import { updateAgentAction } from "@/actions/agent.actions";
import { Agent } from "@/generated/prisma";

const initalValue: CreateAgentType = {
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

type EditAgentMutationType = {
  isOpen: boolean;
  onOpenChange: () => void;
  agent: Agent;
};

const updateAgentWithImage = async (
  prevState: ActionState,
  payload: { formData: FormData; agentId: string }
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

    return await updateAgentAction(prevState, {
      agentId: payload.agentId,
      formData: payload.formData,
    });
  } catch (error) {
    console.error("Error in updateAgentWithImage:", error);
    return {
      success: false,
      message:
        error instanceof Error ? error.message : "Failed to create agent",
    };
  }
};

const useEditAgentMutation = ({
  onOpenChange,
  agent,
}: EditAgentMutationType) => {
  const queryClient = useQueryClient();

  const queryParams = useSearchParams();
  const query = getQueryParam(queryParams) as PaginationQuery;

  const [disable, setDisable] = useState(false);
  const [state, formAction, isPending] = useActionState(updateAgentWithImage, {
    success: false,
    message: "",
  });

  useToast({ state });

  const formData = useForm({
    defaultValues: initalValue,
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
    if (agent) {
      formData.reset({
        confirm: false,
        ...agent,
        facebookUrl: findSpecificProviderUrl("facebook", agent.urls as UrlsType)
          ?.url,
      });
    }
  }, [agent, formData]);

  useEffect(() => {
    if (!isPending && state.message) {
      queryClient.invalidateQueries({ queryKey: ["agent", query] });
    }
  }, [state]);

  const onSubmit = async (data: CreateAgentType) => {
    const previousData = queryClient.getQueryData(["agent", {}]);

    try {
      const form = new FormData();

      let previewImage: string = "";

      if (data.agentProfileUrl && data.agentProfileUrl instanceof File) {
        previewImage = URL.createObjectURL(data.agentProfileUrl as File);
      }

      queryClient.setQueryData(["agent", query], (preData: ResponseAgent) => {
        return {
          ...preData,
          data: preData.data.map((ele) =>
            ele.id == agent.id
              ? {
                  ...ele,
                  ...data,
                  agentProfileUrl: previewImage || ele.agentProfileUrl,
                  urls: [
                    {
                      provider: "facebook",
                      url: data.facebookUrl,
                    },
                  ],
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
        formAction({ agentId: agent.id, formData: form });
      });
      onOpenChange();
    } catch (error) {
      queryClient.setQueryData(["agent", query], previousData);
      console.log(error);
    }
  };

  return { formData, onSubmit, disable, isPending };
};

export default useEditAgentMutation;
