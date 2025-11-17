import SideBarHeader from "@/components/layout/sidebar-header.client";
import SectionHeader from "@/components/shared/section-header.server";
import { Suspense } from "react";

import GeneralStats from "@/modules/dashboard/components/general-stats.server";
import { OverViewRevenueCardSkeleton } from "@/modules/dashboard/components/overview-revenue-card.client";
import OverViewRevenueServerCard from "@/modules/dashboard/components/overview-revenue-server-card.server";
import {
  RecentPropertiesCard,
  RecentPropertiesCardSkeleton,
} from "@/modules/dashboard/components/recent-properties-card.server";
import { useTranslations } from "next-intl";
const Dashboard = () => {
  const t = useTranslations("Dashboard");

  return (
    <div className="w-full h-full">
      <SideBarHeader />
      <SectionHeader
        title={t("dashboard")}
        des={t("description")}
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
