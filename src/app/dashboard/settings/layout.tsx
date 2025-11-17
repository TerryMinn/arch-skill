import SideBarHeader from "@/components/layout/sidebar-header.client";
import SectionHeader from "@/components/shared/section-header.server";
import { Separator } from "@/components/ui/separator";
import SettingSideBar from "@/modules/setting/components/setting-sidebar";
import { useTranslations } from "next-intl";
import React from "react";

type SettingLayoutProps = {
  children: React.ReactNode;
};

const SettingLayout = ({ children }: SettingLayoutProps) => {
  const t = useTranslations("Settings");

  return (
    <div className={"w-full h-full "}>
      <SideBarHeader />
      <SectionHeader title={t("title")} des={t("description")}></SectionHeader>
      <div className={"px-4"}>
        <Separator />
        <div
          className={
            "grid grid-cols-7  h-full w-full mt-5 md:space-y-0 space-y-4"
          }
        >
          <div className={"lg:col-span-1 md:col-span-2 col-span-7"}>
            <SettingSideBar />
          </div>
          <div className={"lg:col-span-6 md:col-span-5 col-span-7 pb-4"}>
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingLayout;
