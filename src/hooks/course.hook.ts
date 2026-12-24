import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  createCourse,
  deleteCourse,
  getCourse,
  getCourses,
  getMyCourses,
  updateCourse,
} from "@/api";
import type { CourseFormPayload, CourseListQuery } from "@/types";

export const useGetCourses = (query: CourseListQuery = {}) => {
  return useQuery({
    queryKey: ["courses", query],
    queryFn: () => getCourses(query),
  });
};

export const useGetCourse = (id: string) => {
  return useQuery({
    queryKey: ["courses", "detail", id],
    queryFn: () => getCourse(id),
    enabled: Boolean(id),
    retry: false,
  });
};

export const useGetMyCourses = () => {
  return useQuery({
    queryKey: ["courses", "mine"],
    queryFn: getMyCourses,
  });
};

const useInvalidateCourses = () => {
  const queryClient = useQueryClient();
  return () => {
    queryClient.invalidateQueries({ queryKey: ["courses"] });
    queryClient.invalidateQueries({ queryKey: ["stats"] });
  };
};

export const useCreateCourse = () => {
  const invalidate = useInvalidateCourses();
  return useMutation({
    mutationFn: (payload: CourseFormPayload) => createCourse(payload),
    onSuccess: invalidate,
  });
};

export const useUpdateCourse = () => {
  const invalidate = useInvalidateCourses();
  return useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: CourseFormPayload }) =>
      updateCourse(id, payload),
    onSuccess: invalidate,
  });
};

export const useDeleteCourse = () => {
  const invalidate = useInvalidateCourses();
  return useMutation({
    mutationFn: (id: string) => deleteCourse(id),
    onSuccess: invalidate,
  });
};
