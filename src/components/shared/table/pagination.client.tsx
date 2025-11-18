"use client";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useQueryParams } from "@/hooks/use-query-params";
import { Table } from "@tanstack/react-table";
import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
} from "lucide-react";
import { useTranslations } from "next-intl";

interface PaginationProps<TData> {
  table?: Table<TData>;
}

export function Pagination<TData>({ table }: PaginationProps<TData>) {
  const t = useTranslations("General");
  const { setQuery } = useQueryParams();

  const handlePageChange = (page: number) => {
    setQuery({ page });
  };

  const handlePageSizeChange = (value: string) => {
    setQuery({ page: 1, limit: Number(value) });
    table?.setPageSize(Number(value));
  };

  return (
    <div className="flex flex-row items-center gap-0 md:gap-3 justify-between px-2 w-full">
      <div className="flex flex-col items-center md:flex-1  md:flex-row">
        <div className="flex-1 text-sm hidden md:block text-muted-foreground">
          {t("rowsSelected", {
            count: table?.getFilteredSelectedRowModel().rows.length as number,
            total: table?.getFilteredRowModel().rows.length as number,
          })}
        </div>
        <div className="flex items-center space-x-6 lg:space-x-8">
          <div className="flex items-center space-x-2">
            <p className="text-sm font-medium">{t("rowsPerPage")}</p>
            <Select
              value={`${table?.getState().pagination.pageSize}`}
              onValueChange={handlePageSizeChange}
            >
              <SelectTrigger className="h-8 w-[70px]" data-test-id={"p-count"}>
                <SelectValue
                  placeholder={table?.getState().pagination.pageSize}
                />
              </SelectTrigger>
              <SelectContent side="top">
                {[10, 20, 30, 40, 50].map((pageSize) => (
                  <SelectItem
                    data-test-id={"p-count-list"}
                    key={pageSize}
                    value={`${pageSize}`}
                  >
                    {pageSize}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      <div className="flex  gap-0 md:gap-3 flex-col items-center md:flex-row">
        <div className="flex w-[100px] items-center justify-center text-sm font-medium gap-1">
          {t("pageInfo", {
            current: (table?.getState().pagination.pageIndex ?? 0) + 1,
            total: table?.getPageCount() ?? 0,
          })}
        </div>
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            className="hidden h-8 w-8 p-0 lg:flex"
            onClick={() => {
              table?.setPageIndex(0);
              handlePageChange(1);
            }}
            data-test-id={"p-prev-first"}
            disabled={!table?.getCanPreviousPage()}
          >
            <ChevronsLeft />
          </Button>
          <Button
            variant="outline"
            className="h-8 w-8 p-0"
            onClick={() => {
              table?.previousPage();
              handlePageChange(table!.getState().pagination.pageIndex);
            }}
            data-test-id={"p-prev"}
            disabled={!table?.getCanPreviousPage()}
          >
            <ChevronLeft />
          </Button>
          <Button
            variant="outline"
            className="h-8 w-8 p-0"
            onClick={() => {
              table?.nextPage();
              handlePageChange(
                (table?.getState().pagination.pageIndex ?? 0) + 2
              );
            }}
            data-test-id={"p-next"}
            disabled={!table?.getCanNextPage()}
          >
            <ChevronRight />
          </Button>
          <Button
            variant="outline"
            data-test-id={"p-next-last"}
            className="hidden h-8 w-8 p-0 lg:flex"
            onClick={() => {
              table?.setPageIndex(table.getPageCount() - 1);
              handlePageChange(table?.getPageCount() ?? 0);
            }}
            disabled={!table?.getCanNextPage()}
          >
            <ChevronsRight />
          </Button>
        </div>
      </div>
    </div>
  );
}
