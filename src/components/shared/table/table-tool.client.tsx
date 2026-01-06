"use client";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { SlidersHorizontalIcon } from "lucide-react";
import { startTransition, useEffect, useMemo, useState } from "react";

import { useQueryParams } from "@/hooks/use-query-params";
import { Table } from "@tanstack/react-table";
import { debounce } from "lodash";
import { useTranslations } from "next-intl";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../../ui/dropdown-menu";
// import { ROLE } from "@/constant/role";
// import RoleFilter from "./role-filter.client";
// import UserFilter from "./user-filter.client";

export function formatCamelCase(str: string): string {
  if (!str || typeof str !== "string") {
    return str;
  }

  return str
    .replace(/([A-Z])/g, " $1")
    .replace(/^./, (char) => char.toUpperCase())
    .trim();
}

interface FormToolProps<TData> {
  table?: Table<TData>;
}

const TableTool = <TData,>({ table }: FormToolProps<TData>) => {
  return (
    <div className="flex items-start  gap-3 md:gap-0 md:items-center flex-col md:flex-row mb-5">
      <div className="flex flex-col md:flex-row items-center gap-3">
        <FilterSearch />
        {/* <div className="flex gap-3">
          <RoleFilter title="Roles" options={ROLE} />
          <UserFilter title="Created By" />
        </div> */}
      </div>
      <ViewFilter table={table} />
    </div>
  );
};

const FilterSearch = () => {
  const { getQuery, setQuery } = useQueryParams();
  const [searchValue, setSearchValue] = useState(getQuery("q", ""));
  const t = useTranslations("TableTool");

  const debouncedSearch = useMemo(() => {
    return debounce((value: string) => {
      setQuery({ q: value, page: 1 });
    }, 500);
  }, [setQuery]);

  useEffect(() => {
    return () => {
      debouncedSearch.cancel();
    };
  }, [debouncedSearch]);

  useEffect(() => {
    setSearchValue(getQuery("q", ""));
  }, [getQuery]);

  return (
    <Button
      variant="outline"
      className={cn(
        "relative h-8 w-full flex-1 justify-start rounded-md bg-muted/25 text-sm font-normal text-muted-foreground shadow-none hover:bg-muted/50 sm:pr-12 md:w-40 md:flex-none lg:w-56 xl:w-64"
      )}
    >
      <input
        onChange={(e) => {
          const { value } = e.target;
          setSearchValue(value);
          startTransition(() => {
            debouncedSearch(value);
          });
        }}
        type="text"
        value={searchValue}
        data-test-id="search"
        className="outline-none"
        placeholder={t("filter") + "..."}
        name="q"
        id="q"
      />
      <kbd className="pointer-events-none absolute right-[0.3rem] top-[0.3rem] hidden h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium opacity-100 sm:flex">
        <span className="text-xs">⌘</span>F
      </kbd>
    </Button>
  );
};

const ViewFilter = <TData,>({ table }: FormToolProps<TData>) => {
  const t = useTranslations("TableTool");
  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger data-test-id="view-filter" asChild>
        <Button
          variant="outline"
          size="sm"
          className="ml-1 md:ml-auto h-8 flex text-[12px]"
        >
          <SlidersHorizontalIcon className="h-1 w-1" />
          {t("view")}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        className="w-[200px] custom-scrollbar max-h-[400px] overflow-y-auto"
      >
        <DropdownMenuLabel>{t("toggleColumns")}</DropdownMenuLabel>
        <DropdownMenuSeparator />
        {table
          ?.getAllColumns()
          .filter((column) => column.getCanHide())
          .map((column) => {
            return (
              <DropdownMenuCheckboxItem
                key={column.id}
                data-test-id="view-filter-option"
                checked={column.getIsVisible()}
                onCheckedChange={(value) => column.toggleVisibility(!!value)}
              >
                {formatCamelCase(column.id)}
              </DropdownMenuCheckboxItem>
            );
          })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default TableTool;
