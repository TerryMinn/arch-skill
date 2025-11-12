import { NavGroupType } from "@/types";
import {
  CircleDotIcon,
  DollarSign,
  HelpCircleIcon,
  HomeIcon,
  LayoutDashboardIcon,
  ListCheckIcon,
  PaletteIcon,
  SettingsIcon,
  UserIcon,
  UserRoundCogIcon,
  UsersIcon,
  UserStarIcon,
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
      {
        title: "Users",
        icon: UsersIcon,
        items: [
          {
            title: "User",
            url: "/dashboard/users",
            icon: UserIcon,
          },
          {
            title: "Agent",
            url: "/dashboard/agents",
            icon: UserStarIcon,
          },
        ],
      },
      {
        title: "Properties",
        icon: HomeIcon,
        items: [
          {
            title: "Listing",
            url: "/dashboard/properties",
            icon: ListCheckIcon,
          },
          {
            title: "Pending",
            url: "/dashboard/properties/pending",
            icon: CircleDotIcon,
          },
        ],
      },
      {
        title: "Payment Systems",
        url: "/dashboard/payment-systems",
        icon: DollarSign,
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
            title: "Account",
            url: "/dashboard/settings/account",
            icon: UserRoundCogIcon,
          },

          {
            title: "Appearance",
            url: "/dashboard/settings/appearance",
            icon: PaletteIcon,
          },
        ],
      },
      {
        title: "Help Center",
        icon: HelpCircleIcon,
        url: "/dashboard/help-center",
      },
    ],
  },
];
