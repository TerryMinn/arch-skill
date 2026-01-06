import { getTransactionsAction } from "@/actions/transaction.actions";
import { PropertyTransacations } from "@/generated/prisma";
import { getQueryParam } from "@/lib/utils";
import { PaginationQuery } from "@/types";
import { useQuery } from "@tanstack/react-query";
import {
  ColumnFiltersState,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  SortingState,
  useReactTable,
  VisibilityState,
} from "@tanstack/react-table";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { useTransactionColumn } from "./use-transaction-column";

export const useTransactionsQuery = () => {
  const queryParams = useSearchParams();
  const query = getQueryParam(queryParams) as PaginationQuery;

  const [sorting, setSorting] = useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({});
  const [rowSelection, setRowSelection] = useState<Record<string, boolean>>({});

  const PaymentSysetmColumn = useTransactionColumn();

  const { data: queryData, isLoading } = useQuery({
    queryKey: ["transactions", query],
    queryFn: async () => {
      const response = await getTransactionsAction(query);
      return response;
    },
  });

  const table = useReactTable({
    data: queryData?.data || [],
    columns: PaymentSysetmColumn as unknown as PropertyTransacations[],
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    getFilteredRowModel: getFilteredRowModel(),
    onColumnVisibilityChange: setColumnVisibility,
    onRowSelectionChange: setRowSelection,
    manualPagination: true,
    pageCount: queryData?.pagination?.totalPages || 1,
    state: {
      sorting,
      columnFilters,
      columnVisibility,
      rowSelection,
      pagination: {
        pageIndex:
          Number(query.page ?? (queryData?.pagination?.currentPage || 1)) - 1,
        pageSize: Number(query.limit ?? (queryData?.pagination?.limit || 10)),
      },
    },
  });

  return { table, isLoading };
};
