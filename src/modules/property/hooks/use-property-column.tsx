import { ColumnDef } from "@tanstack/react-table";
import { Checkbox } from "@/components/ui/checkbox";
import {
  MoreHorizontal,
  Bath,
  Bed,
  Phone,
  Clock,
  Wand,
  Ban,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import ColumnHeader from "@/components/shared/table/column-header.client";
import { Badge } from "@/components/ui/badge";
import { Properties, PropertyType } from "@/generated/prisma";
import { UserI } from "@/types/user";
import { UserAvatar } from "@/modules/user/components/user-avatar.client";
import { usePropertyStore } from "../stores/use-property-store";
import { getOrdinalSuffix } from "@/lib/utils";
import {
  AREA_TYPE,
  BED_BATH_ROOMS,
  FURNISH_TYPE,
} from "@/constants/properties";
import { CustomPropertyType } from "@/types/property";
import StatusBadge from "../components/status-badge";

export const usePropertyColumns: () => ColumnDef<Properties>[] = () => {
  const { setToApprove, setToReject, setToViewPayment } = usePropertyStore();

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
      cell: ({ row }) => (
        <div>
          <div className="flex items-center gap-2">
            <p className="font-medium">{row.original.title}</p>
          </div>
          <p className="text-[12px] text-muted-foreground capitalize">
            {AREA_TYPE[row.original.areaType].toLowerCase()} •{" "}
            {FURNISH_TYPE[row.original.furnish].toLowerCase()}
          </p>
        </div>
      ),
      header: ({ column }) => <ColumnHeader column={column} title="Property" />,
    },
    {
      accessorKey: "propertyType",
      cell: (info) => {
        const propertyType = info.getValue() as PropertyType;

        return (
          <div className="w-32">
            <Badge variant="outline" className="capitalize">
              {propertyType.name}
            </Badge>
          </div>
        );
      },
      header: ({ column }) => <ColumnHeader column={column} title="Type" />,
    },
    {
      id: "propertyDetails",
      accessorKey: "bedRooms",
      cell: ({ row }) => (
        <div className="flex items-center gap-3 w-32">
          <div className="flex items-center gap-1">
            <Bed className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm font-medium">
              {BED_BATH_ROOMS[row.original.bedRooms]}
            </span>
          </div>
          <div className="flex items-center gap-1">
            <Bath className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm font-medium">
              {BED_BATH_ROOMS[row.original.bathRooms]}
            </span>
          </div>
          <Badge variant="secondary" className="text-xs">
            {row.original.floorLevel}
            {getOrdinalSuffix(row.original.floorLevel)}
          </Badge>
        </div>
      ),
      header: ({ column }) => <ColumnHeader column={column} title="Details" />,
    },
    {
      accessorKey: "sellerInfo",
      cell: ({ row }) => (
        <div>
          <div className="flex items-center gap-1">
            <p className="text-sm font-medium">{row.original.sellerName}</p>
          </div>
          <div className="flex items-center gap-1 text-[12px] text-muted-foreground">
            <Phone className="h-3 w-3" />
            <span>{row.original.contactNo}</span>
          </div>
        </div>
      ),
      header: ({ column }) => <ColumnHeader column={column} title="Seller" />,
    },
    {
      accessorKey: "contactTime",
      cell: ({ row }) => (
        <div className="flex items-center gap-1 w-40 text-[12px] text-muted-foreground">
          <Clock className="h-3 w-3" />
          {row.original.contactTime.toLocaleString("en-US", {
            month: "short",
            day: "numeric",
            hour: "numeric",
            minute: "2-digit",
            hour12: true,
          })}
        </div>
      ),
      header: ({ column }) => (
        <ColumnHeader column={column} title="Contact Time" />
      ),
    },
    {
      accessorKey: "status",
      cell: ({ row }) => {
        const status = row.original.status;
        return (
          <div className="w-24 line-clamp-1 text-wrap">
            <StatusBadge status={status as string} />
          </div>
        );
      },
      header: ({ column }) => <ColumnHeader column={column} title="Status" />,
    },
    {
      accessorKey: "facilities",
      cell: ({ row }) => (
        <div className="w-48 line-clamp-1 text-wrap text-sm">
          {row.original.facilities.slice(0, 3).join(", ")}
          {row.original.facilities.length > 3 && "..."}
        </div>
      ),
      header: ({ column }) => (
        <ColumnHeader column={column} title="Facilities" />
      ),
    },
    {
      accessorKey: "createdBy",
      cell: (info) => {
        const createdBy = info.getValue() as UserI;
        return (
          <div className="flex items-center gap-2 w-56">
            <UserAvatar user={createdBy} />
            <div>
              <div className="flex items-center gap-2">
                <p className="text-sm">{createdBy.name}</p>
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
      accessorKey: "createdAt",
      cell: ({ row }) => {
        const date = row.original.createdAt;
        return (
          <div className="flex items-center gap-2 w-56">
            <p className="text-[12px] text-muted-foreground">
              {date.toLocaleString("en-US", {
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
        <ColumnHeader column={column} title="Created At" />
      ),
      enableSorting: true,
      enableHiding: true,
    },
    {
      accessorKey: "id",
      cell: ({ row }) => {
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
                <DropdownMenuLabel>Status</DropdownMenuLabel>
                {(row.original.status == "PENDING" ||
                  row.original.status == "REJECTED") && (
                  <DropdownMenuGroup>
                    <DropdownMenuItem
                      data-test-id={"status"}
                      onClick={() => setToApprove(row.original)}
                    >
                      <Wand className="mr-2 h-4 w-4" />
                      <span>Approve</span>
                    </DropdownMenuItem>
                  </DropdownMenuGroup>
                )}
                {(row.original.status == "PENDING" ||
                  row.original.status == "APPROVED") && (
                  <DropdownMenuGroup>
                    <DropdownMenuItem
                      data-test-id={"reject"}
                      onClick={() => setToReject(row.original)}
                    >
                      <Ban className="mr-2 h-4 w-4" />
                      <span>Reject</span>
                    </DropdownMenuItem>
                  </DropdownMenuGroup>
                )}
                <DropdownMenuSeparator />
                <DropdownMenuLabel>Payment</DropdownMenuLabel>
                <DropdownMenuGroup>
                  <DropdownMenuItem
                    data-test-id={"payment-view"}
                    onClick={() =>
                      setToViewPayment(row.original as CustomPropertyType)
                    }
                  >
                    <Wand className="mr-2 h-4 w-4" />
                    <span>View</span>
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
