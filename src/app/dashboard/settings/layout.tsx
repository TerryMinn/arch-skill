import CommingSoon from "@/components/shared/comming-soon";
import React, {createElement} from "react";
import SideBarHeader from "@/components/layout/sidebar-header.client";
import SectionHeader from "@/components/shared/section-header.server";
import UserMutate from "@/modules/user/components/user-mutate.client";
import {Separator} from "@/components/ui/separator";
import {SettingSideBar} from "@/constants/setting-side-bar";
import Link from "next/link";

type SettingLayoutProps = {
    children: React.ReactNode,
}

const SettingLayout = ({children}: SettingLayoutProps) => {
    return (
        <div className={"w-full h-full "}>
            <SideBarHeader/>
            <SectionHeader
                title="Settings"
                des="Manage your account settings and set e-mail preferences."
            >
            </SectionHeader>
            <div className={"px-4"}>
                <Separator/>
                <div className={"grid grid-cols-7  h-full w-full mt-5"}>
                    <div className={"col-span-1 space-y-3"}>
                        {
                            SettingSideBar.map((item) =>
                                <Link key={item.path}
                                      href={item.path}
                                      className={"flex cursor-pointer items-center py-2 px-3 gap-3 hover:underline hover:bg-neutral-800 w-[150px] rounded-lg"}>
                                    {createElement(item.icon, {className: "size-4"})}
                                    <p className={"text-sm"}>{item.title}</p>
                                </Link>
                            )
                        }
                    </div>
                    <div className={"col-span-6 "}>
                        {children}
                    </div>
                </div>
            </div>
        </div>
    )
        ;
};

export default SettingLayout;
