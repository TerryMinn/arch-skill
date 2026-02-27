import SideBarHeader from "@/components/layout/sidebar-header.client";
import SectionHeader from "@/components/shared/section-header.server";
import AppGuideList from "@/modules/app-guide/components/app-guide-list.server";
import AppGuideMutate from "@/modules/app-guide/components/app-guide-mutate.client";
import UserTableLoader from "@/modules/user/components/user-table-loader.client";
import { useTranslations } from "next-intl";
import { Suspense } from "react";

const AppGuidePage = () => {
  const t = useTranslations("AppGuide");

  return (
    <div className="w-full h-full ">
      <SideBarHeader />
      <SectionHeader title={t("title")} des={t("description")}>
        <AppGuideMutate />
      </SectionHeader>
      <Suspense fallback={<UserTableLoader />}>
        <AppGuideList />
      </Suspense>
    </div>
  );
};

export default AppGuidePage;
