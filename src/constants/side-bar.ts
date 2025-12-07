import { NavGroupType } from "@/types";
import {
  BuildingIcon,
  CircleDotIcon,
  DollarSign,
  HelpCircleIcon,
  HomeIcon,
  LayoutDashboardIcon,
  ListCheckIcon,
  PaletteIcon,
  Receipt,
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
        intl: "dashboard",
      },
      {
        title: "Users",
        icon: UsersIcon,
        items: [
          {
            title: "User",
            url: "/dashboard/users",
            icon: UserIcon,
            intl: "user",
          },
          {
            title: "Agent",
            url: "/dashboard/agents",
            icon: UserStarIcon,
            intl: "agent",
          },
        ],
        intl: "users",
      },
      {
        title: "Properties",
        icon: HomeIcon,
        items: [
          {
            title: "Listing",
            url: "/dashboard/properties",
            icon: ListCheckIcon,
            intl: "listing",
          },
          {
            title: "Pending",
            url: "/dashboard/properties/pending",
            icon: CircleDotIcon,
            intl: "pending",
          },
          {
            title: "Property Types",
            url: "/dashboard/properties/types",
            icon: BuildingIcon,
            intl: "propertyTypes",
          },
        ],
        intl: "properties",
      },
      {
        title: "Transactions",
        url: "/dashboard/transactions",
        icon: Receipt,
        intl: "transactions",
      },
      {
        title: "Payment Systems",
        url: "/dashboard/payment-systems",
        icon: DollarSign,
        intl: "paymentSystems",
      },
    ],
    intl: "general",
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
            intl: "account",
          },

          {
            title: "Appearances",
            url: "/dashboard/settings/appearance",
            icon: PaletteIcon,
            intl: "appearances",
          },
        ],
        intl: "setting",
      },
      {
        title: "Help Center",
        icon: HelpCircleIcon,
        url: "/dashboard/help-center",
        intl: "helpCenter",
      },
    ],
    intl: "other",
  },
];
