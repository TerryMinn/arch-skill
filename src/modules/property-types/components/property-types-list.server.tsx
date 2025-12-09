import { getPropertyTypesAction } from "@/actions/property-types.action";
import { cn } from "@/lib/utils";
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";
import PropertyTypesTable from "./property-types-table.client";

const PropertyTypesList = async () => {
  const queryClient = new QueryClient();

  await queryClient.prefetchQuery({
    queryKey: ["property-type", {}],
    queryFn: async () => {
      return getPropertyTypesAction({});
    },
  });

  return (
    <div className={cn("flex items-center gap-3 bg-background px-4 sm:gap-4 ")}>
      <HydrationBoundary state={dehydrate(queryClient)}>
        <PropertyTypesTable />
      </HydrationBoundary>
    </div>
  );
};

export default PropertyTypesList;
