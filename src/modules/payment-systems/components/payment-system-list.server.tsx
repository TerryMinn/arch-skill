import { getPaymentSystemAction } from "@/actions/payment-system.action";
import { cn } from "@/lib/utils";
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";
import PaymentSystemTable from "./payment-system-table.client";

const PaymentSystemList = async () => {
  const queryClient = new QueryClient();

  await queryClient.prefetchQuery({
    queryKey: ["payment-system", {}],
    queryFn: async () => {
      const res = await getPaymentSystemAction({});
      return res;
    },
  });

  return (
    <div className={cn("flex items-center gap-3 bg-background px-4 sm:gap-4 ")}>
      <HydrationBoundary state={dehydrate(queryClient)}>
        <PaymentSystemTable />
      </HydrationBoundary>
    </div>
  );
};

export default PaymentSystemList;
