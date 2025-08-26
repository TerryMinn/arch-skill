import { ColumnDef } from "@tanstack/react-table";
import { Checkbox } from "@/components/ui/checkbox";
import { Edit, MoreHorizontal, Trash } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
// import { useCategoryStore } from "@/modules/category/store/useCategoryStore";
import { UserI } from "@/types/user";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

import { Button } from "@/components/ui/button";
import ColumnHeader from "@/components/shared/table/column-header.client";

export const useUserColumn: () => ColumnDef<UserI>[] = () => {
  // const { onEdit, onDelete } = useCategoryStore((state) => ({
  //   onEdit: state.onEdit,
  //   onClose: state.onClose,
  //   onDelete: state.onDelete,
  // }));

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
      cell: (info) => (
        <div className="flex items-center gap-2 w-56 ">
          <Avatar>
            <AvatarImage
              src={
                info.row.original.image
                  ? info.row.original.image
                  : "https://avatars.githubusercontent.com/u/124599?v=4"
              }
              alt={info.row.original.name!}
            />
            <AvatarFallback className="rounded-lg">
              {info.row.original.name}
            </AvatarFallback>
          </Avatar>
          <div>
            <div className="flex items-center gap-2">
              <p>{info.row.original.name}</p>
            </div>
            <p className="text-[12px] text-muted-foreground">
              {info.row.original.email}
            </p>
          </div>
        </div>
      ),
      header: ({ column }) => <ColumnHeader column={column} title="name" />,
    },
    {
      accessorKey: "phone",
      cell: (info) => (
        <div className="w-56 line-clamp-1 text-wrap">
          {String(info.getValue())}
        </div>
      ),
      header: ({ column }) => <ColumnHeader column={column} title="Phone" />,
    },

    {
      accessorKey: "emailVerified",
      cell: (info) => (
        <div className="w-96  line-clamp-1 text-wrap">
          {info.getValue() ? (
            <div className="bg-green-300/20 text-[12px] font-semibold px-2 py-1 text-green-600 w-fit rounded-full">
              Verified
            </div>
          ) : (
            <div className="bg-yellow-300/20 text-[12px] font-semibold px-2 py-1 text-yellow-600 w-fit rounded-full">
              Pending
            </div>
          )}
        </div>
      ),
      header: ({ column }) => (
        <ColumnHeader column={column} title="Email Verified" />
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
      cell: () => {
        return (
          <div className="flex justify-end">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  data-test-id={"option"}
                  className="h-8 w-8 p-0"
                >
                  <span className="sr-only">Open menu</span>
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem
                  data-test-id={"update"}
                  // onClick={handleCategoryEdit.bind(null, row)}
                >
                  <Edit className="mr-2 h-4 w-4" />
                  <span>Edit</span>
                </DropdownMenuItem>
                <DropdownMenuItem
                  // onClick={handleDeleteCategory}
                  data-test-id={"delete"}
                  className="text-red-600 group"
                >
                  <Trash className="mr-2 h-4 w-4 text-red-600 group-hover:text-black" />
                  <span>Delete</span>
                </DropdownMenuItem>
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
