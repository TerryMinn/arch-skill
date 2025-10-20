import SideBarHeader from "@/components/layout/sidebar-header.client";
import SectionHeader from "@/components/shared/section-header.server";
import PropertyList from "@/modules/property/components/properties-list.server";
import UserTableLoader from "@/modules/user/components/user-table-loader.client";
import React, { Suspense } from "react";

const Properties = () => {
  return (
    <div className="w-full h-full ">
      <SideBarHeader />
      <SectionHeader
        title="Properties"
        des="Manage your properties and their informations here."
      ></SectionHeader>
      <Suspense fallback={<UserTableLoader />}>
        <PropertyList isOnlyPending={true} />
      </Suspense>
    </div>
  );
};

export default Properties;
