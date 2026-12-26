import { z } from "zod";
import {
  VALIDATION_MESSAGES,
  VALIDATION_RULES,
} from "@/lib/constants/validation";
import { fullNameFieldSchema } from "./auth";

export const GENDER_VALUES = ["male", "female", "other"] as const;

export const updateAccountSchema = z.object({
  fullName: fullNameFieldSchema,
  phone: z
    .string()
    .trim()
    .refine(
      (val) => val === "" || VALIDATION_RULES.phone.pattern.test(val),
      VALIDATION_MESSAGES.phone.invalid
    ),
  gender: z.enum(["", ...GENDER_VALUES]),
  birthday: z.string().trim(),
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

export type UpdateAccountFormValues = z.infer<typeof updateAccountSchema>;
export type UpdateLoginFormValues = z.infer<typeof updateLoginSchema>;
