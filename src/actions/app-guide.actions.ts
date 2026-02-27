"use server";

import { ResponseStatus } from "@/constants/status";
import { AppGuide } from "@/generated/prisma";
import { auth } from "@/lib/auth/auth";
import { checkUserPermission } from "@/lib/auth/permissions/check-permission";
import db from "@/lib/db";
import { ActionState, PaginationQuery } from "@/types";
import { CreateAppGuideSchema, UpdateAppGuideSchema } from "@/types/app-guide-type";
import { revalidatePath } from "next/cache";
import { headers } from "next/headers";

export const getAppGuidesAction = async ({
  limit = 10,
  page = 1,
  q = "",
  sort_by = "createdAt",
  sort_dir = "desc",
}: PaginationQuery) => {
  const skip = (page - 1) * limit || 0;

  const filters = [];

  if (q) {
    filters.push({
      OR: [
        {
          title: {
            contains: q,
            mode: "insensitive" as const,
          },
        },
        {
          ytUrl: {
            contains: q,
            mode: "insensitive" as const,
          },
        },
      ],
    });
  }

  const [appGuides, total] = await Promise.all([
    db.appGuide.findMany({
      where: {
        AND: filters,
      },
      take: Number(limit),
      skip,
      orderBy: {
        [sort_by as string]: sort_dir,
      },
      include: {
        createdBy: true,
      },
    }),
    db.appGuide.count({
      where: {
        AND: filters,
      },
    }),
  ]);

  return {
    data: appGuides,
    pagination: {
      currentPage: page,
      limit,
      totalPages: Math.ceil(total / limit),
      totalItems: total,
    },
    message: ResponseStatus.OK,
  };
};

export async function exportAppGuidesAction() {
  try {
    const appGuides = await db.appGuide.findMany({
      include: {
        createdBy: true,
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    const rows = appGuides.map((guide) => [
      guide.id,
      `"${guide.title.replace(/"/g, '""')}"`,
      `"${guide.ytUrl.replace(/"/g, '""')}"`,
      `"${guide.createdBy?.name || "N/A"}"`,
      new Date(guide.createdAt).toLocaleString(),
      new Date(guide.updatedAt).toLocaleString(),
    ]);

    const csvData = [
      ["ID", "Title", "YouTube URL", "Created By", "Created At", "Updated At"].join(","),
      ...rows.map((row) => row.join(",")),
    ].join("\n");

    const currentDate = new Date().toISOString().split("T")[0];
    const filename = `app-guides-export-${currentDate}.csv`;

    return {
      success: true,
      data: {
        csvData,
        filename,
      },
      message: "Successfully exported app guides CSV.",
    };
  } catch (error) {
    console.error("App Guide export error:", error);
    return {
      success: false,
      message: "Failed to export app guides",
    };
  }
}

export const createAppGuideAction = async (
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
      appGuide: ["create"],
    });

    if (!hasPermission.success) {
      throw new Error("You don't have access to create app guides");
    }

    const payload: AppGuide = Object.fromEntries(formData) as unknown as AppGuide;
    const validation = CreateAppGuideSchema.safeParse(payload);

    if (!validation.success) {
      return {
        message: validation.error.issues[0].message,
        success: false,
      };
    }

    await db.appGuide.create({
      data: {
        title: payload.title,
        ytUrl: payload.ytUrl,
        createById: session.user.id,
      },
    });

    revalidatePath("/dashboard/app-guide");
    return {
      message: "Succesfully create app guide",
      success: true,
    };
  } catch (e) {
    return {
      message: (e as Error).message,
      success: false,
    };
  }
};

export const updateAppGuideAction = async (
  state: ActionState,
  body: { formData: FormData; appGuideId: string }
) => {
  try {
    const hasPermission = await checkUserPermission({
      appGuide: ["update"],
    });

    if (!hasPermission.success) {
      throw new Error("You don't have access to update app guides");
    }

    const payload: AppGuide = Object.fromEntries(body.formData) as unknown as AppGuide;
    const validation = UpdateAppGuideSchema.safeParse(payload);

    if (!validation.success) {
      return {
        message: validation.error.issues[0].message,
        success: false,
      };
    }

    const updatedGuide = await db.appGuide.update({
      where: {
        id: body.appGuideId,
      },
      data: {
        title: payload.title,
        ytUrl: payload.ytUrl,
      },
    });

    revalidatePath("/dashboard/app-guide");
    return {
      message: "Succesfully update app guide",
      success: true,
      data: updatedGuide,
    };
  } catch (e) {
    return {
      message: (e as Error).message,
      success: false,
      data: null,
    };
  }
};

export const deleteAppGuideAction = async (state: ActionState, appGuideId: string) => {
  try {
    const hasPermission = await checkUserPermission({
      appGuide: ["delete"],
    });

    if (!hasPermission.success) {
      throw new Error("You don't have access to delete app guides");
    }

    await db.appGuide.delete({
      where: {
        id: appGuideId,
      },
    });

    revalidatePath("/dashboard/app-guide");

    return {
      message: "Successfully deleted app guide",
      success: true,
    };
  } catch (e) {
    return {
      message: (e as Error).message,
      success: false,
    };
  }
};
