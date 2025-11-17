import { getUsersAction } from "@/actions/user.actions";
import { PropertyType, Region } from "@/generated/prisma";
import { cn } from "@/lib/utils";
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";
import UserTable from "./user-table.client";

const UserList = async ({
  regions,
  propertyTypes,
}: {
  regions: Region[];
  propertyTypes: PropertyType[];
}) => {
  const queryClient = new QueryClient();

  await queryClient.prefetchQuery({
    queryKey: ["user", {}],
    queryFn: async () => {
      const res = await getUsersAction({});
      return res;
    },
  });

  return (
    <div className={cn("flex items-center gap-3 bg-background px-4 sm:gap-4 ")}>
      <HydrationBoundary state={dehydrate(queryClient)}>
        <UserTable regions={regions} propertyTypes={propertyTypes} />
      </HydrationBoundary>
    </div>
  );
};

export default UserList;
