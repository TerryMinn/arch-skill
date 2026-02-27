import { AppGuide, User } from "@/generated/prisma";
import * as z from "zod";

export interface AppGuideWithUser extends AppGuide {
  createdBy: User;
}

export interface ResponseAppGuide {
  data: AppGuideWithUser[];
  pagination: {
    currentPage: number;
    limit: number;
    totalPages: number;
    totalItems: number;
  };
}

export const CreateAppGuideSchema = z.object({
  title: z
    .string()
    .min(2, "Title must be at least 2 characters")
    .nonempty("Title is required"),
  ytUrl: z.string().url("Please provide a valid URL").nonempty("URL is required"),
  confirm: z
    .boolean()
    .refine((value) => value, {
      message: "Please confirm all the information are correct",
    })
    .optional(),
});

export const UpdateAppGuideSchema = z.object({
  title: z
    .string()
    .min(2, "Title must be at least 2 characters")
    .nonempty("Title is required"),
  ytUrl: z.string().url("Please provide a valid URL").nonempty("URL is required"),
  confirm: z
    .boolean()
    .refine((value) => value, {
      message: "Please confirm all the information are correct",
    })
    .optional(),
});

export type CreateAppGuideType = z.infer<typeof CreateAppGuideSchema>;
export type UpdateAppGuideType = z.infer<typeof UpdateAppGuideSchema>;
