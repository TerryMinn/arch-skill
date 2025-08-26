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
  email: z.string().email("Invalid email"),
});

export type AdminSignInType = z.infer<typeof AdminSignInSchema>;

export interface UserI {
  id: string;
  name: string;
  phone: string;
  image: string | null;
  emailVerified: boolean;
  email: string;
  createdAt: Date;
}
