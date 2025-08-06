"use client";
import React, { useState } from "react";
import { cn } from "@/lib/utils";
import { Separator } from "@/components/ui/separator";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { usePathname } from "next/navigation";
import { ThemeSwitch } from "./theme-switch.client";
import AdminSearch from "../shared/admin-search";

interface HeaderProps extends React.HTMLAttributes<HTMLElement> {
  fixed?: boolean;
  ref?: React.Ref<HTMLElement>;
}

const DashboardNav = ["Overview", "Product", " Settings", "Customer"];

const SideBarHeader = ({ className, fixed, ...props }: HeaderProps) => {
  const [offset, setOffset] = useState<number>(0);
  const path = usePathname();
  const isDashoard = path === "/admin/dashboard";

  React.useEffect(() => {
    const onScroll = () => {
      setOffset(document.body.scrollTop || document.documentElement.scrollTop);
    };

    // Add scroll listener to the body
    document.addEventListener("scroll", onScroll, { passive: true });

    // Clean up the event listener on unmount
    return () => document.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "flex items-center gap-3 bg-background p-4 sm:gap-4",
        fixed && "header-fixed peer/header fixed z-50 w-[inherit] rounded-md",
        offset > 10 && fixed ? "shadow" : "shadow-none",
        className
      )}
      {...props}
    >
      <SidebarTrigger variant="outline" className="scale-125 sm:scale-100" />
      <Separator orientation="vertical" className="h-6" />
      <div
        className={`flex  w-full ${
          isDashoard ? "justify-between" : "items-center"
        }`}
      >
        {isDashoard && (
          <div className="space-x-7 flex justify-center items-center">
            {DashboardNav.map((item, index) => (
              <span
                key={index}
                className={cn(
                  "text-[14px] first:text-black first:dark:text-foreground font-medium text-neutral-500"
                )}
              >
                {item}
              </span>
            ))}
          </div>
        )}

        <div
          className={`flex items-center gap-5 ${
            isDashoard ? "justify-start" : "justify-between flex-1"
          }`}
        >
          <AdminSearch
            className="hidden lg:flex"
            placeholder="Search..."
            type="text"
          />
          <ThemeSwitch />
        </div>
      </div>
    </header>
  );
};

export default SideBarHeader;
