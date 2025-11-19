import { LucideProps } from "lucide-react/dist/lucide-react.suffixed";
import React, { ForwardRefExoticComponent, RefAttributes } from "react";

export type ServerActionResponseType<T> = {
  data: T | null;
  error: string | null;
  message: string;
  statusCode: number;
  success: boolean;
};

interface BaseNavItem {
  title: string;
  badge?: string;
  icon?: React.ElementType;
  intl: string;
}

export type NavLink = BaseNavItem & {
  url: string;
  items?: never;
};

export type NavCollapsible = BaseNavItem & {
  items: (BaseNavItem & { url: string })[];
  url?: never;
};

export type ActionState = {
  message?: string;
  success?: boolean;
};

export type NavItem = NavCollapsible | NavLink;

export interface NavGroupType {
  title: string;
  items: NavItem[];
  intl: string;
}

export interface SettingGroupType {
  icon: ForwardRefExoticComponent<
    Omit<LucideProps, "ref"> & RefAttributes<SVGSVGElement>
  >;
  title: string;
  path: string;
}

export type BasePaginationQuery = {
  q?: string;
  page?: number;
  limit?: number;
  sort_by?: string;
  sort_dir?: string;
};

export type PaginationQuery<
  T extends object = {
    role?: string;
    createdBy?: string;
  },
> = BasePaginationQuery & T;

export type ActionFunction = (
  state: ActionState,
  formData: FormData
) => Promise<{
  message: string;
  success: boolean;
}>;

export type UrlsType = { provider: string; url: string }[];
