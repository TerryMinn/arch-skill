import { PropertyType, User } from "@/generated/prisma";
import * as z from "zod";

export interface PropertyTypeWithDelete extends PropertyType {
  isDeleteAble?: boolean;
  createdBy: User;
}

export interface ResponsePropertyType {
  data: PropertyTypeWithDelete[];
  pagination: {
    currentPage: number;
    limit: number;
    totalPages: number;
    totalItems: number;
  };
}

export const AddNewPropertySchema = z.object({
  name: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .nonempty("Name is required"),

  confirm: z
    .boolean()
    .refine((value) => value, {
      message: "Please confirm all the information are correct",
    })
    .optional(),
});

export type AddNewPropertyTType = z.infer<typeof AddNewPropertySchema>;
