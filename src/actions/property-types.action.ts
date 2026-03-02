"use server";

import { ResponseStatus } from "@/constants/status";
import { PropertyType } from "@/generated/prisma";
import { auth } from "@/lib/auth/auth";
import { checkUserPermission } from "@/lib/auth/permissions/check-permission";
import db from "@/lib/db";
import { ActionState, PaginationQuery } from "@/types";
import {
  AddNewPropertySchema,
  UpdatePropertySchema,
} from "@/types/property-type";
import { revalidatePath } from "next/cache";
import { headers } from "next/headers";

export const getPropertyTypesAction = async ({
  limit = 10,
  page = 1,
  q = "",
  sort_by = "createdAt",
  sort_dir = "desc",
}: PaginationQuery) => {
  const skip = (page - 1) * limit || 0;

  const filters = [];

  filters.push({
    name: {
      contains: q,
      mode: "insensitive" as const,
    },
  });

  const [propertyTypes, total] = await Promise.all([
    db.propertyType.findMany({
      where: {
        AND: [...filters],
      },
      take: Number(limit),
      skip: skip,
      orderBy: {
        [sort_by as string]: sort_dir,
      },
      include: {
        _count: {
          select: {
            Properties: true,
            AgentPropertyTypes: true,
          },
        },
        // createdBy: true,
      },
    }),
    db.propertyType.count({
      where: {
        AND: [...filters],
      },
    }),
  ]);

  // Transform data to include isDeleteAble field
  const propertyTypesWithDeleteStatus = propertyTypes.map((propertyType) => {
    const { _count, ...rest } = propertyType;
    return {
      ...rest,
      isDeleteAble: _count.Properties === 0 && _count.AgentPropertyTypes === 0,
    };
  });

  const result = {
    data: propertyTypesWithDeleteStatus,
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

export const createPropertyTypeAction = async (
  state: ActionState,
  formData: FormData
) => {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session?.user) {
      throw new Error("Unauthorized");
    }

    const hasPermission = await checkUserPermission({
      propertyType: ["create"],
    });

    if (!hasPermission.success) {
      throw new Error("You don't have access to create the property types");
    }

    const payload: PropertyType = Object.fromEntries(
      formData
    ) as unknown as PropertyType;

    const validation = AddNewPropertySchema.safeParse(payload);

    if (!validation.success) {
      return {
        message: validation.error.issues[0].message,
        success: false,
      };
    }

    await db.propertyType.create({
      data: {
        name: payload.name,
        slug: payload.name
          .toLowerCase()
          .replace(/\s+/g, "-") // Replace spaces with dashes
          .replace(/[^\w\-]/g, "") // Remove non-word characters except dashes
          .replace(/\-\-+/g, "-") // Replace multiple dashes with single dash
          .replace(/^-+/, "") // Trim dashes from start
          .replace(/-+$/, "") // Trim dashes from end
          .trim(),
        createdById: session.user.id,
        icon: payload.icon,
        description: payload.description,
        type: payload.type,
      },
    });

    revalidatePath("/dashboard/properties/types");
    return {
      message: "Succesfully create the property type",
      success: true,
    };
  } catch (e) {
    return {
      message: (e as Error).message,
      success: false,
    };
  }
};

export const updatePropertyTypeAction = async (
  state: ActionState,
  body: { formData: FormData; propertyTypeId: string }
) => {
  try {
    const hasPermission = await checkUserPermission({
      propertyType: ["update"],
    });

    if (!hasPermission.success) {
      throw new Error("You don't have access to update the propertyType");
    }

    const payload: PropertyType = Object.fromEntries(
      body.formData
    ) as unknown as PropertyType;

    const validation = UpdatePropertySchema.safeParse(payload);

    if (!validation.success) {
      return {
        message: validation.error.issues[0].message,
        success: false,
      };
    }

    const updatedPs = await db.propertyType.update({
      where: {
        id: body.propertyTypeId,
      },
      data: {
        name: payload.name,
        description: payload.description,
        icon: payload.icon,
      },
    });

    revalidatePath("/dashboard/properties/types");
    return {
      message: "Succesfully update the property type",
      success: true,
      data: updatedPs,
    };
  } catch (e) {
    return {
      message: (e as Error).message,
      success: false,
      data: null,
    };
  }
};

export const deletePropertyTypeAction = async (
  state: ActionState,
  propertyTypeId: string
) => {
  try {
    const hasPermission = await checkUserPermission({
      propertyType: ["delete"],
    });

    if (!hasPermission.success) {
      throw new Error("You don't have access to delete the property type");
    }
    const response = await db.propertyType.delete({
      where: {
        id: propertyTypeId,
      },
    });

    revalidatePath("/dashboard/payment-system");

    return {
      message: "Successfully deleted the property type",
      success: true,
    };
  } catch (e) {
    return {
      message: (e as Error).message,
      success: false,
    };
  }
};

export async function exportPropertyTypesCSVAction() {
  try {
    const propertyTypes = await db.propertyType.findMany({
      orderBy: {
        name: "asc",
      },
    });

    const headers = ["ID", "Name", "Slug", "Created At", "Updated At"];

    const rows = propertyTypes.map((propertyType) => [
      propertyType.id,
      `"${propertyType.name.replace(/"/g, '""')}"`,
      propertyType.slug,
      new Date(propertyType.createdAt).toISOString(),
      new Date(propertyType.updatedAt).toISOString(),
    ]);

    const csvData = [
      headers.join(","),
      ...rows.map((row) => row.join(",")),
    ].join("\n");

    const timestamp = new Date().toISOString().split("T")[0];
    const filename = `property-types-export-${timestamp}.csv`;

    return {
      success: true,
      data: {
        csvData,
        filename,
      },
      message: "Successfully exported property types as CSV.",
    };
  } catch (error) {
    console.error("Property Types export error:", error);
    return {
      success: false,
      message: "Failed to export property types",
      error: error instanceof Error ? error.message : "Unknown error",
    };
  }
}
