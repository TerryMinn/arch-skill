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

export const PropertyPrimaryType = z.enum(
  ["RESIDENTIAL", "COMMERCIAL", "LAND"],
  { error: "The primary type is required" }
);

export const AddNewPropertySchema = z.object({
  name: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .nonempty("Name is required"),

  description: z
    .string()
    .min(2, "Description must be at least 2 characters")
    .nonempty("Description is required"),

  icon: z.string().nonempty("Icon is required"),
  type: PropertyPrimaryType,

  confirm: z
    .boolean()
    .refine((value) => value, {
      message: "Please confirm all the information are correct",
    })
    .optional(),
});

export const UpdatePropertySchema = z.object({
  name: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .nonempty("Name is required"),

  description: z
    .string()
    .min(2, "Description must be at least 2 characters")
    .nonempty("Description is required"),

  icon: z.string().nonempty("Icon is required"),

  confirm: z
    .boolean()
    .refine((value) => value, {
      message: "Please confirm all the information are correct",
    })
    .optional(),
});

export type AddNewPropertyTType = z.infer<typeof AddNewPropertySchema>;
export type UpdatePropertyTType = z.infer<typeof UpdatePropertySchema>;
