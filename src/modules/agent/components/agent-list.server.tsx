import { cn } from "@/lib/utils";
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";
import React from "react";
import { getAgentsAction } from "@/actions/agent.actions";
import AgentTable from "./agent-table.client";

const AgentList = async () => {
  const queryClient = new QueryClient();

  await queryClient.prefetchQuery({
    queryKey: ["agent", {}],
    queryFn: async () => {
      const res = await getAgentsAction({});
      return res;
    },
  });

  return (
    <div className={cn("flex items-center gap-3 bg-background px-4 sm:gap-4 ")}>
      <HydrationBoundary state={dehydrate(queryClient)}>
        <AgentTable />
      </HydrationBoundary>
    </div>
  );
};

export default AgentList;
