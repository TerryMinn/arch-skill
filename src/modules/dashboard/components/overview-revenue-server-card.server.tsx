import { getMonthlyRevenueAction } from "@/actions/stats.actions";
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";
import { OverViewRevenueCard } from "./overview-revenue-card.client";

const OverViewRevenueServerCard = async () => {
  const queryClient = new QueryClient();

  const currentYear = new Date().getFullYear();

  await queryClient.prefetchQuery({
    queryKey: ["monthly-revenue", currentYear],
    queryFn: async () => {
      const res = await getMonthlyRevenueAction(currentYear);
      return res;
    },
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <OverViewRevenueCard />
    </HydrationBoundary>
  );
};

export default OverViewRevenueServerCard;
