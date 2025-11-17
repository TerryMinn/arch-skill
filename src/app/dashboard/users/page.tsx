import { getPropertyTypes } from "@/actions/property.actions";
import { getRegions } from "@/actions/region.actions";
import SideBarHeader from "@/components/layout/sidebar-header.client";
import SectionHeader from "@/components/shared/section-header.server";
import UserList from "@/modules/user/components/user-list.server";
import UserMutate from "@/modules/user/components/user-mutate.client";
import UserTableLoader from "@/modules/user/components/user-table-loader.client";
import { getTranslations } from "next-intl/server";
import { Suspense } from "react";

const PropertyUser = async () => {
  const [t, propertyTypeData, regionData] = await Promise.all([
    getTranslations("Users"),
    getPropertyTypes(),
    getRegions(),
  ]);

  return (
    <div className="w-full h-full ">
      <SideBarHeader />
      <SectionHeader title={t("title")} des={t("description")}>
        <UserMutate />
      </SectionHeader>
      <Suspense fallback={<UserTableLoader />}>
        <UserList
          propertyTypes={propertyTypeData.data}
          regions={regionData.data}
        />
      </Suspense>
    </div>
  );
};

export default PropertyUser;
