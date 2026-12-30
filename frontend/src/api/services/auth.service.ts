import api, { API_BASE_URL } from "@/api/axios";
import type { AuthUser } from "@/stores/auth.store";

export interface AuthSessionResponse {
  message: string;
  user: AuthUser;
}

export interface LoginPayload {
  username: string;
  password: string;
}

export interface RegisterPayload {
  username: string;
  password: string;
  fullName: string;
  phone?: string;
}

export type UpdateProfilePayload = Partial<
  Pick<
    AuthUser,
    "email" | "phone" | "fullName" | "gender" | "birthday" | "height" | "weight"
  >
>;

export const GOOGLE_AUTH_URL = `${API_BASE_URL}/auth/google`;
export const FACEBOOK_AUTH_URL = `${API_BASE_URL}/auth/facebook`;

export const login = async (
  payload: LoginPayload
): Promise<AuthSessionResponse> => {
  const res = await api.post<AuthSessionResponse>("/auth/login", payload);
  return res.data;
};

export const register = async (
  payload: RegisterPayload
): Promise<AuthSessionResponse> => {
  const res = await api.post<AuthSessionResponse>("/auth/register", payload);
  return res.data;
};

export const getMe = async (): Promise<AuthUser> => {
  const res = await api.get<AuthUser>("/auth/me");
  return res.data;
};

export const logout = async (): Promise<{ message: string }> => {
  const res = await api.post<{ message: string }>("/auth/logout");
  return res.data;
};

export interface ChangePasswordPayload {
  otp: string;
  newPassword: string;
  confirmPassword: string;
}

export interface ChangePasswordResponse {
  message: string;
  expiresInSeconds?: number;
}

export const updateProfile = async (
  payload: UpdateProfilePayload
): Promise<AuthSessionResponse> => {
  const res = await api.put<AuthSessionResponse>("/auth/update", payload);
  return res.data;
};

export const changePassword = async (
  payload: ChangePasswordPayload
): Promise<ChangePasswordResponse> => {
  const res = await api.put<ChangePasswordResponse>(
    "/auth/change-password",
    payload
  );
  return res.data;
};
