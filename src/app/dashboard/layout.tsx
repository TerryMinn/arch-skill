import {AppSidebar} from "@/components/layout/app-sidebar.server";
import {SidebarProvider} from "@/components/ui/sidebar";
import {cn} from "@/lib/utils";
import React from "react";

type DashboardLayoutProps = {
    children: React.ReactNode;
};

const DashboardLayout = ({children}: DashboardLayoutProps) => {
    return (
        <SidebarProvider>
            <AppSidebar/>
            <div
                id="content"
                className={cn(
                    "ml-auto w-full max-w-full",
                    "peer-data-[state=collapsed]:w-[calc(100%-var(--sidebar-width-icon)-1rem)]",
                    "transition-[width] duration-200 ease-linear",
                    "flex h-svh flex-col",
                    "group-data-[scroll-locked=1]/body:h-full",
                    "group-data-[scroll-locked=1]/body:has-[main.fixed-main]:h-svh"
                )}
            >
                {children}
            </div>
        </SidebarProvider>
    );
};

export default DashboardLayout;
