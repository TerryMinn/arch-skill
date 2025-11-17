"use client";
import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  useSidebar,
} from "../ui/sidebar";

import { NavItems } from "@/constants/side-bar";
import { useTranslations } from "next-intl";
import { usePathname } from "next/navigation";
import {
  SidebarMenuCollapsedDropdown,
  SidebarMenuCollapsible,
  SidebarMenuLink,
} from "./nav-item.client";

/**
 * Displays sidebar navigation groups and their items according to the sidebar's state and the current URL path.
 *
 * For each navigation group, renders a label and a menu containing links, collapsible menus, or dropdowns based on the item's structure and whether the sidebar is collapsed.
 */
export default function NavGroup() {
  const { state } = useSidebar();
  const href = usePathname();
  const t = useTranslations("Sidebar");

  return (
    <>
      {NavItems.map(({ items, title, intl }, index) => {
        return (
          <SidebarGroup key={index}>
            <SidebarGroupLabel>{t(intl)}</SidebarGroupLabel>
            <SidebarMenu>
              {items.map((item) => {
                const key = `${t(item.intl)}-${item.url}`;
                if (!item.items)
                  return <SidebarMenuLink key={key} item={item} href={href} />;
                if (state === "collapsed")
                  return (
                    <SidebarMenuCollapsedDropdown
                      key={key}
                      item={item}
                      href={href}
                    />
                  );
                return (
                  <SidebarMenuCollapsible key={key} item={item} href={href} />
                );
              })}
            </SidebarMenu>
          </SidebarGroup>
        );
      })}
    </>
  );
}
