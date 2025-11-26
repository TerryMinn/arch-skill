import SideBarHeader from "@/components/layout/sidebar-header.client";
import SectionHeader from "@/components/shared/section-header.server";
import TransactionList from "@/modules/transactions/components/transaction-list.server";
import TransactionsMutate from "@/modules/transactions/components/transactions-mutate.client";
import UserTableLoader from "@/modules/user/components/user-table-loader.client";
import { useTranslations } from "next-intl";
import { Suspense } from "react";

const TransactionsPage = () => {
  const t = useTranslations("Transactions");

  return (
    <div className="w-full h-full ">
      <SideBarHeader />
      <SectionHeader title={t("title")} des={t("description")}>
        <TransactionsMutate />
      </SectionHeader>
      <Suspense fallback={<UserTableLoader />}>
        <TransactionList />
      </Suspense>
    </div>
  );
};

export default TransactionsPage;
