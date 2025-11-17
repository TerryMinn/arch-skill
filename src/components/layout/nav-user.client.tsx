"use client";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import { authClient } from "@/lib/auth/auth-client";
import {
  ChevronsUpDown,
  LogOut,
  PaletteIcon,
  UserRoundCog,
} from "lucide-react";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

function NavUser() {
  const { isPending, data: session } = authClient.useSession();
  const { isMobile } = useSidebar();
  const router = useRouter();

  const t = useTranslations("General");

  const handleLogout = async () => {
    await authClient.signOut();
    toast.success("Logout successful");
    router.replace("/");
  };

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <SidebarMenuButton
              size="lg"
              className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
            >
              {isPending ? (
                <div className="h-8 w-8 rounded-lg bg-gray-300 animate-pulse" />
              ) : (
                <Avatar className="h-8 w-8 rounded-lg">
                  <AvatarImage
                    src={session?.user.image || ""}
                    alt={"user-image"}
                  />
                  <AvatarFallback className="rounded-lg">SN</AvatarFallback>
                </Avatar>
              )}
              <div className="grid flex-1 text-left text-sm leading-tight">
                {isPending ? (
                  <>
                    <div className="h-4 w-3/4 bg-gray-300 rounded animate-pulse mb-1" />
                    <div className="h-3 w-1/2 bg-gray-300 rounded animate-pulse" />
                  </>
                ) : (
                  <>
                    <span className="truncate font-semibold">
                      {session?.user.name}
                    </span>
                    <span className="truncate text-xs">
                      {session?.user.email}
                    </span>
                  </>
                )}
              </div>
              <ChevronsUpDown className="ml-auto size-4" />
            </SidebarMenuButton>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            className="w-[--radix-dropdown-menu-trigger-width] min-w-56 rounded-lg"
            side={isMobile ? "bottom" : "right"}
            align="end"
            sideOffset={4}
          >
            <DropdownMenuLabel className="p-0 font-normal">
              <div className="flex items-center gap-2 px-1 py-1.5 text-left text-sm">
                {isPending ? (
                  <div className="h-8 w-8 rounded-lg bg-gray-300 animate-pulse" />
                ) : (
                  <Avatar className="h-8 w-8 rounded-lg">
                    <AvatarImage src={session?.user.image || ""} alt={"user"} />
                    <AvatarFallback className="rounded-lg">SN</AvatarFallback>
                  </Avatar>
                )}

                <div className="grid flex-1 text-left text-sm leading-tight">
                  {isPending ? (
                    <>
                      <div className="h-4 w-3/4 bg-gray-300 rounded animate-pulse mb-1" />
                      <div className="h-3 w-1/2 bg-gray-300 rounded animate-pulse" />
                    </>
                  ) : (
                    <>
                      <span className="truncate font-semibold">
                        {session?.user.name}
                      </span>
                      <span className="truncate text-xs">
                        {session?.user.email}
                      </span>
                    </>
                  )}
                </div>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />

            <DropdownMenuGroup>
              <DropdownMenuItem asChild>
                <Link href="/dashboard/settings/account">
                  <UserRoundCog />
                  {t("account")}
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/dashboard/settings/appearance">
                  <PaletteIcon />
                  {t("appearance")}
                </Link>
              </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={handleLogout}>
              <LogOut />
              {t("logout")}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}

export default NavUser;
