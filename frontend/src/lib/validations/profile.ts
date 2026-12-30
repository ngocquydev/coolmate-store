import { z } from "zod";
import {
  VALIDATION_MESSAGES,
  VALIDATION_RULES,
} from "@/lib/constants/validation";
import { fullNameFieldSchema } from "./auth";

export const GENDER_VALUES = ["male", "female", "other"] as const;

export const updateAccountSchema = z.object({
  fullName: fullNameFieldSchema,
  email: z
    .string()
    .trim()
    .refine(
      (val) => val === "" || VALIDATION_RULES.email.pattern.test(val),
      VALIDATION_MESSAGES.email.invalid
    ),
  phone: z
    .string()
    .trim()
    .refine(
      (val) => val === "" || VALIDATION_RULES.phone.pattern.test(val),
      VALIDATION_MESSAGES.phone.invalid
    ),
  gender: z.enum(["", ...GENDER_VALUES]),
  birthday: z
    .string()
    .trim()
    .refine(
      (val) => val === "" || VALIDATION_RULES.birthday.pattern.test(val),
      VALIDATION_MESSAGES.birthday.invalid
    )
    .refine((val) => {
      if (val === "") return true;
      const [year, month, day] = val.split("-").map(Number);
      const date = new Date(Date.UTC(year, month - 1, day));
      const isRealDate =
        date.getUTCFullYear() === year &&
        date.getUTCMonth() + 1 === month &&
        date.getUTCDate() === day;
      if (!isRealDate) return false;
      return (
        date.getTime() < Date.now() &&
        year >= VALIDATION_RULES.birthday.minYear &&
        year < new Date().getFullYear()
      );
    }, VALIDATION_MESSAGES.birthday.pastYear),
  height: z
    .string()
    .trim()
    .refine((val) => {
      if (!val) return true;
      const num = Number(val);
      return (
        Number.isInteger(num) &&
        num >= VALIDATION_RULES.height.min &&
        num <= VALIDATION_RULES.height.max
      );
    }, VALIDATION_MESSAGES.height.range),
  weight: z
    .string()
    .trim()
    .refine((val) => {
      if (!val) return true;
      const num = Number(val);
      return (
        Number.isInteger(num) &&
        num >= VALIDATION_RULES.weight.min &&
        num <= VALIDATION_RULES.weight.max
      );
    }, VALIDATION_MESSAGES.weight.range),
});

export const updateLoginSchema = z.object({
  email: z
    .string()
    .trim()
    .refine(
      (val) => val === "" || VALIDATION_RULES.email.pattern.test(val),
      VALIDATION_MESSAGES.email.invalid
    ),
  newPassword: z
    .string()
    .refine(
      (val) => val === "" || VALIDATION_RULES.password.pattern.test(val),
      VALIDATION_MESSAGES.password.optionalPattern
    ),
});

export const requestOtpSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, VALIDATION_MESSAGES.email.invalid)
    .regex(VALIDATION_RULES.email.pattern, VALIDATION_MESSAGES.email.invalid),
});

export const verifyOtpSchema = z.object({
  otp: z
    .string()
    .trim()
    .regex(VALIDATION_RULES.otp.pattern, VALIDATION_MESSAGES.otp.invalid),
});

export const changePasswordSchema = z
  .object({
    newPassword: z
      .string()
      .min(1, VALIDATION_MESSAGES.password.required)
      .min(
        VALIDATION_RULES.password.minLength,
        VALIDATION_MESSAGES.password.min
      )
      .max(VALIDATION_RULES.password.maxLength)
      .regex(
        VALIDATION_RULES.password.pattern,
        VALIDATION_MESSAGES.password.pattern
      ),
    confirmPassword: z.string().min(1, VALIDATION_MESSAGES.password.required),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    path: ["confirmPassword"],
    message: VALIDATION_MESSAGES.confirmPassword.mismatch,
  });

export type RequestOtpFormValues = z.infer<typeof requestOtpSchema>;
export type VerifyOtpFormValues = z.infer<typeof verifyOtpSchema>;
export type ChangePasswordFormValues = z.infer<typeof changePasswordSchema>;
export type UpdateAccountFormValues = z.infer<typeof updateAccountSchema>;
export type UpdateLoginFormValues = z.infer<typeof updateLoginSchema>;
