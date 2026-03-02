"use server";

import { ResponseStatus } from "@/constants/status";
import { Ad, AdPosition } from "@/generated/prisma";
import { auth } from "@/lib/auth/auth";
import { checkUserPermission } from "@/lib/auth/permissions/check-permission";
import db from "@/lib/db";
import { ActionState, PaginationQuery } from "@/types";
import { CreateAdSchema, UpdateAdSchema } from "@/types/ad-type";
import { revalidatePath } from "next/cache";
import { headers } from "next/headers";

export const getAdsAction = async ({
  limit = 10,
  page = 1,
  q = "",
  sort_by = "createdAt",
  sort_dir = "desc",
}: PaginationQuery) => {
  const skip = (page - 1) * limit || 0;

  const filters = [];

  filters.push({
    linkUrl: {
      contains: q,
      mode: "insensitive" as const,
    },
  });

  const [ads, total] = await Promise.all([
    db.ad.findMany({
      where: {
        AND: filters,
      },
      take: Number(limit),
      skip: skip,
      orderBy: {
        [sort_by as string]: sort_dir,
      },
      include: {
        createdBy: true,
      },
    }),
    db.ad.count({
      where: {
        AND: filters,
      },
    }),
  ]);

  const result = {
    data: ads,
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

export async function exportAdAction() {
  try {
    // Fetch ads with related createdBy user
    const ads = await db.ad.findMany({
      include: {
        createdBy: true,
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    const rows = ads.map((ad) => [
      ad.id,
      `"${ad.linkUrl.replace(/"/g, '""')}"`, // Wrap in quotes and escape existing quotes
      `"${ad.imageUrl.replace(/"/g, '""')}"`,
      ad.position,
      new Date(ad.timeframe).toLocaleString(),
      ad.clickCount,
      `"${ad.createdBy?.name || "N/A"}"`, // Creator name
      new Date(ad.createdAt).toLocaleString(),
      new Date(ad.updatedAt).toLocaleString(),
    ]);

    const csvData = [
      [
        "ID",
        "Link URL",
        "Image URL",
        "Position",
        "Timeframe",
        "Click Count",
        "Created By",
        "Created At",
        "Updated At",
      ].join(","),
      ...rows.map((row) => row.join(",")),
    ].join("\n");

    // Generate filename with current date
    const currentDate = new Date().toISOString().split("T")[0];
    const filename = `ad-export-${currentDate}.csv`;

    return {
      success: true,
      data: {
        csvData,
        filename,
      },
      message: "Successfully exported ads CSV.",
    };
  } catch (error) {
    console.error("Ad export error:", error);
    return {
      success: false,
      message: "Failed to export ads",
    };
  }
}

export const createAdAction = async (
  state: ActionState,
  formData: FormData,
) => {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session?.user) {
      throw new Error("Unauthorized");
    }

    const hasPermission = await checkUserPermission({
      ad: ["create"],
    });

    if (!hasPermission.success) {
      throw new Error("You don't have access to create the ad");
    }

    const payload: Ad = Object.fromEntries(formData) as unknown as Ad;

    const validation = CreateAdSchema.safeParse(payload);

    if (!validation.success) {
      return {
        message: validation.error.issues[0].message,
        success: false,
      };
    }

    const activeAdsCount = await db.ad.count({
      where: {
        position: payload.position,
        timeframe: {
          gte: new Date(),
        },
      },
    });

    if (activeAdsCount >= 2) {
      throw new Error(
        `Cannot create more than 2 active ads for position: ${payload.position}`,
      );
    }

    await db.ad.create({
      data: {
        imageUrl: payload.imageUrl,
        position: payload.position,
        timeframe: payload.timeframe,
        linkUrl: payload.linkUrl,
        createById: session?.user.id as string,
      },
    });

    revalidatePath("/dashboard/ad");
    return {
      message: "Succesfully create the ad",
      success: true,
    };
  } catch (e) {
    return {
      message: (e as Error).message,
      success: false,
    };
  }
};

export const updateAdAction = async (
  state: ActionState,
  body: { formData: FormData; adId: string },
) => {
  try {
    const hasPermission = await checkUserPermission({
      ad: ["update"],
    });

    if (!hasPermission.success) {
      throw new Error("You don't have access to update the ad");
    }

    const payload: Ad = Object.fromEntries(body.formData) as unknown as Ad;

    const validation = UpdateAdSchema.safeParse(payload);

    if (!validation.success) {
      return {
        message: validation.error.issues[0].message,
        success: false,
      };
    }

    const bodyPayload: {
      linkUrl: string;
      imageUrl?: string;
      position: AdPosition;
      timeframe: Date;
    } = {
      linkUrl: payload.linkUrl,
      position: payload.position,
      timeframe: payload.timeframe,
    };

    if (payload.imageUrl) {
      bodyPayload.imageUrl = payload.imageUrl as string;
    }

    const updatedPs = await db.ad.update({
      where: {
        id: body.adId,
      },
      data: bodyPayload,
    });

    revalidatePath("/dashboard/ad");
    return {
      message: "Succesfully update the ad",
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

export const deleteAdAction = async (state: ActionState, adId: string) => {
  try {
    const hasPermission = await checkUserPermission({
      ad: ["delete"],
    });

    if (!hasPermission.success) {
      throw new Error("You don't have access to delete the ad");
    }
    const response = await db.ad.delete({
      where: {
        id: adId,
      },
    });

    revalidatePath("/dashboard/ad");

    return {
      message: "Successfully deleted the ad",
      success: true,
    };
  } catch (e) {
    return {
      message: (e as Error).message,
      success: false,
    };
  }
};
