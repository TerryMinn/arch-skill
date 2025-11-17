"use client";
import { Separator } from "@/components/ui/separator";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useState } from "react";
import { SearchLinks } from "../shared/search-links";
import { LangSwitch } from "./lang-switch.client";
import { ThemeSwitch } from "./theme-switch.client";

interface HeaderProps extends React.HTMLAttributes<HTMLElement> {
  fixed?: boolean;
  ref?: React.Ref<HTMLElement>;
}

const DashboardNav = [
  {
    label: "Overview",
    href: "/dashboard",
  },
  {
    label: "Users",
    href: "/dashboard/users",
  },
  {
    label: "Properties",
    href: "/dashboard/properties",
  },
  {
    label: "Settings",
    href: "/dashboard/settings/account",
  },
];

const SideBarHeader = ({ className, fixed, ...props }: HeaderProps) => {
  const [offset, setOffset] = useState<number>(0);
  const path = usePathname();
  const isDashoard = path === "/dashboard";
  const t = useTranslations();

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
              <Link
                key={index}
                href={item.href}
                className={cn(
                  "text-[14px] first:text-black first:dark:text-foreground font-medium text-neutral-500"
                )}
              >
                {t("Dashboard." + item.label.toLocaleLowerCase())}
              </Link>
            ))}
          </div>
        )}

        <div
          className={`flex items-center gap-5 ${
            isDashoard ? "justify-start" : "justify-between flex-1"
          }`}
        >
          <SearchLinks placeholder={t("General.search")} />
          <div className="w-fit flex items-center justify-center gap-x-4">
            <ThemeSwitch />
            <LangSwitch />
          </div>
        </div>
      </div>
    </header>
  );
};

export default SideBarHeader;
