import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar";
import NavHeader from "./nav-header.client";
import NavUser from "./nav-user.client";
import NavGroup from "./nav-group.client";

/**
 * Renders the application's sidebar, including navigation header, navigation group, user section, and sidebar rail.
 *
 * @returns The complete sidebar UI structure for the application.
 */
export async function AppSidebar() {
  return (
    <Sidebar collapsible="icon" variant="floating">
      <SidebarHeader>
        <NavHeader />
      </SidebarHeader>
      <SidebarContent>
        <NavGroup />
      </SidebarContent>
      <SidebarFooter>
        <NavUser />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
