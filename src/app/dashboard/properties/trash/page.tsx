import SideBarHeader from "@/components/layout/sidebar-header.client";
import SectionHeader from "@/components/shared/section-header.server";
import PropertyList from "@/modules/property/components/properties-list.server";
import PropertyMutate from "@/modules/property/components/property-mutate";
import UserTableLoader from "@/modules/user/components/user-table-loader.client";
import { useTranslations } from "next-intl";
import { Suspense } from "react";

const Properties = () => {
  const t = useTranslations("Properties");

  return (
    <div className="w-full h-full ">
      <SideBarHeader />
      <SectionHeader title={t("trashTitle")} des={t("trashDescription")}>
        <PropertyMutate listType={"TRASH"} />
      </SectionHeader>
      <Suspense fallback={<UserTableLoader />}>
        <PropertyList listType={"TRASH"} />
      </Suspense>
    </div>
  );
};

export default Properties;
