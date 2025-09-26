import {getUsersAction} from "@/actions/user.actions";
import {cn} from "@/lib/utils";
import {
    dehydrate,
    HydrationBoundary,
    QueryClient,
} from "@tanstack/react-query";
import React from "react";
import UserTable from "./user-table.client";

const UserList = async () => {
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
                <UserTable/>
            </HydrationBoundary>
        </div>
    );
};

export default UserList;
