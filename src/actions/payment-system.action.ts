"use server";

import { ResponseStatus } from "@/constants/status";
import { PaymentSystem } from "@/generated/prisma";
import { auth } from "@/lib/auth/auth";
import { checkUserPermission } from "@/lib/auth/permissions/check-permission";
import db from "@/lib/db";
import { ActionState, PaginationQuery } from "@/types";
import {
  AddNewPaymentSystemSchema,
  UpdatePaymentSystemSchema,
} from "@/types/payment-system";
import { revalidatePath } from "next/cache";
import { headers } from "next/headers";

export const getPaymentSystemAction = async ({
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

  const [paymentSystems, total] = await Promise.all([
    db.paymentSystem.findMany({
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
    db.paymentSystem.count({
      where: {
        AND: filters,
      },
    }),
  ]);

  const result = {
    data: paymentSystems,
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

export async function exportPaymentSystemsCSVAction() {
  try {
    const paymentSystems = await db.paymentSystem.findMany({
      include: {
        transactions: true,
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    const rows = paymentSystems.map((paymentSystem) => [
      paymentSystem.id,
      `"${paymentSystem.name.replace(/"/g, '""')}"`,
      `"${paymentSystem.accountNumber.replace(/"/g, '""')}"`,
      paymentSystem.qr ? "Yes" : "No",
      paymentSystem.transactions.length,
      new Date(paymentSystem.createdAt).toLocaleDateString(),
      new Date(paymentSystem.updatedAt).toLocaleDateString(),
    ]);

    const csvData = [
      [
        "ID",
        "Name",
        "Account Number",
        "Has QR Code",
        "Transaction Count",
        "Created At",
        "Updated At",
      ].join(","),
      ...rows.map((row) => row.join(",")),
    ].join("\n");

    return {
      success: true,
      data: {
        csvData,
        filename: `payment-systems-export-${new Date().toISOString().split("T")[0]}.csv`,
      },
      message: "Successfully exported payment systems CSV.",
    };
  } catch (error) {
    console.error("Export error:", error);
    return { success: false, message: "Failed to export payment systems" };
  }
}

export const createPaymentSystemAction = async (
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
      paymentSystem: ["create"],
    });

    if (!hasPermission.success) {
      throw new Error("You don't have access to create the payment system");
    }

    const payload: PaymentSystem = Object.fromEntries(
      formData
    ) as unknown as PaymentSystem;

    const validation = AddNewPaymentSystemSchema.safeParse(payload);

    if (!validation.success) {
      return {
        message: validation.error.issues[0].message,
        success: false,
      };
    }

    await db.paymentSystem.create({
      data: {
        accountNumber: payload.accountNumber,
        accountName: payload.accountName,
        name: payload.name,
        qr: payload.qr,
        updatedAt: new Date(),
        createdById: session?.user.id as string,
      },
    });

    revalidatePath("/dashboard/payment-systems");
    return {
      message: "Succesfully create the payment system",
      success: true,
    };
  } catch (e) {
    return {
      message: (e as Error).message,
      success: false,
    };
  }
};

export const updatePaymentSystemAction = async (
  state: ActionState,
  body: { formData: FormData; paymentSystemId: string }
) => {
  try {
    const hasPermission = await checkUserPermission({
      paymentSystem: ["update"],
    });

    if (!hasPermission.success) {
      throw new Error("You don't have access to update the payment system");
    }

    const payload: PaymentSystem = Object.fromEntries(
      body.formData
    ) as unknown as PaymentSystem;

    const validation = UpdatePaymentSystemSchema.safeParse(payload);

    if (!validation.success) {
      return {
        message: validation.error.issues[0].message,
        success: false,
      };
    }

    const bodyPayload: {
      name: string;
      accountNumber: string;
      accountName: string;
      qr?: string | undefined;
    } = {
      name: payload.name,
      accountNumber: payload.accountNumber,
      accountName: payload.accountName,
    };

    if (payload.qr) {
      bodyPayload.qr = payload.qr as string;
    }

    const updatedPs = await db.paymentSystem.update({
      where: {
        id: body.paymentSystemId,
      },
      data: bodyPayload,
    });

    revalidatePath("/dashboard/payment-systems");
    return {
      message: "Succesfully update the payment system",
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

export const deletePaymentSystemAction = async (
  state: ActionState,
  paymentSystemId: string
) => {
  try {
    const hasPermission = await checkUserPermission({
      paymentSystem: ["delete"],
    });

    if (!hasPermission.success) {
      throw new Error("You don't have access to delete the payment system");
    }
    const response = await db.paymentSystem.delete({
      where: {
        id: paymentSystemId,
      },
    });

    revalidatePath("/dashboard/payment-system");

    return {
      message: "Successfully deleted the payment system",
      success: true,
    };
  } catch (e) {
    return {
      message: (e as Error).message,
      success: false,
    };
  }
};
