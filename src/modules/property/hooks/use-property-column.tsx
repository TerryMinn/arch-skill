import { getJWTToken } from "@/actions/token.actions";
import ColumnHeader from "@/components/shared/table/column-header.client";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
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
import { BED_BATH_ROOMS, FURNISH_TYPE } from "@/constants/properties";
import { Properties, PropertyType } from "@/generated/prisma";
import { getOrdinalSuffix } from "@/lib/utils";
import { UserAvatar } from "@/modules/user/components/user-avatar.client";
import {
  CustomPropertyType,
  PropertyListingType,
  PropertyWithPropertyType,
} from "@/types/property";
import { UserI } from "@/types/user";
import { ColumnDef } from "@tanstack/react-table";
import {
  Ban,
  Bath,
  Bed,
  Clock,
  Eye,
  MoreHorizontal,
  Phone,
  RefreshCcw,
  Trash,
  Wand,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { toast } from "sonner";
import StatusBadge from "../../../components/shared/status-badge";
import { usePropertyStore } from "../stores/use-property-store";

interface PropertyTypeCheck {
  propertyType: { type: string };
}

export const usePropertyColumns: ({
  listType,
}: {
  listType: PropertyListingType;
}) => ColumnDef<Properties>[] = ({ listType }) => {
  const {
    setToApprove,
    setToReject,
    setToViewPayment,
    setToSoftDelete,
    setToRestore,
    setToDelete,
  } = usePropertyStore();

  const t = useTranslations("Properties");

  const redirectToCustomerPortal = async (id: string) => {
    try {
      toast.promise(
        async () => {
          const { data: token, success } = await getJWTToken();
          if (!success) {
            throw new Error("Failed to generate token");
          }

          if (token) {
            const portalUrl = `${process.env.NEXT_PUBLIC_CUSTOMER_PORTAL_URL}/${id}?access_token=${token}`;
            window.open(portalUrl, "_blank");
          }
        },
        {
          success: "Scccessfully redirect to the detail page",
          error: "Failed to redirect to the detail page",
          loading: "Redirecting to the detail page",
        },
      );
    } catch (error) {
      console.error("Error redirecting to portal:", error);
    }
  };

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
        <div className="max-w-[200px]">
          <div className="flex items-center gap-2">
            <p className="font-medium truncate">{row.original.title}</p>
          </div>
          <p className="text-[12px] text-muted-foreground capitalize">
            {FURNISH_TYPE[row.original.furnish!]?.toLowerCase()}
          </p>
        </div>
      ),
      header: ({ column }) => (
        <ColumnHeader column={column} title={t("Table.property")} />
      ),
    },
    {
      accessorKey: "primaryPropertyType",
      cell: (info) => {
        return (
          <div className="w-32">
            <Badge variant="outline" className="capitalize">
              {
                (info.row.original as unknown as PropertyTypeCheck).propertyType
                  .type
              }
            </Badge>
          </div>
        );
      },
      header: ({ column }) => (
        <ColumnHeader column={column} title={t("Table.primaryType")} />
      ),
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
      header: ({ column }) => (
        <ColumnHeader column={column} title={t("Table.type")} />
      ),
    },
    {
      accessorKey: "hostelType",
      cell: (info) => {
        const hostelType = info.getValue() as string;
        const propertyType = (
          info.row.original as unknown as PropertyWithPropertyType
        ).propertyType as PropertyType;
        const isHostel = propertyType.name?.toLowerCase() === "hostel";

        return (
          <div className="w-32">
            {isHostel && hostelType ? (
              <Badge variant="secondary" className="capitalize">
                {hostelType}
              </Badge>
            ) : (
              <span className="text-muted-foreground">N/A</span>
            )}
          </div>
        );
      },
      header: ({ column }) => (
        <ColumnHeader column={column} title={t("Table.hostelType")} />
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
      header: ({ column }) => (
        <ColumnHeader column={column} title={t("Table.status")} />
      ),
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
      header: ({ column }) => (
        <ColumnHeader column={column} title={t("Table.seller")} />
      ),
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
        <ColumnHeader column={column} title={t("Table.contactTime")} />
      ),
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
        <ColumnHeader column={column} title={t("Table.facilities")} />
      ),
    },

    // FURNISH COLUMN (ONLY FOR RESIDENTIAL)
    {
      id: "furnish",
      cell: ({ row }) => {
        const propertyType = (row.original as unknown as PropertyTypeCheck)
          .propertyType.type;
        const isResidential = propertyType?.toLowerCase() === "residential";

        return (
          <div className="w-32">
            {isResidential && row.original.furnish ? (
              <span className="text-sm capitalize">
                {FURNISH_TYPE[row.original.furnish]?.toLowerCase() ||
                  row.original.furnish.toLowerCase()}
              </span>
            ) : (
              <span className="text-muted-foreground">N/A</span>
            )}
          </div>
        );
      },
      header: ({ column }) => (
        <ColumnHeader column={column} title={t("Table.furnish")} />
      ),
    },
    // BEDROOMS COLUMN (ONLY FOR RESIDENTIAL)
    {
      id: "bedRooms",
      cell: ({ row }) => {
        const propertyType = (row.original as unknown as PropertyTypeCheck)
          .propertyType.type;
        const isResidential = propertyType?.toLowerCase() === "residential";

        return (
          <div className="w-24">
            {isResidential && row.original.bedRooms ? (
              <div className="flex items-center gap-1">
                <Bed className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm font-medium">
                  {BED_BATH_ROOMS[row.original.bedRooms] ||
                    row.original.bedRooms}
                </span>
              </div>
            ) : (
              <span className="text-muted-foreground">N/A</span>
            )}
          </div>
        );
      },
      header: ({ column }) => (
        <ColumnHeader column={column} title={t("Table.bedRooms")} />
      ),
    },
    // BATHROOMS COLUMN (ONLY FOR RESIDENTIAL)
    {
      id: "bathRooms",
      cell: ({ row }) => {
        const propertyType = (row.original as unknown as PropertyTypeCheck)
          .propertyType.type;
        const isResidential = propertyType?.toLowerCase() === "residential";

        return (
          <div className="w-24">
            {isResidential && row.original.bathRooms ? (
              <div className="flex items-center gap-1">
                <Bath className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm font-medium">
                  {BED_BATH_ROOMS[row.original.bathRooms] ||
                    row.original.bathRooms}
                </span>
              </div>
            ) : (
              <span className="text-muted-foreground">N/A</span>
            )}
          </div>
        );
      },
      header: ({ column }) => (
        <ColumnHeader column={column} title={t("Table.bathRooms")} />
      ),
    },
    // FLOOR LEVEL COLUMN (ONLY FOR RESIDENTIAL)
    {
      id: "floorLevel",
      cell: ({ row }) => {
        const propertyType = (row.original as unknown as PropertyTypeCheck)
          .propertyType.type;
        const isResidential = propertyType?.toLowerCase() === "residential";

        return (
          <div className="w-32">
            {isResidential &&
            row.original.floorLevel !== null &&
            row.original.floorLevel !== undefined ? (
              <Badge variant="secondary" className="text-xs">
                {row.original.floorLevel}
                {getOrdinalSuffix(row.original.floorLevel)}
              </Badge>
            ) : (
              <span className="text-muted-foreground">N/A</span>
            )}
          </div>
        );
      },
      header: ({ column }) => (
        <ColumnHeader column={column} title={t("Table.floorLevel")} />
      ),
    },
    // HAS TRANSFORMERS COLUMN (ONLY FOR COMMERCIAL)
    {
      id: "hasTransformers",
      cell: ({ row }) => {
        const propertyType = (row.original as unknown as PropertyTypeCheck)
          .propertyType.type;
        const isCommercial = propertyType?.toLowerCase() === "commercial";

        return (
          <div className="w-32">
            {isCommercial &&
            row.original.hasTransformers !== null &&
            row.original.hasTransformers !== undefined ? (
              <span className="text-sm">
                {row.original.hasTransformers ? "Yes" : "No"}
              </span>
            ) : (
              <span className="text-muted-foreground">N/A</span>
            )}
          </div>
        );
      },
      header: ({ column }) => (
        <ColumnHeader column={column} title={t("Table.hasTransformers")} />
      ),
    },
    // HAS GENERATOR COLUMN (ONLY FOR COMMERCIAL)
    {
      id: "hasGenerator",
      cell: ({ row }) => {
        const propertyType = (row.original as unknown as PropertyTypeCheck)
          .propertyType.type;
        const isCommercial = propertyType?.toLowerCase() === "commercial";

        return (
          <div className="w-32">
            {isCommercial &&
            row.original.hasGenerator !== null &&
            row.original.hasGenerator !== undefined ? (
              <span className="text-sm">
                {row.original.hasGenerator ? "Yes" : "No"}
              </span>
            ) : (
              <span className="text-muted-foreground">N/A</span>
            )}
          </div>
        );
      },
      header: ({ column }) => (
        <ColumnHeader column={column} title={t("Table.hasGenerator")} />
      ),
    },
    // BUSINESS TYPE COLUMN (ONLY FOR COMMERCIAL)
    {
      id: "businessType",
      cell: ({ row }) => {
        const propertyType = (row.original as unknown as PropertyTypeCheck)
          .propertyType.type;
        const isCommercial = propertyType?.toLowerCase() === "commercial";

        return (
          <div className="w-32">
            {isCommercial && row.original.businessType ? (
              <Badge variant="outline" className="capitalize">
                {row.original.businessType.toLowerCase()}
              </Badge>
            ) : (
              <span className="text-muted-foreground">N/A</span>
            )}
          </div>
        );
      },
      header: ({ column }) => (
        <ColumnHeader column={column} title={t("Table.businessType")} />
      ),
    },
    // PARKING SPACES COLUMN (ONLY FOR COMMERCIAL)
    {
      id: "parkingSpaces",
      cell: ({ row }) => {
        const propertyType = (row.original as unknown as PropertyTypeCheck)
          .propertyType.type;
        const isCommercial = propertyType?.toLowerCase() === "commercial";

        return (
          <div className="w-32">
            {isCommercial &&
            row.original.parkingSpaces !== null &&
            row.original.parkingSpaces !== undefined ? (
              <span className="text-sm font-medium">
                {row.original.parkingSpaces}
              </span>
            ) : (
              <span className="text-muted-foreground">N/A</span>
            )}
          </div>
        );
      },
      header: ({ column }) => (
        <ColumnHeader column={column} title={t("Table.parkingSpaces")} />
      ),
    },
    // HAS LOADING DOCK COLUMN (ONLY FOR COMMERCIAL)
    {
      id: "hasLoadingDock",
      cell: ({ row }) => {
        const propertyType = (row.original as unknown as PropertyTypeCheck)
          .propertyType.type;
        const isCommercial = propertyType?.toLowerCase() === "commercial";

        return (
          <div className="w-32">
            {isCommercial &&
            row.original.hasLoadingDock !== null &&
            row.original.hasLoadingDock !== undefined ? (
              <span className="text-sm">
                {row.original.hasLoadingDock ? "Yes" : "No"}
              </span>
            ) : (
              <span className="text-muted-foreground">N/A</span>
            )}
          </div>
        );
      },
      header: ({ column }) => (
        <ColumnHeader column={column} title={t("Table.hasLoadingDock")} />
      ),
    },
    // CEILING HEIGHT COLUMN (ONLY FOR COMMERCIAL)
    {
      id: "ceilingHeight",
      cell: ({ row }) => {
        const propertyType = (row.original as unknown as PropertyTypeCheck)
          .propertyType.type;
        const isCommercial = propertyType?.toLowerCase() === "commercial";

        return (
          <div className="w-32">
            {isCommercial &&
            row.original.cellingHeight !== null &&
            row.original.cellingHeight !== undefined ? (
              <span className="text-sm font-medium">
                {row.original.cellingHeight}m
              </span>
            ) : (
              <span className="text-muted-foreground">N/A</span>
            )}
          </div>
        );
      },
      header: ({ column }) => (
        <ColumnHeader column={column} title={t("Table.ceilingHeight")} />
      ),
    },
    // FIRE SAFETY RATING COLUMN (ONLY FOR COMMERCIAL)
    {
      id: "fireSafetyRating",
      cell: ({ row }) => {
        const propertyType = (row.original as unknown as PropertyTypeCheck)
          .propertyType.type;
        const isCommercial = propertyType?.toLowerCase() === "commercial";

        return (
          <div className="w-32">
            {isCommercial &&
            row.original.fireSafeyRating !== null &&
            row.original.fireSafeyRating !== undefined ? (
              <Badge variant="secondary">{row.original.fireSafeyRating}</Badge>
            ) : (
              <span className="text-muted-foreground">N/A</span>
            )}
          </div>
        );
      },
      header: ({ column }) => (
        <ColumnHeader column={column} title={t("Table.fireSafetyRating")} />
      ),
    },
    // IS POWER ON FULL DAY COLUMN (ONLY FOR COMMERCIAL)
    {
      id: "isPowerOnFullDay",
      cell: ({ row }) => {
        const propertyType = (row.original as unknown as PropertyTypeCheck)
          .propertyType.type;
        const isCommercial = propertyType?.toLowerCase() === "commercial";

        return (
          <div className="w-32">
            {isCommercial &&
            row.original.isPowerOnFullDay !== null &&
            row.original.isPowerOnFullDay !== undefined ? (
              <span className="text-sm">
                {row.original.isPowerOnFullDay ? "Yes" : "No"}
              </span>
            ) : (
              <span className="text-muted-foreground">N/A</span>
            )}
          </div>
        );
      },
      header: ({ column }) => (
        <ColumnHeader column={column} title={t("Table.powerFullDay")} />
      ),
    },
    // LAND TYPE COLUMN (ONLY FOR LANDED)
    {
      id: "landType",
      cell: ({ row }) => {
        const propertyType = (row.original as unknown as PropertyTypeCheck)
          .propertyType.type;
        const isLanded = propertyType?.toLowerCase() === "landed";

        return (
          <div className="w-32">
            {isLanded && row.original.landType ? (
              <Badge variant="outline" className="capitalize">
                {row.original.landType.toLowerCase()}
              </Badge>
            ) : (
              <span className="text-muted-foreground">N/A</span>
            )}
          </div>
        );
      },
      header: ({ column }) => (
        <ColumnHeader column={column} title={t("Table.landType")} />
      ),
    },
    // FENCE TYPE COLUMN (ONLY FOR LANDED)
    {
      id: "fenceType",
      cell: ({ row }) => {
        const propertyType = (row.original as unknown as PropertyTypeCheck)
          .propertyType.type;
        const isLanded = propertyType?.toLowerCase() === "landed";

        return (
          <div className="w-32">
            {isLanded && row.original.fenceType ? (
              <Badge variant="outline" className="capitalize">
                {row.original.fenceType.toLowerCase()}
              </Badge>
            ) : (
              <span className="text-muted-foreground">N/A</span>
            )}
          </div>
        );
      },
      header: ({ column }) => (
        <ColumnHeader column={column} title={t("Table.fenceType")} />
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
        <ColumnHeader column={column} title={t("Table.createdBy")} />
      ),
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
                <DropdownMenuLabel>{t("Actions.title")}</DropdownMenuLabel>
                <DropdownMenuGroup>
                  {listType == "TRASH" ? (
                    <>
                      <DropdownMenuItem
                        data-test-id={"restore"}
                        onClick={() =>
                          setToRestore(row.original as CustomPropertyType)
                        }
                      >
                        <RefreshCcw className="mr-2 h-4 w-4" />
                        <span>{t("Actions.restore")}</span>
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        data-test-id={"delete"}
                        onClick={() =>
                          setToDelete(row.original as CustomPropertyType)
                        }
                      >
                        <Trash className="mr-2 h-4 w-4" />
                        <span>{t("Actions.delete")}</span>
                      </DropdownMenuItem>
                    </>
                  ) : (
                    <DropdownMenuItem
                      data-test-id={"soft-delete"}
                      onClick={() =>
                        setToSoftDelete(row.original as CustomPropertyType)
                      }
                    >
                      <Trash className="mr-2 h-4 w-4" />
                      <span>{t("Actions.moveToTrash")}</span>
                    </DropdownMenuItem>
                  )}
                </DropdownMenuGroup>

                {listType !== "TRASH" && (
                  <>
                    <DropdownMenuSeparator />

                    <DropdownMenuLabel>{t("Status.title")}</DropdownMenuLabel>
                    {(row.original.status == "PENDING" ||
                      row.original.status == "REJECTED") && (
                      <DropdownMenuGroup>
                        <DropdownMenuItem
                          data-test-id={"status"}
                          onClick={() => setToApprove(row.original)}
                        >
                          <Wand className="mr-2 h-4 w-4" />
                          <span>{t("Status.approve")}</span>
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
                          <span>{t("Status.reject")}</span>
                        </DropdownMenuItem>
                      </DropdownMenuGroup>
                    )}
                    {!!(row.original as CustomPropertyType)
                      .propertyTransaction && (
                      <>
                        <DropdownMenuSeparator />
                        <DropdownMenuLabel>
                          {t("Payment.title")}
                        </DropdownMenuLabel>
                        <DropdownMenuGroup>
                          <DropdownMenuItem
                            data-test-id={"payment-view"}
                            onClick={() =>
                              setToViewPayment(
                                row.original as CustomPropertyType,
                              )
                            }
                          >
                            <Eye className="mr-2 h-4 w-4" />
                            <span>{t("Payment.view")}</span>
                          </DropdownMenuItem>
                        </DropdownMenuGroup>
                      </>
                    )}

                    <DropdownMenuSeparator />
                    <DropdownMenuLabel>{t("Detail.title")}</DropdownMenuLabel>
                    <DropdownMenuGroup>
                      <DropdownMenuItem
                        data-test-id={"detail-view"}
                        onClick={async () => {
                          await redirectToCustomerPortal(
                            row.original.id as string,
                          );
                        }}
                      >
                        <Eye className="mr-2 h-4 w-4" />
                        <span>{t("Detail.view")}</span>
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
