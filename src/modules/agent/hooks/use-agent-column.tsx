import { ColumnDef } from "@tanstack/react-table";
import { Checkbox } from "@/components/ui/checkbox";
import { Edit, MoreHorizontal, Trash } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { Button } from "@/components/ui/button";
import ColumnHeader from "@/components/shared/table/column-header.client";
import { Agent } from "@/generated/prisma";
import { useAgentStore } from "../stores/use-agent-store";
import { AgentAvatar } from "../components/agent-avatar.client";
import { UrlsType } from "@/types";
import { findSpecificProviderUrl } from "@/lib/utils";
import { UserI } from "@/types/user";
import { UserAvatar } from "@/modules/user/components/user-avatar.client";

export const useAgentColumn: () => ColumnDef<Agent>[] = () => {
  const { setToDelete, setToEdit } = useAgentStore();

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
      header: ({ column }) => <ColumnHeader column={column} title="name" />,
    },

    {
      accessorKey: "companyName",
      cell: (info) => (
        <div className="w-56 line-clamp-1 text-wrap">
          {String(info.getValue())}
        </div>
      ),
      header: ({ column }) => (
        <ColumnHeader column={column} title="Company Name" />
      ),
    },
    {
      accessorKey: "license",
      cell: (info) => (
        <div className="w-56 line-clamp-1 text-wrap">
          {String(info.getValue())}
        </div>
      ),
      header: ({ column }) => <ColumnHeader column={column} title="License" />,
    },

    {
      accessorKey: "idNumber",
      cell: (info) => (
        <div className="w-56 line-clamp-1 text-wrap">
          {String(info.getValue())}
        </div>
      ),
      header: ({ column }) => (
        <ColumnHeader column={column} title="Id Number" />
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
        <ColumnHeader column={column} title="Years of experience" />
      ),
    },

    {
      accessorKey: "bio",
      cell: (info) => (
        <div className="w-56 line-clamp-1 text-wrap">
          {String(info.getValue())}
        </div>
      ),
      header: ({ column }) => <ColumnHeader column={column} title="Bio" />,
    },

    {
      accessorKey: "createdBy",
      cell: (info) => {
        const createdBy = info.getValue() as UserI;
        return (
          <div className="flex items-center gap-2 w-56 ">
            <UserAvatar user={createdBy} />
            <div>
              <div className="flex items-center gap-2">
                <p>{createdBy.name}</p>
              </div>
              <p className="text-[12px] text-muted-foreground">
                {createdBy.email}
              </p>
            </div>
          </div>
        );
      },
      header: ({ column }) => (
        <ColumnHeader column={column} title="Created By" />
      ),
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
        <ColumnHeader column={column} title="Facebook Profile" />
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
        <ColumnHeader column={column} title="created At" />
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
                <DropdownMenuLabel>Actions</DropdownMenuLabel>

                <DropdownMenuGroup>
                  <DropdownMenuItem
                    data-test-id={"update"}
                    onClick={() => setToEdit(info.row.original)}
                  >
                    <Edit className="mr-2 h-4 w-4" />
                    <span>Edit</span>
                  </DropdownMenuItem>

                  <DropdownMenuItem
                    data-test-id={"delete"}
                    onClick={() => setToDelete(info.row.original)}
                  >
                    <Trash className="mr-2 h-4 w-4 text-red-600 group-hover:text-red-800" />
                    <span className="text-red-600">Delete</span>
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
