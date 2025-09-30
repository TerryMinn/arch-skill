import { usePathname } from "next/navigation";
import { SettingGroupType } from "@/types";
import Link from "next/link";
import { createElement } from "react";
 
type SettingSidebarBtnProps = {
    item : SettingGroupType;
}

const SettingSidebarBtn = ({item}  :SettingSidebarBtnProps) => {



  const pathname = usePathname();
  const isActive = pathname === item.path || pathname === item.path.replace(/\/$/, "");

    return (
      <Link
        key={item.path}
        href={item.path}
        className={
          `w-[95%] font-medium flex cursor-pointer items-center py-2 px-3 gap-3 rounded-lg
          ${isActive ? "underline bg-sidebar-accent" : "hover:underline hover:bg-sidebar-accent hover:opacity-75"}`
        }
      >
        {createElement(item.icon, { className: "size-4" })}
        <p className={"text-sm"}>{item.title}</p>
      </Link>
    );
}

export default SettingSidebarBtn;