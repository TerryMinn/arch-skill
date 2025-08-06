import { NavGroupType } from "@/types";
import {
  BellDotIcon,
  ClipboardListIcon,
  HelpCircleIcon,
  LayersIcon,
  LayoutDashboardIcon,
  MonitorCheckIcon,
  PaletteIcon,
  SettingsIcon,
  ShirtIcon,
  ShoppingBagIcon,
  TagIcon,
  UserRoundCogIcon,
  UsersIcon,
  WrenchIcon,
} from "lucide-react";

export const NavItems: NavGroupType[] = [
  {
    title: "General",
    items: [
      {
        title: "Dashboard",
        icon: LayoutDashboardIcon,
        url: "/dashboard",
      },
    ],
  },
  {
    title: "Hinthar Property",
    items: [
      {
        title: "User",
        icon: UsersIcon,
        url: "/dashboard/property/user",
      },
    ],
  },
  {
    title: "Other",
    items: [
      {
        title: "Setting",
        icon: SettingsIcon,
        items: [
          {
            title: "Profile",
            url: "/admin/setting/profile",
            icon: UserRoundCogIcon,
          },
          {
            title: "Account",
            url: "/admin/setting/account",
            icon: WrenchIcon,
          },
          {
            title: "Appearance",
            url: "/admin/setting/appearance",
            icon: PaletteIcon,
          },
          {
            title: "Notification",
            url: "/admin/setting/notification",
            icon: BellDotIcon,
          },
          {
            title: "Display",
            url: "/admin/setting/display",
            icon: MonitorCheckIcon,
          },
        ],
      },
      {
        title: "Help Center",
        icon: HelpCircleIcon,
        url: "/admin/help-center",
      },
    ],
  },
];
