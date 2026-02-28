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
import { UserAvatar } from "@/modules/user/components/user-avatar.client";
import { AppGuideWithUser } from "@/types/app-guide-type";
import { UserI } from "@/types/user";
import { useTranslations } from "next-intl";
import { useAppGuideStore } from "../stores/use-app-guide-store";

export const useAppGuideColumn: () => ColumnDef<AppGuideWithUser>[] = () => {
  const { setToDelete, setToEdit } = useAppGuideStore();
  const t = useTranslations("AppGuide");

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
      accessorKey: "title",
      cell: (info) => (
        <div className="w-64">
          <p className="font-medium truncate">{String(info.getValue() || "N/A")}</p>
        </div>
      ),
      header: ({ column }) => (
        <ColumnHeader column={column} title={t("Table.title")} />
      ),
    },
    {
      accessorKey: "ytUrl",
      cell: (info) => {
        const ytUrl = String(info.getValue() || "");
        return ytUrl ? (
          <a
            href={ytUrl}
            target="_blank"
            rel="noreferrer"
            className="w-72 block truncate text-primary underline underline-offset-2"
          >
            {ytUrl}
          </a>
        ) : (
          <span className="text-muted-foreground text-sm">N/A</span>
        );
      },
      header: ({ column }) => (
        <ColumnHeader column={column} title={t("Table.ytUrl")} />
      ),
    },
    {
      accessorKey: "createdBy",
      cell: (info) => {
        const createdBy = info.getValue() as UserI;
        const createdAt = info.row.original.createdAt;

        return (
          <div className="flex items-center gap-2 w-64">
            <UserAvatar user={createdBy} />
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <p className="font-medium text-sm truncate">{createdBy?.name}</p>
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
      cell: (info) => (
        <div className="flex justify-end">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="h-8 w-8 p-0">
                <span className="sr-only">Open menu</span>
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>{t("Actions.title")}</DropdownMenuLabel>

              <DropdownMenuGroup>
                <DropdownMenuItem onClick={() => setToEdit(info.row.original)}>
                  <Edit className="mr-2 h-4 w-4" />
                  <span>{t("Actions.edit")}</span>
                </DropdownMenuItem>

                <DropdownMenuItem onClick={() => setToDelete(info.row.original)}>
                  <Trash className="mr-2 h-4 w-4 text-red-600 group-hover:text-red-800" />
                  <span className="text-red-600">{t("Actions.delete")}</span>
                </DropdownMenuItem>
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      ),
      header: ({ column }) => (
        <ColumnHeader column={column} className="text-right" />
      ),
      enableSorting: false,
      enableHiding: false,
    },
  ];
};
