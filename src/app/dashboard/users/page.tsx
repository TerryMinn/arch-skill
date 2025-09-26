import SideBarHeader from "@/components/layout/sidebar-header.client";
import SectionHeader from "@/components/shared/section-header.server";
import UserList from "@/modules/user/components/user-list.server";
import UserMutate from "@/modules/user/components/user-mutate.client";
import UserTableLoader from "@/modules/user/components/user-table-loader.client";
import React, {Suspense} from "react";

const PropertyUser = () => {
    return (
        <div className="w-full h-full ">
            <SideBarHeader/>
            <SectionHeader
                title="Users"
                des="Manage your users and their roles here."
            >
                <UserMutate/>
            </SectionHeader>
            <Suspense fallback={<UserTableLoader/>}>
                <UserList/>
            </Suspense>
        </div>
    );
};

export default PropertyUser;
