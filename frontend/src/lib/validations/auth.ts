import { z } from "zod";

const emailOrPhoneSchema = z
  .string()
  .trim()
  .min(1, "Vui lòng nhập Email hoặc Số điện thoại")
  .refine(
    (val) =>
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val) || /^(0|\+84)\d{9,10}$/.test(val),
    "Email hoặc Số điện thoại không hợp lệ"
  );

export const loginSchema = z.object({
  identifier: emailOrPhoneSchema,
  password: z.string().min(8, "Mật khẩu phải có ít nhất 8 ký tự"),
});

export const registerSchema = z.object({
  fullName: z.string().trim().min(2, "Họ và tên phải có ít nhất 2 ký tự"),
  phone: z
    .string()
    .trim()
    .regex(/^(0|\+84)\d{9,10}$/, "Số điện thoại không hợp lệ"),
  email: z.string().trim().email("Email không hợp lệ"),
  password: z.string().min(6, "Mật khẩu phải có ít nhất 6 ký tự"),
  agreed: z.literal(true, {
    error: "Vui lòng đồng ý với chính sách bảo mật",
  }),
  verified: z.literal(true, {
    error: "Vui lòng xác minh bạn là con người",
  }),
});

export const forgotPasswordSchema = z.object({
  identifier: emailOrPhoneSchema,
  verified: z.literal(true, {
    error: "Vui lòng xác minh bạn là con người",
  }),
});
