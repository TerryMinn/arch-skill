"use client";

import { SettingSideBarItems } from "@/constants/setting-side-bar";
import SettingSidebarBtn from "./setting-sidebar-btn";

const SettingSideBar = () => {
  return (
    <div className="w-full max-w-screen overflow-x-auto flex md:flex-col flex-row md:space-y-1 md:space-x-0 space-x-2">
      {SettingSideBarItems.map((item) => (
        <SettingSidebarBtn key={item.path} item={item} />
      ))}
    </div>
  );
};

export default SettingSideBar;
