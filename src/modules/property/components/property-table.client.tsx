"use client";

import { Pagination } from "@/components/shared/table/pagination.client";
import TableTool from "@/components/shared/table/table-tool.client";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import UserTableLoader from "@/modules/user/components/user-table-loader.client";
import { PropertyListingType } from "@/types/property";
import { flexRender } from "@tanstack/react-table";
import { useTranslations } from "next-intl";
import { usePropertyQuery } from "../hooks/use-property-view-model";
import PropertyModelProvider from "./property-model-provider";

const PropertyTable = ({ listType }: { listType: PropertyListingType }) => {
  const t = useTranslations("General");
  const { table, isLoading } = usePropertyQuery({
    listType,
  });

  if (isLoading) {
    return <UserTableLoader />;
  }

  return (
    <div className="w-full h-full">
      <PropertyModelProvider listType={listType} />
      <TableTool table={table} />
      <div className="rounded-lg border overflow-hidden">
        <Table className="min-w-full">
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <TableHead
                    key={header.id}
                    className="last:rounded-tr first:rounded-tl"
                  >
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() && "selected"}
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={table.getAllColumns().length}
                  className="h-24 text-center"
                >
                  {t("noResults")}
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      <div className="flex items-center justify-end space-x-2 py-4">
        <Pagination table={table} />
      </div>
    </div>
  );
};

export default PropertyTable;
