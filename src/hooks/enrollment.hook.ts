import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  createEnrollment,
  getInstructorEnrollments,
  getMyEnrollments,
  updateEnrollmentStatus,
} from "@/api";
import type {
  CreateEnrollmentPayload,
  UpdateEnrollmentStatusPayload,
} from "@/types";

export const useGetMyEnrollments = (enabled = true) => {
  return useQuery({
    queryKey: ["enrollments", "mine"],
    queryFn: getMyEnrollments,
    enabled,
  });
};

export const useGetInstructorEnrollments = () => {
  return useQuery({
    queryKey: ["enrollments", "instructor"],
    queryFn: getInstructorEnrollments,
  });
};

export const useCreateEnrollment = () => {
  return useMutation({
    mutationFn: (payload: CreateEnrollmentPayload) => createEnrollment(payload),
  });
};

export const useUpdateEnrollmentStatus = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      payload,
    }: {
      id: string;
      payload: UpdateEnrollmentStatusPayload;
    }) => updateEnrollmentStatus(id, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["enrollments"] });
      queryClient.invalidateQueries({ queryKey: ["courses"] });
      queryClient.invalidateQueries({ queryKey: ["stats"] });
    },
  });
};
