import SideBarHeader from "@/components/layout/sidebar-header.client";
import SectionHeader from "@/components/shared/section-header.server";
import PaymentSystemList from "@/modules/payment-systems/components/payment-system-list.server";
import PaymentSystemMutate from "@/modules/payment-systems/components/payment-system-mutate.client";
import UserTableLoader from "@/modules/user/components/user-table-loader.client";
import { useTranslations } from "next-intl";
import { Suspense } from "react";

const PaymentSystems = () => {
  const t = useTranslations("PaymentSystems");

  return (
    <div className="w-full h-full ">
      <SideBarHeader />
      <SectionHeader title={t("title")} des={t("description")}>
        <PaymentSystemMutate />
      </SectionHeader>
      <Suspense fallback={<UserTableLoader />}>
        <PaymentSystemList />
      </Suspense>
    </div>
  );
};

export default PaymentSystems;
