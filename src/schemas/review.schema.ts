import z from "zod";

export const reviewFormSchema = z.object({
  rating: z.coerce
    .number()
    .int("Rating must be a whole number")
    .min(1, "Choose a rating from 1 to 5")
    .max(5, "Choose a rating from 1 to 5"),
  comment: z
    .string()
    .trim()
    .min(2, "Comment must be at least 2 characters")
    .max(1000, "Comment can't be more than 1000 characters"),
});

export type ReviewFormValues = z.output<typeof reviewFormSchema>;
