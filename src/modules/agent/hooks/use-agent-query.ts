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
import { useSearchParams } from "next/navigation";
import { getQueryParam } from "@/lib/utils";
import { PaginationQuery } from "@/types";
import { useAgentColumn } from "./use-agent-column";
import { getAgentsAction } from "@/actions/agent.actions";

const useAgentQuery = () => {
  const queryParams = useSearchParams();
  const query = getQueryParam(queryParams) as PaginationQuery;

  const [sorting, setSorting] = useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({
    bio: false,
    urls: false,
  });
  const [rowSelection, setRowSelection] = useState<Record<string, boolean>>({});

  const AgentColumn = useAgentColumn();

  const { data: queryData, isLoading } = useQuery({
    queryKey: ["agent", query],
    queryFn: async () => {
      const response = await getAgentsAction(query);
      return response;
    },
  });

  const table = useReactTable({
    data: queryData?.data || [],
    columns: AgentColumn,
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

export default useAgentQuery;
