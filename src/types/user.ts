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
      .instanceof(File, { message: "Please upload a valid file" })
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

  export const AccountUpdateSchema = z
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

    phone: z
      .string()
      .nonempty("Phone number is required")
      .regex(/^\d{11}$/, {
        message: "Invalid phone number",
      }),

  })
  
    export const AppearanceUpdateSchema = z
  .object({
    theme: z
      .enum(["light", "dark"]),
    language: z
      .enum(["english", "myanmar"]),

    

  })
  

export type AdminSignInType = z.infer<typeof AdminSignInSchema>;
export type AddNewUserType = z.infer<typeof AddNewUserSchema>;
export interface UserI {
  id: string;
  name: string;
  phone: string;
  image: string | null;
  emailVerified: boolean;
  email: string;
  createdAt: Date;
  updatedAt: Date;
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

export interface AccountUpdateType {
 first_name: string;
  last_name: string;
  phone: string;

}

export interface AppearanceUpdateType {
 theme: "light" | "dark";
  language: "english" | "myanmar";
}