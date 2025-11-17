import { getPropertyTypes } from "@/actions/property.actions";
import { getRegions } from "@/actions/region.actions";
import SideBarHeader from "@/components/layout/sidebar-header.client";
import SectionHeader from "@/components/shared/section-header.server";
import AgentList from "@/modules/agent/components/agent-list.server";
import AgentMutate from "@/modules/agent/components/agent-mutate";
import UserTableLoader from "@/modules/user/components/user-table-loader.client";
import { getTranslations } from "next-intl/server";
import { Suspense } from "react";

const Agents = async () => {
  const [t, propertyTypeData, regionData] = await Promise.all([
    getTranslations("Agents"),
    getPropertyTypes(),
    getRegions(),
  ]);

  return (
    <div className="w-full h-full ">
      <SideBarHeader />
      <SectionHeader title={t("title")} des={t("description")}>
        <AgentMutate />
      </SectionHeader>
      <Suspense fallback={<UserTableLoader />}>
        <AgentList
          propertyTypes={propertyTypeData.data}
          regions={regionData.data}
        />
      </Suspense>
    </div>
  );
};

export default Agents;
