import type { EnrollmentStatus } from "./enrollment.types";
import type { Role } from "./user.types";

/** Row returned by GET/PATCH /admin/users. */
export interface AdminUser {
  id: string;
  name: string;
  email: string;
  avatarUrl: string | null;
  role: Role;
  provider: "CREDENTIALS" | "GOOGLE";
  isBlocked: boolean;
  isVerified: boolean;
  lastLoginAt: string | null;
  createdAt: string;
  /** true when this row is the signed-in admin */
  isSelf: boolean;
  /** true when this row is the seeded admin (cannot be blocked or demoted) */
  isProtected: boolean;
}

/** Server-side filters of GET /admin/users. */
export interface AdminUsersQuery {
  search?: string;
  role?: Role;
  /** "true" = blocked only, "false" = active only */
  isBlocked?: "true" | "false";
  page?: number;
  limit?: number;
}

/** Body of PATCH /admin/users/:id — role and/or block flag. */
export interface AdminUpdateUserPayload {
  role?: Role;
  isBlocked?: boolean;
}

/** Row returned by GET /admin/payments (an enrollment with payment info). */
export interface AdminPaymentRow {
  id: string;
  amount: string | number;
  status: EnrollmentStatus;
  transactionId: string | null;
  valId: string | null;
  paidAt: string | null;
  createdAt: string;
  student: { id: string; name: string; email: string };
  course: { id: string; title: string };
}

export interface AdminPaymentsQuery {
  status?: EnrollmentStatus;
  page?: number;
  limit?: number;
}
