import {
  approvePropertyAction,
  getPropertiesAction,
  rejectPropertyAction,
} from "@/actions/property.actions";
import { Properties } from "@/generated/prisma";
import useToast from "@/hooks/use-toast";
import { getQueryParam } from "@/lib/utils";
import { PaginationQuery } from "@/types";
import { PropertyListingType, ResponseProperty } from "@/types/property";
import { useQuery, useQueryClient } from "@tanstack/react-query";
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
import { startTransition, useActionState, useState } from "react";
import { usePropertyColumns } from "./use-property-column";

type PropsType = {
  property: Properties;
  onOpenChange: () => void;
  isOpen?: boolean;
  listType: PropertyListingType;
};

export const usePropertyQuery = ({
  listType,
}: {
  listType: PropertyListingType;
}) => {
  const queryParams = useSearchParams();
  const query = getQueryParam(queryParams) as PaginationQuery;

  const [sorting, setSorting] = useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({
    bio: false,
    urls: false,
  });
  const [rowSelection, setRowSelection] = useState<Record<string, boolean>>({});

  const PropertyColumn = usePropertyColumns();

  const { data: queryData, isLoading } = useQuery({
    queryKey: ["property", listType, query],
    queryFn: async () => {
      const response = await getPropertiesAction(query, listType == "PENDING");
      return response;
    },
  });

  const table = useReactTable({
    data: queryData?.data || [],
    columns: PropertyColumn,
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

export const useApprovePropertyMutate = ({
  property,
  onOpenChange,
  listType,
}: PropsType) => {
  const queryClient = useQueryClient();

  const queryParams = useSearchParams();
  const query = getQueryParam(queryParams) as PaginationQuery;

  const [state, formAction] = useActionState(approvePropertyAction, {
    success: false,
    message: "",
  });

  useToast({ state });

  const onSubmit = async () => {
    const previousData = queryClient.getQueryData(["property", listType, {}]);

    try {
      queryClient.setQueryData(
        ["property", listType, query],
        (preData: ResponseProperty) => {
          return {
            ...preData,
            data: preData.data.map((ele) => {
              return ele.id == property.id
                ? { ...ele, status: "APPROVED" }
                : ele;
            }),
          };
        }
      );

      startTransition(() => {
        formAction(property.id);
      });
      onOpenChange();
    } catch (error) {
      console.log("Error:", error);
      queryClient.setQueryData(["property", listType, query], previousData);
    } finally {
      queryClient.invalidateQueries({
        queryKey: ["property", listType, query],
      });
    }
  };

  return { onSubmit };
};

export const useRejectPropertyMutate = ({
  property,
  onOpenChange,
  listType,
}: PropsType) => {
  const queryClient = useQueryClient();

  const queryParams = useSearchParams();
  const query = getQueryParam(queryParams) as PaginationQuery;

  const [state, formAction] = useActionState(rejectPropertyAction, {
    success: false,
    message: "",
  });

  useToast({ state });

  const onSubmit = async () => {
    const previousData = queryClient.getQueryData(["property", listType, {}]);

    try {
      queryClient.setQueryData(
        ["property", listType, query],
        (preData: ResponseProperty) => {
          return {
            ...preData,
            data: preData.data.map((ele) => {
              return ele.id == property.id
                ? { ...ele, status: "REJECTED" }
                : ele;
            }),
          };
        }
      );

      startTransition(() => {
        formAction(property.id);
      });
      onOpenChange();
    } catch (error) {
      console.log("Error:", error);
      queryClient.setQueryData(["property", listType, query], previousData);
    } finally {
      queryClient.invalidateQueries({
        queryKey: ["property", listType, query],
      });
    }
  };

  return { onSubmit };
};
