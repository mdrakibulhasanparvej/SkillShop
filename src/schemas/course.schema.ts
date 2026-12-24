import z from "zod";
import { COURSE_CATEGORIES } from "@/types";

/** Client-side validation of the course create/edit form. */
export const courseFormSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, "Title must be at least 3 characters")
    .max(150, "Title can't be more than 150 characters"),
  description: z
    .string()
    .trim()
    .min(10, "Description must be at least 10 characters")
    .max(5000, "Description can't be more than 5000 characters"),
  category: z.enum(COURSE_CATEGORIES, { error: "Choose a category" }),
  price: z.coerce
    .number()
    .positive("Price must be greater than 0")
    .max(100000, "Price is too high"),
  capacity: z.coerce
    .number()
    .int("Capacity must be a whole number")
    .min(1, "Capacity must be at least 1")
    .max(1000, "Capacity can't be more than 1000"),
  startDate: z.string().min(1, "Start date is required"),
});

export type CourseFormValues = z.output<typeof courseFormSchema>;
