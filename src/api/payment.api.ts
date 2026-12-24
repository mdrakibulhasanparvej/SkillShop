import apiClient from "@/lib/ofetch";
import type {
  ApiResponse,
  CancelPaymentPayload,
  Enrollment,
  EnrollmentStatus,
  VerifyPaymentPayload,
} from "@/types";

const prefix = "/payments";

/** POST /payments/verify — confirms the Stripe Checkout Session after redirect. */
export const verifyPayment = (payload: VerifyPaymentPayload) => {
  return apiClient<ApiResponse<Enrollment>>(`${prefix}/verify`, {
    method: "POST",
    body: payload,
  });
};

/** POST /payments/cancel — cancels a pending enrollment and releases the seat. */
export const cancelPayment = (payload: CancelPaymentPayload) => {
  return apiClient<ApiResponse<{ id: string; status: EnrollmentStatus }>>(
    `${prefix}/cancel`,
    { method: "POST", body: payload },
  );
};
