import * as z from "zod";


export const ReportBugSchema = z
  .object({
    severity: z
      .enum(["low", "medium", "high"]),
    description: z
        .string()
        .min(10, "Description must be at least 10 characters long")
        .max(1000, "Description must be at most 1000 characters long"),
    title: z.string().min(5, "Title must be at least 5 characters long").max(100, "Title must be at most 100 characters long"),
  })

  export type ReportBugType = z.infer<typeof ReportBugSchema>;
  