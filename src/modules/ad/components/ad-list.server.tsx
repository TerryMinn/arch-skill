import { getAdsAction } from "@/actions/ad.actions";
import { cn } from "@/lib/utils";
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";
import AdTable from "./ad-table.client";

const AdList = async () => {
  const queryClient = new QueryClient();

  await queryClient.prefetchQuery({
    queryKey: ["ad", {}],
    queryFn: async () => {
      const res = await getAdsAction({});
      return res;
    },
  });

  return (
    <div className={cn("flex items-center gap-3 bg-background px-4 sm:gap-4 ")}>
      <HydrationBoundary state={dehydrate(queryClient)}>
        <AdTable />
      </HydrationBoundary>
    </div>
  );
};

export default AdList;
