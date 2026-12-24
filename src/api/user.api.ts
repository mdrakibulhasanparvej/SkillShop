import apiClient from "@/lib/ofetch";
import type {
  ApiResponse,
  ChangePasswordPayload,
  User,
  UserProfileUpdatePayload,
} from "@/types";

const prefix = "/users";

/** GET /users/me — the signed-in user's full profile (camelCase fields). */
export const getProfile = () => {
  return apiClient<ApiResponse<User>>(`${prefix}/me`);
};

/** PATCH /users/me/avatar — multipart upload, returns the new avatar URL. */
export const updatedProfilePicture = (picture: File) => {
  const formData = new FormData();
  formData.append("avatar", picture);

  return apiClient<ApiResponse<{ avatarUrl: string }>>(`${prefix}/me/avatar`, {
    method: "PATCH",
    body: formData,
  });
};

export const updateUserProfile = (payload: UserProfileUpdatePayload) => {
  return apiClient<ApiResponse<User>>(`${prefix}/me`, {
    method: "PATCH",
    body: payload,
  });
};

export const changePassword = (payload: ChangePasswordPayload) => {
  return apiClient<ApiResponse<undefined>>(`${prefix}/me/password`, {
    method: "PATCH",
    body: payload,
  });
};
