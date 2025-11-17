import {
  Agent,
  AgentPropertyTypes,
  AgentRegions,
  User,
} from "@/generated/prisma";
import * as z from "zod";

export const CreateAgentSchema = z.object({
  name: z
    .string()
    .min(4, "Name must be at least 2 characters")
    .nonempty("Name is required"),
  agentPhoneNumber: z
    .string()
    .min(3)
    .max(15)
    .nonempty("Phone number is required"),
  license: z
    .string()
    .nonempty("License is required")
    .regex(/^\d{11}$/, {
      message: "Invalid phone number",
    }),
  idNumber: z
    .string()
    .min(1, "ID number is required")
    .max(50, "ID number is too long"),
  companyName: z.string().optional(),
  companyLogo: z
    .union([
      z.string().optional(),
      z.undefined(),
      z.file({ error: "Please upload a valid image." }).optional(),
    ])
    .optional(),
  experienceYears: z.union([
    z
      .string()
      .refine((val) => !isNaN(Number(val)), {
        message: "Must be a valid number",
      })
      .refine((val) => Number(val) >= 0, {
        message: "Must not be lower than 0",
      })
      .refine((val) => Number(val) <= 100, {
        message: "Must not be bigger than 100",
      }),
    z
      .number()
      .min(0, "Experience years cannot be negative")
      .max(100, "Experience years seems unrealistic"),
  ]),
  agentProfileUrl: z
    .union([
      z.string().optional(),
      z.undefined(),
      z.file({ error: "Please upload a valid image." }).optional(),
    ])
    .optional(),
  facebookUrl: z
    .string()
    .url("Invalid Facebook URL")
    .nonempty("Facebook url is required"),
  bio: z.string().nonempty("Bio is required").max(1000, "Bio is too long"),
  confirm: z
    .boolean()
    .refine((value) => value, {
      message: "Please confirm all the information are correct",
    })
    .optional(),
  specializedRegionId: z.string().optional(),
  specializedPropertyTypeId: z.string().optional(),
});

export type CreateAgentType = z.infer<typeof CreateAgentSchema>;

export type AgentWithUser = Agent & { user: User };
export type AgentWithSpecialization = Agent & {
  AgentRegions: AgentRegions[];
  AgentPropertyTypes: AgentPropertyTypes[];
};

export interface ResponseAgent {
  data: AgentWithUser[];
  pagination: {
    currentPage: number;
    limit: number;
    totalPages: number;
    totalItems: number;
  };
}
