import { create } from "zustand";
import {
  changePassword as changePasswordApi,
  getMe,
  login,
  logout as logoutApi,
  register,
  updateProfile,
  type ChangePasswordPayload,
  type LoginPayload,
  type RegisterPayload,
  type UpdateProfilePayload,
} from "@/api/services/auth.service";
import {
  sendEmail,
  type SendEmailPayload,
} from "@/api/services/sendEmail.service";

export interface AuthUser {
  id: string;
  username: string | null;
  email: string | null;
  phone: string | null;
  fullName: string;
  gender?: "male" | "female" | "other" | null;
  authProvider?: "local" | "google" | "facebook";
  role: string;
  coolclubTier: string;
  coolcashBalance: number;
  coolcashPending?: number;
  totalSpent?: number;
  birthday?: string | null;
  height?: number | null;
  weight?: number | null;
  createdAt?: string;
}

interface AuthState {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  isHydrated: boolean;
  loginLocal: (payload: LoginPayload) => Promise<void>;
  registerLocal: (payload: RegisterPayload) => Promise<void>;
  fetchMe: () => Promise<void>;
  updateProfile: (patch: UpdateProfilePayload) => Promise<void>;
  sendOtpEmail: (payload: SendEmailPayload) => Promise<void>;
  changePassword: (payload: ChangePasswordPayload) => Promise<void>;
  logout: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  isLoading: false,
  isHydrated: false,

  loginLocal: async (payload: LoginPayload) => {
    set({ isLoading: true });
    try {
      const res = await login(payload);
      set({
        user: res.user,
        isAuthenticated: true,
        isHydrated: true,
      });
    } finally {
      set({ isLoading: false });
    }
  },

  registerLocal: async (payload: RegisterPayload) => {
    set({ isLoading: true });
    try {
      const res = await register(payload);
      set({
        user: res.user,
        isAuthenticated: true,
        isHydrated: true,
      });
    } finally {
      set({ isLoading: false });
    }
  },

  fetchMe: async () => {
    set({ isLoading: true });
    try {
      const user = await getMe();
      set({
        user,
        isAuthenticated: true,
        isHydrated: true,
      });
    } catch {
      set({
        user: null,
        isAuthenticated: false,
        isHydrated: true,
      });
    } finally {
      set({ isLoading: false });
    }
  },
  updateProfile: async (patch: UpdateProfilePayload) => {
    set({ isLoading: true });
    try {
      const res = await updateProfile(patch);
      set({
        user: res.user,
      });
    } finally {
      set({ isLoading: false });
    }
  },

  logout: async () => {
    try {
      await logoutApi();
    } finally {
      set({
        user: null,
        isAuthenticated: false,
        isHydrated: true,
      });
    }
  },
  sendOtpEmail: async (payload: SendEmailPayload) => {
    set({ isLoading: true });
    try {
      await sendEmail(payload);
    } finally {
      set({ isLoading: false });
    }
  },

  changePassword: async (payload: ChangePasswordPayload) => {
    set({ isLoading: true });
    try {
      await changePasswordApi(payload);
    } finally {
      set({ isLoading: false });
    }
  },
}));
