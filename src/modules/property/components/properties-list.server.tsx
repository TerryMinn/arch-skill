import { cn } from "@/lib/utils";
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";
import React from "react";
import { getPropertiesAction } from "@/actions/property.actions";
import PropertyTable from "./property-table.client";

const PropertyList = async ({
  isOnlyPending = false,
}: {
  isOnlyPending?: boolean;
}) => {
  const queryClient = new QueryClient();

  await queryClient.prefetchQuery({
    queryKey: ["property", {}],
    queryFn: async () => {
      const res = await getPropertiesAction({}, isOnlyPending);
      return res;
    },
  });

  return (
    <div className={cn("flex items-center gap-3 bg-background px-4 sm:gap-4 ")}>
      <HydrationBoundary state={dehydrate(queryClient)}>
        <PropertyTable isOnlyPending={isOnlyPending} />
      </HydrationBoundary>
    </div>
  );
};

export default PropertyList;
