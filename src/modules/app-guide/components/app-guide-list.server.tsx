import { getAppGuidesAction } from "@/actions/app-guide.actions";
import { cn } from "@/lib/utils";
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";
import AppGuideTable from "./app-guide-table.client";

const AppGuideList = async () => {
  const queryClient = new QueryClient();

  await queryClient.prefetchQuery({
    queryKey: ["app-guide", {}],
    queryFn: async () => {
      const res = await getAppGuidesAction({});
      return res;
    },
  });

  return (
    <div className={cn("flex items-center gap-3 bg-background px-4 sm:gap-4 ")}>
      <HydrationBoundary state={dehydrate(queryClient)}>
        <AppGuideTable />
      </HydrationBoundary>
    </div>
  );
};

export default AppGuideList;
