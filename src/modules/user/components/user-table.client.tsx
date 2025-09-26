"use client";

import TableTool from "@/components/shared/table/table-tool.client";
import React from "react";
import useUserQuery from "../hooks/use-user-query";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import {flexRender} from "@tanstack/react-table";
import {useUserColumn} from "../hooks/use-user-column";
import {Pagination} from "@/components/shared/table/pagination.client";
import UserTableLoader from "./user-table-loader.client";

const UserTable = () => {
    const {table, isLoading} = useUserQuery();
    const UserColumn = useUserColumn();

    if (isLoading) {
        return <UserTableLoader/>;
    }

    return (
        <div className="w-full h-full bg-red-500 ">
            <TableTool table={table}/>
            <div className="rounded-lg border overflow-hidden">
                <Table>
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
                                    colSpan={UserColumn.length}
                                    className="h-24 text-center"
                                >
                                    No results.
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </div>
            <div className="flex items-center justify-end space-x-2 py-4">
                <Pagination table={table}/>
            </div>
        </div>
    );
};

export default UserTable;
