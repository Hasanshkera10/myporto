import { z } from "zod";

export const budgetOptions = [
  "Under $2,500",
  "$2,500 - $5,000",
  "$5,000 - $10,000",
  "$10,000+",
] as const;

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Enter your full name."),
  email: z.string().trim().email("Enter a valid email address."),
  company: z.string().trim().min(2, "Enter your company or brand name."),
  budget: z.enum(budgetOptions, {
    message: "Select a project budget.",
  }),
  message: z
    .string()
    .trim()
    .min(20, "Share at least 20 characters about the project.")
    .max(1200, "Keep the message under 1,200 characters."),
  website: z.string().max(0, "Spam check failed.").optional(),
});

export type ContactFormValues = z.infer<typeof contactSchema>;
