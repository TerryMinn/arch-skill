"use server";

import { ResponseStatus } from "@/constants/status";
import db from "@/lib/db";
import { PaginationQuery } from "@/types";

export const getUsersAction = async ({
  limit = 10,
  page = 1,
  q = "",
  sort_by = "createdAt",
  sort_dir = "desc",
  // role,
  // createdBy,
}: PaginationQuery) => {
  const skip = (page - 1) * limit || 0;

  const filters = [];

  filters.push({
    name: {
      contains: q,
      mode: "insensitive" as const,
    },
  });

  const [categories, total] = await Promise.all([
    db.user.findMany({
      where: {
        AND: filters,
      },
      take: Number(limit),
      skip: skip,
      orderBy: {
        [sort_by as string]: sort_dir,
      },
      //  include: { accounts: true, sessions: true },
    }),
    db.user.count({
      where: {
        AND: filters,
      },
    }),
  ]);

  const result = {
    data: categories,
    pagination: {
      currentPage: page,
      limit,
      totalPages: Math.ceil(total / limit),
      totalItems: total,
    },
    message: ResponseStatus.OK,
  };

  return result;
};
