import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getAdminPayments, getAdminUsers, updateAdminUser } from "@/api";
import type {
  AdminPaymentsQuery,
  AdminUpdateUserPayload,
  AdminUsersQuery,
} from "@/types";

export const useGetAdminUsers = (query: AdminUsersQuery = {}) => {
  return useQuery({
    queryKey: ["admin", "users", query],
    queryFn: () => getAdminUsers(query),
  });
};

export const useUpdateAdminUser = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      userId,
      payload,
    }: {
      userId: string;
      payload: AdminUpdateUserPayload;
    }) => updateAdminUser(userId, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", "users"] });
    },
  });
};

export const useGetAdminPayments = (query: AdminPaymentsQuery = {}) => {
  return useQuery({
    queryKey: ["admin", "payments", query],
    queryFn: () => getAdminPayments(query),
  });
};
