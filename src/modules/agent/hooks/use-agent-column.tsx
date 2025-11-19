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
import { ColumnDef } from "@tanstack/react-table";
import { Ban, Edit, Eye, MoreHorizontal, Trash, Wand } from "lucide-react";

import StatusBadge from "@/components/shared/status-badge";
import ColumnHeader from "@/components/shared/table/column-header.client";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Agent } from "@/generated/prisma";
import { findSpecificProviderUrl } from "@/lib/utils";
import { UserAvatar } from "@/modules/user/components/user-avatar.client";
import { UrlsType } from "@/types";
import { UserI } from "@/types/user";
import { useTranslations } from "next-intl";
import { AgentAvatar } from "../components/agent-avatar.client";
import { useAgentStore } from "../stores/use-agent-store";

export const useAgentColumn: () => ColumnDef<Agent>[] = () => {
  const { setToDelete, setToEdit, setToApprove, setToReject, setToViewDetail } =
    useAgentStore();

  const t = useTranslations("Agents.Table");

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
          <AgentAvatar agent={row.original} />
          <div>
            <div className="flex items-center gap-2">
              <p>{row.original.name}</p>
            </div>
            <p className="text-[12px] text-muted-foreground">
              {row.original.agentPhoneNumber}
            </p>
          </div>
        </div>
      ),
      header: ({ column }) => (
        <ColumnHeader column={column} title={t("name")} />
      ),
    },

    {
      accessorKey: "companyName",
      cell: (info) => (
        <div className="w-56 line-clamp-1 text-wrap">
          {info.getValue() ? (
            <div className="flex items-center gap-x-2">
              <Avatar>
                <AvatarImage src={info.row.original.companyLogo!} />
                <AvatarFallback className="rounded-lg flex items-center justify-center">
                  {String(info.getValue()).substring(0, 2)}{" "}
                </AvatarFallback>
              </Avatar>
              <p>{String(info.getValue())}</p>
            </div>
          ) : (
            "N/A"
          )}
        </div>
      ),
      header: ({ column }) => (
        <ColumnHeader column={column} title={t("companyName")} />
      ),
    },
    {
      accessorKey: "approvalStatus",
      cell: ({ row }) => {
        const status = row.original.approvalStatus;
        return (
          <div className="w-24 line-clamp-1 text-wrap">
            <StatusBadge status={status as string} />
          </div>
        );
      },
      header: ({ column }) => (
        <ColumnHeader column={column} title={t("status")} />
      ),
    },
    {
      accessorKey: "license",
      cell: (info) => (
        <div className="w-56 line-clamp-1 text-wrap">
          {String(info.getValue())}
        </div>
      ),
      header: ({ column }) => (
        <ColumnHeader column={column} title={t("license")} />
      ),
    },

    {
      accessorKey: "idNumber",
      cell: (info) => (
        <div className="w-56 line-clamp-1 text-wrap">
          {String(info.getValue())}
        </div>
      ),
      header: ({ column }) => (
        <ColumnHeader column={column} title={t("idNumber")} />
      ),
    },

    {
      accessorKey: "experienceYears",
      cell: (info) => (
        <div className="w-56 line-clamp-1 text-wrap">
          {String(info.getValue())}
        </div>
      ),
      header: ({ column }) => (
        <ColumnHeader column={column} title={t("yearsOfExperience")} />
      ),
    },

    {
      accessorKey: "bio",
      cell: (info) => (
        <div className="w-56 line-clamp-1 text-wrap">
          {String(info.getValue())}
        </div>
      ),
      header: ({ column }) => <ColumnHeader column={column} title={t("bio")} />,
    },
    {
      accessorKey: "urls",
      cell: (info) => {
        const urls = (info.getValue() as UrlsType) || [];
        return (
          <div className="w-56 line-clamp-1 text-wrap">
            {findSpecificProviderUrl("facebook", urls)?.url}
          </div>
        );
      },
      header: ({ column }) => (
        <ColumnHeader column={column} title={t("facebookProfile")} />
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
                <p className="font-medium text-sm truncate">{createdBy.name}</p>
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
        <ColumnHeader column={column} title={t("createdBy")} />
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
                <DropdownMenuLabel>{t("Actions.actions")}</DropdownMenuLabel>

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
                    onClick={() => setToDelete(info.row.original)}
                  >
                    <Trash className="mr-2 h-4 w-4 text-red-600 group-hover:text-red-800" />
                    <span className="text-red-600">{t("Actions.delete")}</span>
                  </DropdownMenuItem>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />

                <DropdownMenuLabel>{t("Status.title")}</DropdownMenuLabel>
                {(row.original.approvalStatus == "PENDING" ||
                  row.original.approvalStatus == "REJECTED") && (
                  <DropdownMenuGroup>
                    <DropdownMenuItem
                      data-test-id={"approvalStatus"}
                      onClick={() => setToApprove(row.original)}
                    >
                      <Wand className="mr-2 h-4 w-4" />
                      <span>{t("Status.approve")}</span>
                    </DropdownMenuItem>
                  </DropdownMenuGroup>
                )}
                {(row.original.approvalStatus == "PENDING" ||
                  row.original.approvalStatus == "APPROVED") && (
                  <DropdownMenuGroup>
                    <DropdownMenuItem
                      data-test-id={"reject"}
                      onClick={() => setToReject(row.original)}
                    >
                      <Ban className="mr-2 h-4 w-4" />
                      <span>{t("Status.reject")}</span>
                    </DropdownMenuItem>
                  </DropdownMenuGroup>
                )}
                <DropdownMenuSeparator />
                <DropdownMenuLabel>{t("Detail.title")}</DropdownMenuLabel>
                <DropdownMenuGroup>
                  <DropdownMenuItem
                    data-test-id={"information-view"}
                    onClick={() => setToViewDetail(row.original)}
                  >
                    <Eye className="mr-2 h-4 w-4" />
                    <span>{t("Detail.view")}</span>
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
