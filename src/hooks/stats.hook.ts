import { useQuery } from "@tanstack/react-query";
import { getAdminStats, getInstructorStats, getStudentStats } from "@/api";

export const useGetStudentStats = () => {
  return useQuery({
    queryKey: ["stats", "student"],
    queryFn: getStudentStats,
  });
};

export const useGetInstructorStats = () => {
  return useQuery({
    queryKey: ["stats", "instructor"],
    queryFn: getInstructorStats,
  });
};

export const useGetAdminStats = () => {
  return useQuery({
    queryKey: ["stats", "admin"],
    queryFn: getAdminStats,
  });
};
