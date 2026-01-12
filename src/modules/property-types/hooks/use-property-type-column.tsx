import { Checkbox } from "@/components/ui/checkbox";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ColumnDef } from "@tanstack/react-table";
import { Edit, MoreHorizontal, Trash } from "lucide-react";

import ColumnHeader from "@/components/shared/table/column-header.client";
import { Button } from "@/components/ui/button";
import { User } from "@/generated/prisma";
import { UserAvatar } from "@/modules/user/components/user-avatar.client";
import { PropertyTypeWithDelete } from "@/types/property-type";
import { useTranslations } from "next-intl";
import { usePropertyTypeStore } from "../stores/use-property-type-store";

export const usePropertyTypeColumn: () => ColumnDef<PropertyTypeWithDelete>[] =
  () => {
    const { setToDelete, setToEdit, setToWarn } = usePropertyTypeStore();
    const t = useTranslations("PropertyTypes");

    return [
      {
        id: "select",
        header: ({ table }) => (
          <Checkbox
            checked={
              table.getIsAllPageRowsSelected() ||
              (table.getIsSomePageRowsSelected() && "indeterminate")
            }
            onCheckedChange={(value) =>
              table.toggleAllPageRowsSelected(!!value)
            }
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
          <div className="flex items-cente w-56">
            <div>
              <div className="flex items-center gap-2">
                <p className="font-medium">{row.original.name}</p>
              </div>
            </div>
          </div>
        ),
        header: ({ column }) => (
          <ColumnHeader column={column} title={t("Table.name")} />
        ),
      },
      {
        accessorKey: "icon",
        cell: ({ row }) => {
          const icon = row.original.icon;
          return (
            <div className="w-16 text-center">
              {icon ? (
                <span className="text-xl">{icon}</span>
              ) : (
                <span className="text-muted-foreground text-sm">N/A</span>
              )}
            </div>
          );
        },
        header: ({ column }) => (
          <ColumnHeader column={column} title={t("Table.icon")} />
        ),
      },
      {
        accessorKey: "type",
        cell: ({ row }) => {
          const typeInfo = row.original.type;
          return (
            <div className="w-72">
              {typeInfo ? (
                <p className="text-sm">
                  {t(`Mutations.${typeInfo.toLocaleLowerCase()}`)}
                </p>
              ) : (
                <p className="text-sm text-muted-foreground">N/A</p>
              )}
            </div>
          );
        },
        header: ({ column }) => (
          <ColumnHeader column={column} title={t("Table.primaryType")} />
        ),
      },
      {
        accessorKey: "description",
        cell: ({ row }) => {
          const description = row.original.description;
          return (
            <div className="w-72">
              {description ? (
                <p className="text-sm">{description}</p>
              ) : (
                <p className="text-sm text-muted-foreground">N/A</p>
              )}
            </div>
          );
        },
        header: ({ column }) => (
          <ColumnHeader column={column} title={t("Table.description")} />
        ),
      },

      {
        accessorKey: "createdBy",
        cell: (info) => {
          const createdBy = info.getValue() as User;
          const createdAt = info.row.original.createdAt;

          return (
            <div className="flex items-center gap-2 w-64">
              <UserAvatar user={createdBy} />
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <p className="font-medium text-sm truncate">
                    {createdBy?.name}
                  </p>
                </div>

                <p className="text-[11px] text-muted-foreground mt-0.5">
                  {createdAt
                    ? new Date(createdAt).toLocaleString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                        hour: "numeric",
                        minute: "2-digit",
                        hour12: true,
                      })
                    : "N/A"}
                </p>
              </div>
            </div>
          );
        },
        header: ({ column }) => (
          <ColumnHeader column={column} title={t("Table.createdBy")} />
        ),
      },
      {
        accessorKey: "updatedAt",
        cell: (info) => {
          const updatedAt = info.getValue() as Date;
          return (
            <div className="w-40">
              <p className="text-sm">
                {updatedAt
                  ? new Date(updatedAt).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })
                  : "N/A"}
              </p>
              <p className="text-[11px] text-muted-foreground">
                {updatedAt
                  ? new Date(updatedAt).toLocaleTimeString("en-US", {
                      hour: "numeric",
                      minute: "2-digit",
                      hour12: true,
                    })
                  : ""}
              </p>
            </div>
          );
        },
        header: ({ column }) => (
          <ColumnHeader column={column} title={t("Table.updatedDate")} />
        ),
      },
      {
        accessorKey: "id",
        cell: (info) => {
          const { row } = info;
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
                  <DropdownMenuLabel>{t("Actions.title")}</DropdownMenuLabel>

                  <DropdownMenuGroup>
                    <DropdownMenuItem
                      data-test-id={"update"}
                      onClick={() => setToEdit(info.row.original)}
                    >
                      <Edit className="mr-2 h-4 w-4" />
                      <span>{t("Actions.edit")}</span>
                    </DropdownMenuItem>

                    <DropdownMenuItem
                      data-test-id={"delete"}
                      onClick={() =>
                        row.original.isDeleteAble
                          ? setToDelete(info.row.original)
                          : setToWarn(info.row.original)
                      }
                    >
                      <Trash className="mr-2 h-4 w-4 text-red-600 group-hover:text-red-800" />
                      <span className="text-red-600">
                        {t("Actions.delete")}
                      </span>
                    </DropdownMenuItem>
                  </DropdownMenuGroup>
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
