import SideBarHeader from "@/components/layout/sidebar-header.client";
import SectionHeader from "@/components/shared/section-header.server";
import UserMutate from "@/modules/user/components/user-mutate.client";
import React from "react";

const PropertyUser = () => {
  return (
    <div className="w-full h-full">
      <SideBarHeader />
      <SectionHeader
        title="Users"
        des="Manage your users and their roles here."
      >
        <UserMutate />
      </SectionHeader>
    </div>
  );
};

export default PropertyUser;
