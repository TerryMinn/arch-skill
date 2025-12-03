"use server";

import { PropertyHeaders } from "@/constants/csv";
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
          {
            isDeleted: false,
          },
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
          {
            isDeleted: false,
          },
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

export const getDeletedPropertiesAction = async ({
  limit = 10,
  page = 1,
  q = "",
  sort_by = "createdAt",
  sort_dir = "desc",
}: PaginationQuery) => {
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

          {
            isDeleted: true,
          },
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

          {
            isDeleted: true,
          },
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

export async function exportPropertiesAction(isPending: boolean) {
  try {
    const properties = await db.properties.findMany({
      where: {
        status: isPending
          ? "PENDING"
          : {
              not: "PENDING",
            },
      },
      include: {
        createdBy: {
          select: {
            name: true,
            email: true,
            phone: true,
          },
        },
        propertyType: true,
        propertyPrice: {
          include: {
            paymentPlan: true,
          },
        },
        propertyRegion: {
          include: {
            region: true,
            townShip: true,
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    const rows = properties.map((property) => {
      return [
        property.id,
        `"${(property.title || "").replace(/"/g, '""')}"`,
        property.propertyType?.name || "",
        property.status || "",
        property.type || "",
        property.propertyPrice?.price?.toString() || "0",
        "MMK", // Assuming currency is MMK
        property.propertyPrice?.priceRange || "",
        property.propertyPrice?.isNegotiable ? "Yes" : "No",
        property.propertyRegion?.region?.name || "",
        property.propertyRegion?.townShip?.name || "",
        property.furnish || "",
        property.bedRooms || "",
        property.bathRooms || "",
        property.floorLevel?.toString() || "",
        property.ownerShip || "",
        `"${(property.sellerName || "").replace(/"/g, '""')}"`,
        property.contactNo || "",
        property.email || "",
        property.isPublish ? "Yes" : "No",
        `"${(property.createdBy?.name || "").replace(/"/g, '""')}"`,
        new Date(property.createdAt).toISOString().split("T")[0],
      ];
    });

    const csvData = [
      PropertyHeaders.join(","),
      ...rows.map((row) => row.join(",")),
    ].join("\r\n");

    return {
      success: true,
      data: {
        csvData,
        filename: `properties-export-${new Date().toISOString().split("T")[0]}.csv`,
      },
      message: "Successfully exported csv.",
    };
  } catch (error) {
    console.error("Property export error:", error);
    return { success: false, message: "Failed to export properties" };
  }
}

export const getPropertyTypes = async () => {
  try {
    const data = await db.propertyType.findMany({});

    return {
      success: true,
      message: "Successfully fetched property types",
      data,
    };
  } catch (error) {
    return {
      success: false,
      message: (error as Error)?.message || "Failed to fetch property types",
      data: [],
    };
  }
};

export const deletePropertyAction = async (
  state: ActionState,
  propertyId: string
) => {
  try {
    const hasPermission = await checkUserPermission({
      property: ["delete"],
    });

    if (!hasPermission.success) {
      throw new Error("You don't have access to perform this action");
    }
    await db.properties.delete({
      where: {
        id: propertyId,
      },
    });

    return {
      success: true,
      message: "Successfully deleted the property",
    };
  } catch (error) {
    return {
      message: (error as Error).message || "Failed to delete the property",
      success: false,
    };
  }
};

export const softDeletePropertyAction = async (
  state: ActionState,
  propertyId: string
) => {
  try {
    const hasPermission = await checkUserPermission({
      property: ["soft-delete"],
    });

    if (!hasPermission.success) {
      throw new Error("You don't have access to perform this action");
    }
    await db.properties.update({
      where: {
        id: propertyId,
      },
      data: {
        isDeleted: true,
      },
    });

    return {
      success: true,
      message: "Successfully moved the property to trash",
    };
  } catch (error) {
    return {
      message:
        (error as Error).message || "Failed to move the property to trash",
      success: false,
    };
  }
};

export const restorePropertyAction = async (
  state: ActionState,
  propertyId: string
) => {
  try {
    const hasPermission = await checkUserPermission({
      property: ["restore"],
    });

    if (!hasPermission.success) {
      throw new Error("You don't have access to perform this action");
    }
    await db.properties.update({
      where: {
        id: propertyId,
      },
      data: {
        isDeleted: false,
      },
    });

    return {
      success: true,
      message: "Successfully restored the property",
    };
  } catch (error) {
    return {
      message: (error as Error).message || "Failed to restore the property",
      success: false,
    };
  }
};
