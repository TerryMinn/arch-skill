import SideBarHeader from "@/components/layout/sidebar-header.client";
import SectionHeader from "@/components/shared/section-header.server";
import AgentList from "@/modules/agent/components/agent-list.server";
import UserTableLoader from "@/modules/user/components/user-table-loader.client";
import React, { Suspense } from "react";

const Agents = () => {
  return (
    <div className="w-full h-full ">
      <SideBarHeader />
      <SectionHeader
        title="Agents"
        des="Manage your agents and their informations here."
      ></SectionHeader>
      <Suspense fallback={<UserTableLoader />}>
        <AgentList />
      </Suspense>
    </div>
  );
};

export default Agents;
