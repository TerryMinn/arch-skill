"use server";

import { ResponseStatus } from "@/constants/status";
import db from "@/lib/db";
import { PaginationQuery } from "@/types";
export const getTransactionsAction = async ({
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
          customerName: {
            contains: q,
            mode: "insensitive" as const,
          },
        },
        {
          phoneNumber: {
            contains: q,
            mode: "insensitive" as const,
          },
        },
        {
          transactionId: {
            contains: q,
            mode: "insensitive" as const,
          },
        },
      ],
    });
  }

  const [transactions, total] = await Promise.all([
    db.transactions.findMany({
      where: {
        AND: filters,
      },
      take: Number(limit),
      skip: skip,
      orderBy: {
        [sort_by as string]: sort_dir,
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
            phone: true,
          },
        },
        paymentSystem: {
          select: {
            id: true,
            name: true,
            accountNumber: true,
            accountName: true,
          },
        },
        propertyTransaction: {
          include: {
            property: {
              select: {
                id: true,
                title: true,
                description: true,
                code: true,
                slug: true,
              },
            },
          },
        },
      },
    }),
    db.transactions.count({
      where: {
        AND: filters,
      },
    }),
  ]);

  const result = {
    data: transactions,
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

export async function exportTransactionsCSVAction() {
  try {
    const transactions = await db.transactions.findMany({
      include: {
        paymentSystem: {
          select: {
            name: true,
          },
        },
        propertyTransaction: {
          include: {
            property: {
              select: {
                title: true,
              },
            },
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    const rows = transactions.map((transaction) => [
      `"${transaction.transactionId.replace(/"/g, '""')}"`,
      `"${transaction.customerName.replace(/"/g, '""')}"`,
      `"${transaction.phoneNumber.replace(/"/g, '""')}"`,
      Number(transaction.amount),
      `"${transaction.paymentSystem?.name?.replace(/"/g, '""') || "N/A"}"`,
      `"${transaction.propertyTransaction?.property?.title?.replace(/"/g, '""') || "N/A"}"`,
      new Date(transaction.createdAt).toLocaleDateString(),
    ]);

    const csvData = [
      [
        "Transaction ID",
        "Customer Name",
        "Phone Number",
        "Amount",
        "Payment System",
        "Property",
        "Created Date",
      ].join(","),
      ...rows.map((row) => row.join(",")),
    ].join("\n");

    return {
      success: true,
      data: {
        csvData,
        filename: `transactions-${new Date().toISOString().split("T")[0]}.csv`,
      },
      message: "Successfully exported transactions CSV.",
    };
  } catch (error) {
    console.error("Export error:", error);
    return { success: false, message: "Failed to export transactions" };
  }
}
