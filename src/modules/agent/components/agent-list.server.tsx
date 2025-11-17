import { getAgentsAction } from "@/actions/agent.actions";
import { PropertyType, Region } from "@/generated/prisma";
import { cn } from "@/lib/utils";
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";
import AgentTable from "./agent-table.client";

const AgentList = async ({
  regions,
  propertyTypes,
}: {
  regions: Region[];
  propertyTypes: PropertyType[];
}) => {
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
        <AgentTable regions={regions} propertyTypes={propertyTypes} />
      </HydrationBoundary>
    </div>
  );
};

export default AgentList;
