import SideBarHeader from "@/components/layout/sidebar-header.client";
import SectionHeader from "@/components/shared/section-header.server";
import React, { Suspense } from "react";

import GeneralStats from "@/modules/dashboard/components/general-stats.server";
import { OverViewRevenueCardSkeleton } from "@/modules/dashboard/components/overview-revenue-card.client";
import {
  RecentPropertiesCard,
  RecentPropertiesCardSkeleton,
} from "@/modules/dashboard/components/recent-properties-card.server";
import OverViewRevenueServerCard from "@/modules/dashboard/components/overview-revenue-server-card.server";
const Dashboard = () => {
  return (
    <div className="w-full h-full">
      <SideBarHeader />
      <SectionHeader
        title="Dashboard"
        des="View the application stats here."
      ></SectionHeader>
      <div className="px-4 space-y-4 mt-4 pb-4">
        <GeneralStats />
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-7">
          <Suspense fallback={<OverViewRevenueCardSkeleton />}>
            <OverViewRevenueServerCard />
          </Suspense>
          <Suspense fallback={<RecentPropertiesCardSkeleton />}>
            <RecentPropertiesCard />
          </Suspense>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
