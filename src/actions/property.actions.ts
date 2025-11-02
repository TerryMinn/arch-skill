"use server";

import { ResponseStatus } from "@/constants/status";
import { checkUserPermission } from "@/lib/auth/permissions/check-permission";
import db from "@/lib/db";
import { ActionState, PaginationQuery } from "@/types";
import { revalidatePath } from "next/cache";

export const getPropertiesAction = async (
  {
    limit = 10,
    page = 1,
    q = "",
    sort_by = "createdAt",
    sort_dir = "desc",
  }: PaginationQuery,
  isOnlyPending?: boolean
) => {
  const skip = (page - 1) * limit || 0;

  const filters = [];

  filters.push({
    title: {
      contains: q,
      mode: "insensitive" as const,
    },
  });

  const [properties, total] = await Promise.all([
    db.properties.findMany({
      where: {
        AND: [
          ...filters,
          isOnlyPending
            ? { status: "PENDING" }
            : { NOT: { status: "PENDING" } },
        ],
      },
      take: Number(limit),
      skip: skip,
      orderBy: {
        [sort_by as string]: sort_dir,
      },
      include: {
        createdBy: true,
        propertyType: true,
        propertyPrice: true,
        propertyTransaction: {
          include: {
            transaction: {
              include: {
                paymentSystem: true,
              },
            },
          },
        },
      },
    }),
    db.properties.count({
      where: {
        AND: [
          ...filters,
          isOnlyPending
            ? { status: "PENDING" }
            : { NOT: { status: "PENDING" } },
        ],
      },
    }),
  ]);

  const result = {
    data: properties,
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

export const approvePropertyAction = async (
  state: ActionState,
  propertyId: string
) => {
  try {
    const hasPermission = await checkUserPermission({
      property: ["change-status"],
    });

    if (!hasPermission.success) {
      throw new Error("You don't have access to approve the post");
    }

    const updatedAgent = await db.properties.update({
      where: {
        id: propertyId,
      },
      data: {
        status: "APPROVED",
      },
    });
    revalidatePath("/dashboard/properties");

    return {
      success: true,
      message: "Successfully approved the property",
      data: updatedAgent,
    };
  } catch (error) {
    return {
      success: false,
      message: (error as Error).message || "Failed to approve the property",
    };
  }
};

export const rejectPropertyAction = async (
  state: ActionState,
  propertyId: string
) => {
  try {
    const hasPermission = await checkUserPermission({
      property: ["change-status"],
    });

    if (!hasPermission.success) {
      throw new Error("You don't have access to reject the post");
    }

    const updatedAgent = await db.properties.update({
      where: {
        id: propertyId,
      },
      data: {
        status: "REJECTED",
      },
    });
    revalidatePath("/dashboard/properties");

    return {
      success: true,
      message: "Successfully rejected the property",
      data: updatedAgent,
    };
  } catch (error) {
    return {
      success: false,
      message: (error as Error).message || "Failed to reject the property",
    };
  }
};
