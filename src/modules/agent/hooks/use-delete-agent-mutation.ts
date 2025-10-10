"use client";

import { deleteAgentAction } from "@/actions/agent.actions";
import { Agent } from "@/generated/prisma";
import useToast from "@/hooks/use-toast";
import { getQueryParam } from "@/lib/utils";
import { PaginationQuery } from "@/types";
import { ResponseAgent } from "@/types/agent";
import { useQueryClient } from "@tanstack/react-query";
import { useSearchParams } from "next/navigation";
import { startTransition, useActionState } from "react";

type PropsType = {
  agent: Agent;
  onOpenChange: () => void;
};

const useDeleteAgentMutation = ({ agent, onOpenChange }: PropsType) => {
  const queryClient = useQueryClient();

  const queryParams = useSearchParams();
  const query = getQueryParam(queryParams) as PaginationQuery;

  const [state, formAction] = useActionState(deleteAgentAction, {
    success: false,
    message: "",
  });

  useToast({ state });

  const onSubmit = async () => {
    const previousData = queryClient.getQueryData(["agent", {}]);

    try {
      queryClient.setQueryData(["agent", query], (preData: ResponseAgent) => {
        return {
          ...preData,
          data: preData.data.filter((ele) => ele.id != agent.id),
        };
      });

      startTransition(() => {
        formAction(agent.id);
      });
      onOpenChange();
    } catch (error) {
      console.log("Error:", error);
      queryClient.setQueryData(["agent", query], previousData);
    } finally {
      queryClient.invalidateQueries({ queryKey: ["agent", query] });
    }
  };

  return { onSubmit };
};

export default useDeleteAgentMutation;
