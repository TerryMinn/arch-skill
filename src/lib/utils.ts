import { NavItem } from "@/types";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function checkIsActive(href: string, item: NavItem) {
  if (typeof window === "undefined") return undefined;
  const url = new URL(item.url as string, window.location.origin);
  return href === url.pathname;
}
