import { getPropertiesAction } from "@/actions/property.actions";
import { cn } from "@/lib/utils";
import { PropertyListingType } from "@/types/property";
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";
import PropertyTable from "./property-table.client";

const PropertyList = async ({
  listType,
}: {
  listType: PropertyListingType;
}) => {
  const queryClient = new QueryClient();

  await queryClient.prefetchQuery({
    queryKey: ["property", listType, {}],
    queryFn: async () => {
      const res = await getPropertiesAction({}, listType == "PENDING");
      return res;
    },
  });

  return (
    <div className={cn("flex items-center gap-3 bg-background px-4 sm:gap-4 ")}>
      <HydrationBoundary state={dehydrate(queryClient)}>
        <PropertyTable listType={listType} />
      </HydrationBoundary>
    </div>
  );
};

export default PropertyList;
