import apiClient from "@/lib/ofetch";
import type {
  ApiResponse,
  CreateEnrollmentPayload,
  CreateEnrollmentResult,
  Enrollment,
  UpdateEnrollmentStatusPayload,
} from "@/types";

const prefix = "/enrollments";

/** POST /enrollments — student reserves a seat and gets a Stripe Checkout URL. */
export const createEnrollment = (payload: CreateEnrollmentPayload) => {
  return apiClient<ApiResponse<CreateEnrollmentResult>>(prefix, {
    method: "POST",
    body: payload,
  });
};

/** GET /enrollments/mine — the student's enrollment / payment history. */
export const getMyEnrollments = () => {
  return apiClient<ApiResponse<Enrollment[]>>(`${prefix}/mine`);
};

/** GET /enrollments/instructor — enrollments for the instructor's courses. */
export const getInstructorEnrollments = () => {
  return apiClient<ApiResponse<Enrollment[]>>(`${prefix}/instructor`);
};

/** PATCH /enrollments/:id/status — instructor approves / completes / cancels. */
export const updateEnrollmentStatus = (
  id: string,
  payload: UpdateEnrollmentStatusPayload,
) => {
  return apiClient<ApiResponse<Enrollment>>(`${prefix}/${id}/status`, {
    method: "PATCH",
    body: payload,
  });
};
