import api, { API_BASE_URL } from "@/api/axios";

export const SEND_EMAIL_API_BASE_URL = `${API_BASE_URL}/auth/send-change-password-otp`;

export interface SendEmailPayload {
  email: string;
}

export interface SendEmailResponse {
  message: string;
  expiresInSeconds?: number;
}

export const sendEmail = async (
  payload: SendEmailPayload
): Promise<SendEmailResponse> => {
  const res = await api.post<SendEmailResponse>(
    "/auth/send-change-password-otp",
    payload
  );
  return res.data;
};
