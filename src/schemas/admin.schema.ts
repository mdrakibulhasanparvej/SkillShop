import z from "zod";

/** Body of PATCH /admin/users/:id — mirrors the backend schema. */
export const adminUpdateUserSchema = z
  .object({
    role: z.enum(["ADMIN", "STUDENT", "INSTRUCTOR"]).optional(),
    isBlocked: z.boolean().optional(),
  })
  .refine(
    (payload) => payload.role !== undefined || payload.isBlocked !== undefined,
    { message: "Provide role or isBlocked to update" },
  );

export type AdminUpdateUserValues = z.output<typeof adminUpdateUserSchema>;
