import { getTransactionsAction } from "@/actions/transaction.actions";
import { cn } from "@/lib/utils";
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";
import TransactionTable from "./transaction-table.client";

const TransactionList = async () => {
  const queryClient = new QueryClient();

  await queryClient.prefetchQuery({
    queryKey: ["transactions", {}],
    queryFn: async () => {
      const res = await getTransactionsAction({});
      return res;
    },
  });

  return (
    <div className={cn("flex items-center gap-3 bg-background px-4 sm:gap-4 ")}>
      <HydrationBoundary state={dehydrate(queryClient)}>
        <TransactionTable />
      </HydrationBoundary>
    </div>
  );
};

export default TransactionList;
