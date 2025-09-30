import {SettingGroupType} from "@/types";
import {PaletteIcon, UserRoundCogIcon} from "lucide-react";

export const SettingSideBarItems: SettingGroupType[] = [
    {title: "Account", path: "/dashboard/settings/account", icon: UserRoundCogIcon},
    {
        title: "Appearance",
        path: "/dashboard/settings/appearance",
        icon: PaletteIcon
    }
]