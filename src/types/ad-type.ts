import { Ad } from "@/generated/prisma";
import * as z from "zod";

// Assuming AdPosition is an enum, define it first
// If you have an enum in Prisma, you might need to import it or recreate it
export enum AdPosition {
  HEADER = "HEADER",
  FOOTER = "FOOTER",
  MAIN = "MAIN",
  POPUP = "POPUP",
}

// Response interface for Ad
export interface ResponseAd {
  data: Ad[];
  pagination: {
    currentPage: number;
    limit: number;
    totalPages: number;
    totalItems: number;
  };
}

// Schema for creating a new ad
export const CreateAdSchema = z.object({
  imageUrl: z
    .union([
      z.string().url("Please provide a valid media URL"),
      z
        .instanceof(File, { message: "Please upload a valid media file" })
        .refine((file) => file.size > 0, {
          message: "Media file cannot be empty",
        })
        .refine(
          (file) =>
            file.type.startsWith("image/") || file.type.startsWith("video/"),
          {
            message: "File must be an image or video",
          },
        ),
    ])
    .refine(
      (value) => {
        if (typeof value === "string" && value.length > 0) return true;
        if (value instanceof File) return true;
        return false;
      },
      {
        message: "Media is required",
      },
    ),

  linkUrl: z
    .string()
    .url("Please provide a valid URL")
    .nonempty("Link URL is required"),

  position: z.nativeEnum(AdPosition),

  timeframe: z
    .union([
      z.string().datetime({ message: "Please provide a valid date and time" }),
      z.date(),
    ])
    .refine(
      (value) => {
        const date = typeof value === "string" ? new Date(value) : value;
        return date > new Date();
      },
      {
        message: "Timeframe must be in the future",
      },
    )
    .transform((value) =>
      typeof value === "string" ? value : value.toISOString(),
    ),
  confirm: z
    .boolean()
    .refine((value) => value, {
      message: "Please confirm all the information are correct",
    })
    .optional(),
});

// Schema for updating an existing ad
export const UpdateAdSchema = z.object({
  imageUrl: z.union([
    z.string().optional(),
    z.undefined(),
    z
      .instanceof(File, { message: "Please upload a valid media file" })
      .refine((file) => file.size > 0, {
        message: "Media file cannot be empty",
      })
      .refine(
        (file) =>
          file.type.startsWith("image/") || file.type.startsWith("video/"),
        {
          message: "File must be an image or video",
        },
      )
      .optional(),
  ]),

  linkUrl: z.string().url("Please provide a valid URL").optional(),

  position: z.nativeEnum(AdPosition).optional(),

  timeframe: z
    .union([
      z.string().datetime({ message: "Please provide a valid date and time" }),
      z.date(),
    ])
    .refine(
      (value) => {
        if (!value) return true;
        const date = typeof value === "string" ? new Date(value) : value;
        return date > new Date();
      },
      {
        message: "Timeframe must be in the future",
      },
    )
    .transform((value) => {
      if (!value) return undefined;
      return typeof value === "string" ? value : value.toISOString();
    })
    .optional(),

  clickCount: z
    .number()
    .int("Click count must be an integer")
    .min(0, "Click count cannot be negative")
    .optional(),
  confirm: z
    .boolean()
    .refine((value) => value, {
      message: "Please confirm all the information are correct",
    })
    .optional(),
});

// Type exports
export type CreateAdType = z.infer<typeof CreateAdSchema>;
export type UpdateAdType = z.infer<typeof UpdateAdSchema>;
