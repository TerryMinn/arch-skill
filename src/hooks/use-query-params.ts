"use client";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback } from "react";

export type QueryParams = Record<string, string | number | null>;

export const useQueryParams = <T extends QueryParams>() => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const getQuery = useCallback(
    (key: keyof T, defaultValue?: string): string | undefined => {
      return searchParams.get(key as string) ?? defaultValue;
    },
    [searchParams]
  );

  const setQuery = useCallback(
    (params: T) => {
      const newParams = new URLSearchParams(searchParams.toString());
      for (const [key, value] of Object.entries(params)) {
        if (value === null || value === undefined || value === "") {
          newParams.delete(key);
        } else {
          newParams.set(key, String(value));
        }
      }
      router.push(`${pathname}?${newParams.toString()}`);
    },
    [pathname, router, searchParams]
  );

  return { getQuery, setQuery };
};
