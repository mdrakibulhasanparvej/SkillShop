import type z from "zod";
import type { userProfileUpdateSchema } from "@/schemas";

/** SkillShop roles. Registration allows STUDENT or INSTRUCTOR only. */
export type Role = "ADMIN" | "STUDENT" | "INSTRUCTOR";

/**
 * Legacy TaskOrbit role union — still referenced by task-era components that
 * are removed in later phases. New code must use `Role`.
 */
export type TaskOrbitRole = "ADMIN" | "PROJECT_MANAGER" | "TEAM_MEMBER";

export type Providers = "CREDENTIALS" | "GOOGLE";

/** Legacy helper kept for `utils/formUtils.ts` until it is cleaned up. */
export type Gender = "MALE" | "FEMALE" | "KINDER" | "OTHER";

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
