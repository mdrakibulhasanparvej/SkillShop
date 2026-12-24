import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  createReview,
  deleteReview,
  getCourseReviews,
  getMyReviews,
  updateReview,
} from "@/api";
import type { ReviewPayload } from "@/types";

export const useGetCourseReviews = (courseId: string) => {
  return useQuery({
    queryKey: ["reviews", "course", courseId],
    queryFn: () => getCourseReviews(courseId),
    enabled: Boolean(courseId),
  });
};

export const useGetMyReviews = (enabled = true) => {
  return useQuery({
    queryKey: ["reviews", "mine"],
    queryFn: getMyReviews,
    enabled,
  });
};

const useInvalidateReviews = () => {
  const queryClient = useQueryClient();
  return () => {
    queryClient.invalidateQueries({ queryKey: ["reviews"] });
    queryClient.invalidateQueries({ queryKey: ["stats"] });
  };
};

export const useCreateReview = (courseId: string) => {
  const invalidate = useInvalidateReviews();
  return useMutation({
    mutationFn: (payload: ReviewPayload) => createReview(courseId, payload),
    onSuccess: invalidate,
  });
};

export const useUpdateReview = () => {
  const invalidate = useInvalidateReviews();
  return useMutation({
    mutationFn: ({
      id,
      payload,
    }: {
      id: string;
      payload: Partial<ReviewPayload>;
    }) => updateReview(id, payload),
    onSuccess: invalidate,
  });
};

export const useDeleteReview = () => {
  const invalidate = useInvalidateReviews();
  return useMutation({
    mutationFn: (id: string) => deleteReview(id),
    onSuccess: invalidate,
  });
};
