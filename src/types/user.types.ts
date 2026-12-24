import type z from "zod";
import type { userProfileUpdateSchema } from "@/schemas";

/** SkillShop roles. Registration allows STUDENT or INSTRUCTOR only. */
export type Role = "ADMIN" | "STUDENT" | "INSTRUCTOR";

export type Providers = "CREDENTIALS" | "GOOGLE";

/** Full user row returned by the backend (`GET /users/me`). */
export interface User {
  id: string;
  name: string;
  email: string;
  googleId: string | null;
  avatarUrl: string | null;
  avatarPublicId: string | null;
  role: Role;
  provider: Providers;
  isBlocked: boolean;
  isVerified: boolean;
  lastLoginAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export type UserProfile = User;

export type UserProfileUpdatePayload = z.infer<typeof userProfileUpdateSchema>;

export interface ChangePasswordPayload {
  current_password: string;
  new_password: string;
}
