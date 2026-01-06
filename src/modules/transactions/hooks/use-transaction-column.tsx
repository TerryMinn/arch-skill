import { Checkbox } from "@/components/ui/checkbox";
import { ColumnDef } from "@tanstack/react-table";

import ColumnHeader from "@/components/shared/table/column-header.client";
import { cn } from "@/lib/utils";
import { UserAvatar } from "@/modules/user/components/user-avatar.client";
import { CustomTransactions, IPropertyTransaction } from "@/types/transaction";
import { UserI } from "@/types/user";
import { useTranslations } from "next-intl";

export const useTransactionColumn: () => ColumnDef<CustomTransactions>[] =
  () => {
    const t = useTranslations("Transactions");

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
        accessorKey: "transactionId",
        cell: ({ row }) => (
          <div className="flex items-center gap-2 w-64">
            <div>
              <div className="flex items-center gap-2">
                <p className="font-medium font-mono text-sm">
                  {row.original.transactionId}
                </p>
              </div>
              <div
                className={cn(
                  " text-xs font-semibold px-2 py-1  w-fit rounded-full mt-2",
                  row.original.propertyTransaction.plan == "PREMIUM"
                    ? "text-yellow-600 bg-yellow-300/20"
                    : "text-green-600 bg-green-300/20"
                )}
              >
                {row.original.propertyTransaction.plan}
              </div>
            </div>
          </div>
        ),
        header: ({ column }) => (
          <ColumnHeader column={column} title={t("Table.transactionId")} />
        ),
      },
      {
        accessorKey: "amount",
        cell: (info) => {
          const amount = info.getValue() as bigint;
          return (
            <div className="w-32">
              <p className="font-medium">
                {new Intl.NumberFormat("en-US", {
                  style: "currency",
                  currency: "MMK",
                }).format(Number(amount))}
              </p>
            </div>
          );
        },
        header: ({ column }) => (
          <ColumnHeader column={column} title={t("Table.amount")} />
        ),
      },
      {
        accessorKey: "customerName",
        cell: (info) => (
          <div className="w-48">
            <p className="font-medium">{String(info.getValue())}</p>
            <p className="text-[12px] text-muted-foreground">
              {info.row.original.phoneNumber}
            </p>
          </div>
        ),
        header: ({ column }) => (
          <ColumnHeader column={column} title={t("Table.customer")} />
        ),
      },
      {
        accessorKey: "paymentSystem",
        cell: (info) => {
          const paymentSystem = info.row.original.paymentSystem;
          return (
            <div className="w-40">
              <p className="font-medium text-sm">{paymentSystem?.name}</p>
              <p className="text-[12px] text-muted-foreground font-mono">
                {paymentSystem?.accountNumber}
              </p>
            </div>
          );
        },
        header: ({ column }) => (
          <ColumnHeader column={column} title={t("Table.paymentSystem")} />
        ),
      },
      {
        accessorKey: "propertyTransaction",
        cell: (info) => {
          const propertyTransaction = info.getValue() as IPropertyTransaction;
          return (
            <div className="w-48">
              {propertyTransaction ? (
                <div>
                  <p className="font-medium text-sm truncate">
                    {propertyTransaction.property?.title}
                  </p>
                  <p className="text-[12px] text-muted-foreground capitalize truncate">
                    {propertyTransaction.property?.description}
                  </p>
                </div>
              ) : (
                <span className="text-muted-foreground text-sm">
                  No Property
                </span>
              )}
            </div>
          );
        },
        header: ({ column }) => (
          <ColumnHeader column={column} title={t("Table.property")} />
        ),
      },

      {
        accessorKey: "user",
        cell: (info) => {
          const user = info.getValue() as UserI;
          const createdAt = info.row.original.createdAt;

          return (
            <div className="flex items-center gap-2 w-64">
              <UserAvatar user={user} />
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <p className="font-medium text-sm truncate">{user?.name}</p>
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
    ];
  };
