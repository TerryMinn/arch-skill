import { NavItem, UrlsType } from "@/types";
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

export function getQueryParam(query: ReadonlyURLSearchParams) {
  const queryParams: { [key: string]: string } = {};
  for (const [key, value] of query.entries()) {
    queryParams[key] = value;
  }
  return queryParams;
}

export function splitName(fullName: string) {
  if (!fullName) {
    return {
      first_name: "",
      last_name: "",
    };
  }

  const parts = fullName.trim().split(/\s+/);

  let firstName = "";
  let lastName = "";

  if (parts.length === 1) {
    firstName = parts[0];
    lastName = "";
  } else {
    lastName = parts.pop() as string;
    firstName = parts.join(" ");
  }

  return {
    first_name: firstName,
    last_name: lastName,
  };
}

export const findSpecificProviderUrl = (provider: string, urls: UrlsType) => {
  return urls.find((el) => el.provider == provider);
};

export const getOrdinalSuffix = (floor: number) => {
  if (floor === 1) return "st";
  if (floor === 2) return "nd";
  if (floor === 3) return "rd";
  return "th";
};
