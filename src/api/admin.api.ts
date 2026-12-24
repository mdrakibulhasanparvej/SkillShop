import apiClient from "@/lib/ofetch";
import type {
  AdminPaymentRow,
  AdminPaymentsQuery,
  AdminUpdateUserPayload,
  AdminUser,
  AdminUsersQuery,
  ApiResponse,
} from "@/types";

const prefix = "/admin";

/** GET /admin/users — ADMIN only; search, role/blocked filter and pagination run on the server. */
export const getAdminUsers = (query: AdminUsersQuery = {}) => {
  const params = Object.fromEntries(
    Object.entries(query).filter(
      ([, value]) => value !== undefined && value !== "",
    ),
  );

  return apiClient<ApiResponse<AdminUser[]>>(`${prefix}/users`, {
    query: params,
  });
};

/** PATCH /admin/users/:id — change role and/or block/unblock. */
export const updateAdminUser = (
  userId: string,
  payload: AdminUpdateUserPayload,
) => {
  return apiClient<ApiResponse<AdminUser>>(`${prefix}/users/${userId}`, {
    method: "PATCH",
    body: payload,
  });
};

/** GET /admin/payments — every payment attempt on the platform. */
export const getAdminPayments = (query: AdminPaymentsQuery = {}) => {
  const params = Object.fromEntries(
    Object.entries(query).filter(
      ([, value]) => value !== undefined && value !== "",
    ),
  );

  return apiClient<ApiResponse<AdminPaymentRow[]>>(`${prefix}/payments`, {
    query: params,
  });
};
