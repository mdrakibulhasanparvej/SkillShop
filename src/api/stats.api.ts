import apiClient from "@/lib/ofetch";
import type {
  AdminStats,
  ApiResponse,
  InstructorStats,
  StudentStats,
} from "@/types";

export const getStudentStats = () => {
  return apiClient<ApiResponse<StudentStats>>("/stats/student");
};

export const getInstructorStats = () => {
  return apiClient<ApiResponse<InstructorStats>>("/stats/instructor");
};

export const getAdminStats = () => {
  return apiClient<ApiResponse<AdminStats>>("/stats/admin");
};
