import apiClient from "@/lib/ofetch";
import type { ApiResponse, Review, ReviewPayload } from "@/types";

/** GET /courses/:courseId/reviews — public list of a course's reviews. */
export const getCourseReviews = (courseId: string) => {
  return apiClient<ApiResponse<Review[]>>(`/courses/${courseId}/reviews`);
};

/** GET /reviews/mine — the student's own reviews. */
export const getMyReviews = () => {
  return apiClient<ApiResponse<Review[]>>("/reviews/mine");
};

/** POST /courses/:courseId/reviews — approved / completed students only, once. */
export const createReview = (courseId: string, payload: ReviewPayload) => {
  return apiClient<ApiResponse<Review>>(`/courses/${courseId}/reviews`, {
    method: "POST",
    body: payload,
  });
};

/** PATCH /reviews/:id — owner only. */
export const updateReview = (id: string, payload: Partial<ReviewPayload>) => {
  return apiClient<ApiResponse<Review>>(`/reviews/${id}`, {
    method: "PATCH",
    body: payload,
  });
};

/** DELETE /reviews/:id — owner only. */
export const deleteReview = (id: string) => {
  return apiClient<ApiResponse<{ id: string }>>(`/reviews/${id}`, {
    method: "DELETE",
  });
};
