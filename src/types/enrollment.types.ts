export type EnrollmentStatus =
  | "PENDING"
  | "PAID"
  | "APPROVED"
  | "COMPLETED"
  | "CANCELLED";

export const ENROLLMENT_STATUSES: EnrollmentStatus[] = [
  "PENDING",
  "PAID",
  "APPROVED",
  "COMPLETED",
  "CANCELLED",
];

export interface EnrollmentCourseSummary {
  id: string;
  title: string;
  imageUrl: string | null;
  category: string;
  startDate: string;
  instructor?: { id: string; name: string };
  instructorId?: string;
}

export interface EnrollmentStudentSummary {
  id: string;
  name: string;
  email: string;
  avatarUrl: string | null;
}

export interface Enrollment {
  id: string;
  studentId: string;
  courseId: string;
  amount: string | number;
  status: EnrollmentStatus;
  transactionId: string | null;
  valId: string | null;
  paidAt: string | null;
  createdAt: string;
  updatedAt: string;
  course?: EnrollmentCourseSummary;
  student?: EnrollmentStudentSummary;
}

/** POST /enrollments */
export interface CreateEnrollmentPayload {
  courseId: string;
}

export interface CreateEnrollmentResult {
  enrollment: Enrollment;
  paymentUrl: string;
}

export type InstructorEnrollmentAction = "APPROVED" | "COMPLETED" | "CANCELLED";

/** PATCH /enrollments/:id/status */
export interface UpdateEnrollmentStatusPayload {
  status: InstructorEnrollmentAction;
}

/** POST /payments/verify */
export interface VerifyPaymentPayload {
  sessionId: string;
}

/** POST /payments/cancel */
export interface CancelPaymentPayload {
  enrollmentId: string;
}
