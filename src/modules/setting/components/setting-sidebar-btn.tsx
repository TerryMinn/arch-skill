import { SettingGroupType } from "@/types";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { createElement } from "react";

type SettingSidebarBtnProps = {
  item: SettingGroupType;
};

const SettingSidebarBtn = ({ item }: SettingSidebarBtnProps) => {
  const pathname = usePathname();
  const isActive =
    pathname === item.path || pathname === item.path.replace(/\/$/, "");

  const t = useTranslations("Settings");
  return (
    <Link
      key={item.path}
      href={item.path}
      className={`w-[95%] font-medium flex cursor-pointer items-center py-2 px-3 gap-3 rounded-lg
          ${isActive ? "underline bg-sidebar-accent" : "hover:underline hover:bg-sidebar-accent hover:opacity-75"}`}
    >
      {createElement(item.icon, { className: "size-4" })}
      <p className={"text-sm"}>{t(item.title + ".title")}</p>
    </Link>
  );
};

export default SettingSidebarBtn;
