import {NavGroupType} from "@/types";
import {
    BellDotIcon,
    CameraIcon,
    CircleDotIcon,
    HelpCircleIcon,
    HomeIcon,
    LayoutDashboardIcon,
    ListCheckIcon,
    MonitorCheckIcon,
    PaletteIcon,
    SettingsIcon,
    UserIcon,
    UserRoundCogIcon,
    UsersIcon,
    UserStarIcon,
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
                        url: "/dashboard/listing",
                        icon: ListCheckIcon,
                    },
                    {
                        title: "Pending",
                        url: "/dashboard/pending",
                        icon: CircleDotIcon,
                    },
                ],
            },
            {
                title: "Media",
                icon: CameraIcon,
                url: "/dashboard/media",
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
