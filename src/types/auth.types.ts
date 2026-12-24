import type z from "zod";
import type { loginSchema } from "@/schemas";
import type { ApiResponse } from "./api.types";
import type { Role } from "./user.types";

export type LoginPayload = z.infer<typeof loginSchema>;

/** The signed-in user shape returned by login / google / verify-email. */
export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatarUrl: string | null;
}

/** Roles a visitor may pick on `/register` (ADMIN comes from the seed only). */
export type RegisterRole = Extract<Role, "STUDENT" | "INSTRUCTOR">;

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
  role: RegisterRole;
}

export type LoginData = {
  user: AuthUser;
  /** only returned outside production — the httpOnly cookies are the session */
  access_token?: string;
  refresh_token?: string;
};

export type LoginResponse = ApiResponse<LoginData>;

export interface VerifyEmailPayload {
  email: string;
  otp: string;
}

export type VerifyEmailResponse = ApiResponse<{ user: AuthUser }>;

export interface ResendOtpPayload {
  email: string;
}

export interface ForgotPasswordPayload {
  email: string;
}

export interface ResetPasswordPayload {
  email: string;
  otp: string;
  new_password: string;
}
