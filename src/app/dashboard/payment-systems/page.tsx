import SideBarHeader from "@/components/layout/sidebar-header.client";
import SectionHeader from "@/components/shared/section-header.server";
import PaymentSystemList from "@/modules/payment-systems/components/payment-system-list.server";
import PaymentSystemMutate from "@/modules/payment-systems/components/payment-system-mutate.client";
import UserTableLoader from "@/modules/user/components/user-table-loader.client";
import { Suspense } from "react";

const PaymentSystems = () => {
  return (
    <div className="w-full h-full ">
      <SideBarHeader />
      <SectionHeader
        title="Payment Systems"
        des="Manage your payment informations here."
      >
        <PaymentSystemMutate />
      </SectionHeader>
      <Suspense fallback={<UserTableLoader />}>
        <PaymentSystemList />
      </Suspense>
    </div>
  );
};

export default PaymentSystems;
