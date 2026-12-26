import { z } from "zod";

const usernameSchema = z
  .string()
  .trim()
  .min(3, "Tên đăng nhập phải có ít nhất 3 ký tự")
  .max(50, "Tên đăng nhập tối đa 50 ký tự")
  .regex(/^[a-zA-Z0-9_.-]{3,50}$/, "Tên đăng nhập chỉ gồm chữ, số, _, ., -");

const passwordSchema = z
  .string()
  .min(8, "Mật khẩu phải có ít nhất 8 ký tự")
  .max(100)
  .regex(
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,100}$/,
    "Mật khẩu phải gồm chữ hoa, chữ thường, số và ký tự đặc biệt"
  );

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
  username: usernameSchema,
  password: passwordSchema,
});

export const registerSchema = z.object({
  fullName: z.string().trim().min(2, "Họ và tên phải có ít nhất 2 ký tự"),
  phone: z
    .string()
    .trim()
    .regex(/^(0|\+84)[35789]\d{8}$/, "Số điện thoại không hợp lệ"),
  username: usernameSchema,
  password: passwordSchema,
  agreed: z.literal(true, {
    error: "Vui lòng đồng ý với chính sách bảo mật",
  }),
});

export const forgotPasswordSchema = z.object({
  identifier: emailOrPhoneSchema,
});
