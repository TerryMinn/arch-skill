import SideBarHeader from "@/components/layout/sidebar-header.client";
import SectionHeader from "@/components/shared/section-header.server";
import AgentList from "@/modules/agent/components/agent-list.server";
import AgentMutate from "@/modules/agent/components/agent-mutate";
import UserTableLoader from "@/modules/user/components/user-table-loader.client";
import { Suspense } from "react";

const Agents = () => {
  return (
    <div className="w-full h-full ">
      <SideBarHeader />
      <SectionHeader
        title="Agents"
        des="Manage your agents and their informations here."
      >
        <AgentMutate />
      </SectionHeader>
      <Suspense fallback={<UserTableLoader />}>
        <AgentList />
      </Suspense>
    </div>
  );
};

export default Agents;
