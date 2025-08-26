import { NavItem } from "@/types";
import { clsx, type ClassValue } from "clsx";
import { ReadonlyURLSearchParams } from "next/navigation";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function checkIsActive(href: string, item: NavItem) {
  if (typeof window === "undefined") return undefined;
  const url = new URL(item.url as string, window.location.origin);
  return href === url.pathname;
}

/**
 * Converts URL search parameters to a plain object of key-value pairs.
 *
 * @param query - The URL search parameters to extract.
 * @returns An object where each key is a query parameter name and each value is its corresponding string value.
 */
export function getQueryParam(query: ReadonlyURLSearchParams) {
  const queryParams: { [key: string]: string } = {};
  for (const [key, value] of query.entries()) {
    queryParams[key] = value;
  }
  return queryParams;
}
