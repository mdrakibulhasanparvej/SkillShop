import apiClient from "@/lib/ofetch";
import type {
  ApiResponse,
  ForgotPasswordPayload,
  LoginPayload,
  LoginResponse,
  RegisterPayload,
  ResendOtpPayload,
  ResetPasswordPayload,
  VerifyEmailPayload,
  VerifyEmailResponse,
} from "@/types";

const prefix = "/auth";

export const login = (payload: LoginPayload) => {
  return apiClient<LoginResponse>(`${prefix}/login`, {
    method: "POST",
    body: payload,
  });
};

export const register = (payload: RegisterPayload) => {
  return apiClient<ApiResponse<undefined>>(`${prefix}/register`, {
    method: "POST",
    body: payload,
  });
};

export const verifyEmail = (payload: VerifyEmailPayload) => {
  return apiClient<VerifyEmailResponse>(`${prefix}/verify-email`, {
    method: "POST",
    body: payload,
  });
};

export const resendOtp = (payload: ResendOtpPayload) => {
  return apiClient<ApiResponse<undefined>>(`${prefix}/resend-otp`, {
    method: "POST",
    body: payload,
  });
};

export const forgotPassword = (payload: ForgotPasswordPayload) => {
  return apiClient<ApiResponse<undefined>>(`${prefix}/forgot-password`, {
    method: "POST",
    body: payload,
  });
};

export const resetPassword = (payload: ResetPasswordPayload) => {
  return apiClient<ApiResponse<undefined>>(`${prefix}/reset-password`, {
    method: "POST",
    body: payload,
  });
};

/** Sends the Google Identity Services ID token to the backend for verification. */
export const googleLogin = (idToken: string) => {
  return apiClient<LoginResponse>(`${prefix}/google`, {
    method: "POST",
    body: { id_token: idToken },
  });
};

export const logout = () => {
  return apiClient<ApiResponse<undefined>>(`${prefix}/logout`, {
    method: "POST",
  });
};
