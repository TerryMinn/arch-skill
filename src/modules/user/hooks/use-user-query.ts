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
import { useState } from "react";
import { useUserColumn } from "./use-user-column";
import { getUsersAction } from "@/actions/user.actions";
import { useSearchParams } from "next/navigation";
import { getQueryParam } from "@/lib/utils";
import { PaginationQuery } from "@/types";
import { UserI } from "@/types/user";

const useUserQuery = ({
  onVerificationSend,
}: {
  onVerificationSend: (data: UserI) => void;
}) => {
  const queryParams = useSearchParams();
  const query = getQueryParam(queryParams) as PaginationQuery;

  const [sorting, setSorting] = useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({});
  const [rowSelection, setRowSelection] = useState<Record<string, boolean>>({});

  const UserColumn = useUserColumn({
    onVerificationSend,
  });

  const { data: queryData, isLoading } = useQuery({
    queryKey: ["user", query],
    queryFn: async () => {
      const response = await getUsersAction(query);
      return response;
    },
  });

  const table = useReactTable({
    data: queryData?.data || [],
    columns: UserColumn,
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

export default useUserQuery;
