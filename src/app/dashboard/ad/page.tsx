import SideBarHeader from "@/components/layout/sidebar-header.client";
import SectionHeader from "@/components/shared/section-header.server";
import AdMutateClient from "@/modules/ad/components/ad-mutate.client";
import AdTable from "@/modules/ad/components/ad-table.client";
import UserTableLoader from "@/modules/user/components/user-table-loader.client";
import { useTranslations } from "next-intl";
import { Suspense } from "react";

const PaymentSystems = () => {
  const t = useTranslations("Ad");

  return (
    <div className="w-full h-full ">
      <SideBarHeader />
      <SectionHeader title={t("title")} des={t("description")}>
        <AdMutateClient />
      </SectionHeader>
      <Suspense fallback={<UserTableLoader />}>
        <AdTable />
      </Suspense>
    </div>
  );
};

export default PaymentSystems;
