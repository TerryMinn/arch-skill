import SideBarHeader from "@/components/layout/sidebar-header.client";
import SectionHeader from "@/components/shared/section-header.server";
import PropertyTypeMutate from "@/modules/property-types/components/property-type-mutate";
import PropertyTypesList from "@/modules/property-types/components/property-types-list.server";
import UserTableLoader from "@/modules/user/components/user-table-loader.client";
import { useTranslations } from "next-intl";
import { Suspense } from "react";

const Properties = () => {
  const t = useTranslations("PropertyTypes");

  return (
    <div className="w-full h-full ">
      <SideBarHeader />
      <SectionHeader title={t("title")} des={t("description")}>
        <PropertyTypeMutate />
      </SectionHeader>
      <Suspense fallback={<UserTableLoader />}>
        <PropertyTypesList />
      </Suspense>
    </div>
  );
};

export default Properties;
