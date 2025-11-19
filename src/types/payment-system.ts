import { PaymentSystem } from "@/generated/prisma";
import * as z from "zod";

export interface ResponsePaymentSystem {
  data: PaymentSystem[];
  pagination: {
    currentPage: number;
    limit: number;
    totalPages: number;
    totalItems: number;
  };
}

export const AddNewPaymentSystemSchema = z.object({
  name: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .nonempty("Name is required"),
  accountName: z
    .string()
    .min(2, "Account name be at least 2 characters")
    .nonempty("Account name is required"),

  accountNumber: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .nonempty("Name is required"),

  qr: z
    .union([
      z.string().nonempty(),
      z
        .file({ error: "Please upload a valid image." })
        .nonoptional()
        .refine((file) => file.size > 0 && file.type.startsWith("image/"), {
          message: "QR code image is required",
        }),
    ])
    .refine(
      (value) => {
        if (typeof value === "string" && value.length > 0) return true;
        if (value instanceof File) return true;
        return false;
      },
      {
        message: "QR code is required",
      }
    ),
  confirm: z
    .boolean()
    .refine((value) => value, {
      message: "Please confirm all the information are correct",
    })
    .optional(),
});

export const UpdatePaymentSystemSchema = z.object({
  name: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .nonempty("Name is required"),
  accountNumber: z
    .string()
    .min(2, "Account Number must be at least 2 characters")
    .nonempty("Account Number is required"),

  accountName: z
    .string()
    .min(2, "Account name be at least 2 characters")
    .nonempty("Account name is required"),

  qr: z.union([
    z.string().optional(),
    z.undefined(),
    z.file({ error: "Please upload a valid image." }).optional(),
  ]),
  confirm: z
    .boolean()
    .refine((value) => value, {
      message: "Please confirm all the information are correct",
    })
    .optional(),
});

export type AddNewPaymentSystemType = z.infer<typeof AddNewPaymentSystemSchema>;
export type UpdatePaymentSystemType = z.infer<typeof UpdatePaymentSystemSchema>;
