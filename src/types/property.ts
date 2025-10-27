import { Properties } from "@/generated/prisma";

export interface ResponseProperty {
  data: Properties[];
  pagination: {
    currentPage: number;
    limit: number;
    totalPages: number;
    totalItems: number;
  };
}
