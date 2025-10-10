"use client";
import React from "react";
import { SidebarMenu, SidebarMenuButton, SidebarMenuItem } from "../ui/sidebar";
import { CrownIcon } from "lucide-react";
import { authClient } from "@/lib/auth/auth-client";

const NavHeader = () => {
  const { isPending, data: session, error } = authClient.useSession();

  console.log(error);

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <SidebarMenuButton
          size="lg"
          className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
        >
          <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary dark:bg-sidebar-accent text-sidebar-primary-foreground">
            <CrownIcon className="size-4" />
          </div>
          <div className="grid flex-1 text-left text-sm leading-tight">
            {isPending ? (
              <span className="animate-pulse bg-gray-300 rounded w-24 h-4"></span>
            ) : (
              <span className="truncate font-semibold">
                {session?.user.name}
              </span>
            )}
            {isPending ? (
              <span className="animate-pulse bg-gray-300 rounded w-16 mt-1 h-2"></span>
            ) : (
              <span className="truncate text-xs uppercase">
                {session?.user.role}
              </span>
            )}
          </div>
        </SidebarMenuButton>
      </SidebarMenuItem>
    </SidebarMenu>
  );
};

export default NavHeader;
