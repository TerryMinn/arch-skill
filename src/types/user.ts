import * as z from "zod";

export const AdminSignInSchema = z.object({
  password: z
    .string()
    .min(8)
    .max(32)
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]+$/,
      "Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character."
    ),
  email: z.email().nonempty(),
});

export const AddNewUserSchema = z
  .object({
    first_name: z
      .string()
      .min(2, "Name must be at least 2 characters")
      .nonempty("Name is required"),
    last_name: z
      .string()
      .min(2, "Name must be at least 2 characters")
      .max(8, "Name must be less than 8 characters")
      .nonempty("Name is required"),
    email: z.email("Invalid email address").nonempty("Email is required"),
    phone: z
      .string()
      .nonempty("Phone number is required")
      .regex(/^\d{11}$/, {
        message: "Invalid phone number",
      }),
    password: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .max(32, "Password must be less than 32 characters")
      .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]+$/,
        "Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character."
      ),
    confirmPassword: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .max(32, "Password must be less than 32 characters")
      .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]+$/,
        "Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character."
      ),
    image: z
      .union([
        z.string().optional(),
        z.undefined(),
        z.file({ error: "Please upload a valid image." }).optional(),
      ])
      .optional(),
    confirm: z
      .boolean()
      .refine((value) => value, {
        message: "Please confirm all the information are correct",
      })
      .optional(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  });

export const AccountUpdateSchema = z.object({
  first_name: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .nonempty("Name is required"),
  last_name: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .nonempty("Name is required"),

  phone: z
    .string()
    .nonempty("Phone number is required")
    .regex(/^\d{11}$/, {
      message: "Invalid phone number",
    }),
  image: z
    .union([
      z.string().optional(),
      z.undefined(),
      z.file({ error: "Please upload a valid image." }).optional(),
    ])
    .optional(),
});

export const UpdateUserSchema = AccountUpdateSchema.extend({
  confirm: z
    .boolean()
    .refine((value) => value, {
      message: "Please confirm all the information are correct",
    })
    .optional(),
});

export const BanUserSchema = z.object({
  banReason: z
    .string()
    .min(4, "Ban reason must be at least 4 characters long.")
    .nonempty("Reason is required"),
  confirm: z
    .boolean()
    .refine((value) => value, {
      message: "Please confirm all the information are correct",
    })
    .optional(),
});

export type AdminSignInType = z.infer<typeof AdminSignInSchema>;
export type AddNewUserType = z.infer<typeof AddNewUserSchema>;
export type AccountUpdateType = z.infer<typeof AccountUpdateSchema>;
export type UpdateUserType = z.infer<typeof UpdateUserSchema>;
export type BanUserType = z.infer<typeof BanUserSchema>;
export interface UserI {
  id: string;
  name: string;
  phone: string;
  image: string | null;
  emailVerified: boolean;
  email: string;
  createdAt: Date;
  updatedAt: Date;
  banned: boolean | null;
  banReason: string | null;
  isAgent: boolean;
}

export interface ResponseUser {
  data: UserI[];
  pagination: {
    currentPage: number;
    limit: number;
    totalPages: number;
    totalItems: number;
  };
}
