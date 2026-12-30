import { z } from "zod";
import {
  VALIDATION_MESSAGES,
  VALIDATION_RULES,
} from "@/lib/constants/validation";

export const usernameFieldSchema = z
  .string()
  .trim()
  .min(VALIDATION_RULES.username.minLength, VALIDATION_MESSAGES.username.min)
  .max(VALIDATION_RULES.username.maxLength, VALIDATION_MESSAGES.username.max)
  .regex(
    VALIDATION_RULES.username.pattern,
    VALIDATION_MESSAGES.username.pattern
  );

export const passwordFieldSchema = z
  .string()
  .min(VALIDATION_RULES.password.minLength, VALIDATION_MESSAGES.password.min)
  .max(VALIDATION_RULES.password.maxLength)
  .regex(
    VALIDATION_RULES.password.pattern,
    VALIDATION_MESSAGES.password.pattern
  );

export const fullNameFieldSchema = z
  .string()
  .trim()
  .min(VALIDATION_RULES.fullName.minLength, VALIDATION_MESSAGES.fullName.min)
  .max(VALIDATION_RULES.fullName.maxLength, VALIDATION_MESSAGES.fullName.max);

export const requiredPhoneFieldSchema = z
  .string()
  .trim()
  .min(1, VALIDATION_MESSAGES.phone.required)
  .regex(VALIDATION_RULES.phone.pattern, VALIDATION_MESSAGES.phone.invalid);

const emailOrPhoneFieldSchema = z
  .string()
  .trim()
  .min(1, VALIDATION_MESSAGES.emailOrPhone.required)
  .refine(
    (val) =>
      VALIDATION_RULES.email.pattern.test(val) ||
      VALIDATION_RULES.phone.loosePattern.test(val),
    VALIDATION_MESSAGES.emailOrPhone.invalid
  );

export const loginSchema = z.object({
  username: z.string().trim().min(1, VALIDATION_MESSAGES.username.required),
  password: z
    .string()
    .refine(
      (val) => val.trim().length > 0,
      VALIDATION_MESSAGES.password.required
    ),
});

export const registerSchema = z.object({
  fullName: fullNameFieldSchema,
  phone: requiredPhoneFieldSchema,
  username: usernameFieldSchema,
  password: passwordFieldSchema,
  agreed: z.boolean().refine((val) => val === true, {
    message: VALIDATION_MESSAGES.agreed.required,
  }),
});

export const forgotPasswordSchema = z.object({
  identifier: emailOrPhoneFieldSchema,
});

export type LoginFormValues = z.infer<typeof loginSchema>;
export type RegisterFormValues = z.infer<typeof registerSchema>;
export type ForgotPasswordFormValues = z.infer<typeof forgotPasswordSchema>;
