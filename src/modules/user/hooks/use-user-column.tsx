import { Checkbox } from "@/components/ui/checkbox";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { UserI } from "@/types/user";
import { ColumnDef } from "@tanstack/react-table";
import {
  Ban,
  CircleCheckBig,
  Edit,
  MoreHorizontal,
  Send,
  ShoppingBag,
  Trash,
} from "lucide-react";

import ColumnHeader from "@/components/shared/table/column-header.client";
import { Button } from "@/components/ui/button";
import { useTranslations } from "next-intl";
import { UserAvatar } from "../components/user-avatar.client";
import { useUserActionsStore } from "../stores/use-user-actions-store";

export const useUserColumn: () => ColumnDef<UserI>[] = () => {
  const t = useTranslations("Users.Table");

  const {
    setToBan,
    setToSendVerification,
    setToUnban,
    setToDelete,
    setToEdit,
    setToCreateAgent,
  } = useUserActionsStore();

  return [
    {
      id: "select",
      header: ({ table }) => (
        <Checkbox
          checked={
            table.getIsAllPageRowsSelected() ||
            (table.getIsSomePageRowsSelected() && "indeterminate")
          }
          onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
          aria-label="Select all"
        />
      ),
      cell: ({ row }) => (
        <Checkbox
          checked={row.getIsSelected()}
          onCheckedChange={(value) => row.toggleSelected(!!value)}
          aria-label="Select row"
        />
      ),
      enableSorting: false,
      enableHiding: false,
    },
    {
      accessorKey: "name",
      cell: ({ row }) => (
        <div className="flex items-center gap-2 w-56 ">
          <UserAvatar user={row.original} />
          <div>
            <div className="flex items-center gap-2">
              <p>{row.original.name}</p>
            </div>
            <p className="text-[12px] text-muted-foreground">
              {row.original.email}
            </p>
          </div>
        </div>
      ),
      header: ({ column }) => (
        <ColumnHeader column={column} title={t("name")} />
      ),
    },
    {
      accessorKey: "phone",
      cell: (info) => (
        <div className="w-56 line-clamp-1 text-wrap">
          {String(info.getValue())}
        </div>
      ),
      header: ({ column }) => (
        <ColumnHeader column={column} title={t("phone")} />
      ),
    },

    {
      accessorKey: "emailVerified",
      cell: (info) => (
        <div className="w-96  line-clamp-1 text-wrap">
          {info.row.original.banned ? (
            <div className="bg-red-300/20 text-[12px] font-semibold px-2 py-1 text-red-600 w-fit rounded-full">
              {t("banned")}
            </div>
          ) : info.getValue() ? (
            <div className="bg-green-300/20 text-[12px] font-semibold px-2 py-1 text-green-600 w-fit rounded-full">
              {t("verified")}
            </div>
          ) : (
            <div className="bg-yellow-300/20 text-[12px] font-semibold px-2 py-1 text-yellow-600 w-fit rounded-full">
              {t("pending")}
            </div>
          )}
        </div>
      ),
      header: ({ column }) => (
        <ColumnHeader column={column} title={t("emailVerified")} />
      ),
    },
    {
      accessorKey: "createdAt",
      cell: (info) => {
        const date = info.row.original.createdAt;
        return (
          <div className="flex items-center gap-2 w-56">
            <p className="text-[12px] text-muted-foreground">
              {date!.toLocaleString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
                hour: "numeric",
                minute: "2-digit",
                hour12: true,
              })}
            </p>
          </div>
        );
      },
      header: ({ column }) => (
        <ColumnHeader column={column} title={t("createdAt")} />
      ),
      enableSorting: false,
      enableHiding: true,
    },
    {
      accessorKey: "id",
      cell: (info) => {
        return (
          <div className="flex justify-end">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  data-test-id={"option "}
                  className="h-8 w-8 p-0"
                >
                  <span className="sr-only">Open menu</span>
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>{t("Actions.actions")}</DropdownMenuLabel>

                <DropdownMenuGroup>
                  <DropdownMenuItem
                    data-test-id={"update"}
                    onClick={() => setToEdit(info.row.original)}
                  >
                    <Edit className="mr-2 h-4 w-4" />
                    <span>{t("Actions.edit")}</span>
                  </DropdownMenuItem>
                  {info.row.original.banned ? (
                    <DropdownMenuItem
                      data-test-id={"un-ban"}
                      onClick={() => setToUnban(info.row.original)}
                    >
                      <CircleCheckBig className="mr-2 h-4 w-4" />
                      <span>{t("Actions.unban")}</span>
                    </DropdownMenuItem>
                  ) : (
                    <DropdownMenuItem
                      data-test-id={"ban"}
                      onClick={() => setToBan(info.row.original)}
                    >
                      <Ban className="mr-2 h-4 w-4" />
                      <span>{t("Actions.ban")}</span>
                    </DropdownMenuItem>
                  )}

                  <DropdownMenuItem
                    data-test-id={"delete"}
                    onClick={() => setToDelete(info.row.original)}
                  >
                    <Trash className="mr-2 h-4 w-4 text-red-600 group-hover:text-red-800" />
                    <span className="text-red-600">{t("Actions.delete")}</span>
                  </DropdownMenuItem>
                </DropdownMenuGroup>

                {!info.row.original.emailVerified && (
                  <>
                    <DropdownMenuSeparator />

                    <DropdownMenuLabel>
                      {t("Verifications.verifications")}
                    </DropdownMenuLabel>

                    <DropdownMenuGroup>
                      <DropdownMenuItem
                        data-test-id={"send-email-verification"}
                        onClick={() => setToSendVerification(info.row.original)}
                      >
                        <Send className="mr-2 h-4 w-4" />
                        <span>{t("Verifications.sendEmailVerification")}</span>
                      </DropdownMenuItem>
                    </DropdownMenuGroup>
                  </>
                )}

                {info.row.original.emailVerified &&
                  !info.row.original.banned &&
                  !info.row.original.isAgent && (
                    <>
                      <DropdownMenuSeparator />

                      <DropdownMenuLabel>{t("Agent.agent")}</DropdownMenuLabel>
                      <DropdownMenuGroup>
                        <DropdownMenuItem
                          data-test-id={"set-agent"}
                          onClick={() => setToCreateAgent(info.row.original)}
                        >
                          <ShoppingBag className="mr-2 h-4 w-4" />
                          <span>{t("Agent.setAgent")}</span>
                        </DropdownMenuItem>
                      </DropdownMenuGroup>
                    </>
                  )}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        );
      },
      header: ({ column }) => (
        <ColumnHeader column={column} className="text-right" />
      ),
      enableSorting: false,
      enableHiding: false,
    },
  ];
};
