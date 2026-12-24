import type { EnrollmentStatus } from "./enrollment.types";

/** One bar of the per-role enrollment status chart. */
export interface StatusCount {
  status: EnrollmentStatus;
  count: number;
}

export interface StudentStats {
  totals: {
    enrollments: number;
    approved: number;
    completed: number;
    reviews: number;
  };
  byStatus: StatusCount[];
}

export interface InstructorStats {
  totals: {
    courses: number;
    students: number;
    revenue: number;
    pendingApprovals: number;
  };
  byStatus: StatusCount[];
}

export interface AdminStats {
  totals: {
    users: number;
    courses: number;
    enrollments: number;
    revenue: number;
  };
  byStatus: StatusCount[];
}
