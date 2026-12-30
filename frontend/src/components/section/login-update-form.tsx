"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "react-toastify";
import { PROFILE_PAGE_CONFIG } from "@/components/pages/constants/profile";
import {
  VALIDATION_MESSAGES,
  VALIDATION_RULES,
} from "@/lib/constants/validation";
import {
  changePasswordSchema,
  requestOtpSchema,
  verifyOtpSchema,
  type ChangePasswordFormValues,
  type RequestOtpFormValues,
  type VerifyOtpFormValues,
} from "@/lib/validations/profile";
import { type AuthUser } from "@/stores/auth.store";

type LoginUpdateStep = "request" | "verify" | "password";

export interface LoginUpdateFormProps {
  user: AuthUser;
  onSave: (patch: Partial<AuthUser>) => void;
  onCancel: () => void;
}

function generateMockOtp(): string {
  return String(Math.floor(100000 + Math.random() * 900000));
}

/** 3-step mock OTP (6 digits, 60s expiry) flow before changing password. */
export function LoginUpdateForm({
  user,
  onSave,
  onCancel,
}: LoginUpdateFormProps) {
  const { fields, steps, submitLabel } = PROFILE_PAGE_CONFIG.modals.editLogin;
  const { common } = PROFILE_PAGE_CONFIG;

  const [step, setStep] = useState<LoginUpdateStep>("request");
  const [targetEmail, setTargetEmail] = useState(user.email ?? "");
  const [mockOtp, setMockOtp] = useState<string | null>(null);
  const [secondsLeft, setSecondsLeft] = useState(0);

  useEffect(() => {
    if (step !== "verify" || secondsLeft <= 0) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [step, secondsLeft]);

  const requestForm = useForm<RequestOtpFormValues>({
    resolver: zodResolver(requestOtpSchema),
    mode: "all",
    defaultValues: { email: user.email ?? "" },
  });

  const verifyForm = useForm<VerifyOtpFormValues>({
    resolver: zodResolver(verifyOtpSchema),
    mode: "all",
    defaultValues: { otp: "" },
  });

  const passwordForm = useForm<ChangePasswordFormValues>({
    resolver: zodResolver(changePasswordSchema),
    mode: "all",
    defaultValues: { newPassword: "", confirmPassword: "" },
  });

  const issueMockOtp = (email: string) => {
    const code = generateMockOtp();
    setTargetEmail(email);
    setMockOtp(code);
    setSecondsLeft(VALIDATION_RULES.otp.ttlSeconds);
    verifyForm.reset({ otp: "" });
    setStep("verify");
    toast.info(`${steps.demoHintPrefix} ${code}`);
  };

  const handleRequestSubmit = (data: RequestOtpFormValues) => {
    issueMockOtp(data.email);
  };

  const handleVerifySubmit = (data: VerifyOtpFormValues) => {
    if (secondsLeft <= 0 || !mockOtp) {
      verifyForm.setError("otp", {
        type: "manual",
        message: VALIDATION_MESSAGES.otp.expired,
      });
      return;
    }
    if (data.otp !== mockOtp) {
      verifyForm.setError("otp", {
        type: "manual",
        message: VALIDATION_MESSAGES.otp.mismatch,
      });
      return;
    }
    setStep("password");
  };

  const handlePasswordSubmit = () => {
    onSave({ email: targetEmail || null });
    passwordForm.reset();
  };

  if (step === "request") {
    return (
      <form
        onSubmit={requestForm.handleSubmit(handleRequestSubmit)}
        noValidate
        className="space-y-4"
      >
        <p className="text-xs/relaxed text-zinc-600">{steps.requestDesc}</p>

        <div>
          <label className="mb-1.5 block text-xs font-semibold text-zinc-700">
            {fields.emailLabel}
          </label>
          <input
            type="email"
            placeholder={fields.emailPlaceholder}
            {...requestForm.register("email")}
            className="h-11 w-full rounded-full border border-zinc-300 px-4 text-sm text-zinc-900 focus:border-zinc-900 focus:outline-none"
          />
          {requestForm.formState.errors.email && (
            <p className="mt-1 pl-3 text-xs text-red-600">
              {requestForm.formState.errors.email.message}
            </p>
          )}
        </div>

        <div className="flex justify-end gap-3 pt-3">
          <button
            type="button"
            onClick={onCancel}
            className="h-11 cursor-pointer rounded-full border border-zinc-300 px-6 text-xs font-bold tracking-wider text-zinc-700 uppercase hover:bg-zinc-100"
          >
            {common.cancelBtn}
          </button>
          <button
            type="submit"
            className="h-11 cursor-pointer rounded-full bg-black px-8 text-xs font-bold tracking-wider text-white uppercase hover:bg-zinc-800"
          >
            {steps.sendCodeBtn}
          </button>
        </div>
      </form>
    );
  }

  if (step === "verify") {
    return (
      <form
        onSubmit={verifyForm.handleSubmit(handleVerifySubmit)}
        noValidate
        className="space-y-4"
      >
        <div className="space-y-1 text-xs/relaxed text-zinc-600">
          <p>
            {steps.verifyDescPrefix}{" "}
            <strong className="text-zinc-900">{targetEmail}</strong>.
          </p>
          {secondsLeft > 0 ? (
            <p>
              {steps.countdownPrefix}{" "}
              <strong className="text-zinc-900 tabular-nums">
                {secondsLeft}s
              </strong>
            </p>
          ) : (
            <p className="text-red-600">{steps.expiredText}</p>
          )}
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold text-zinc-700">
            {fields.otpLabel}
          </label>
          <input
            type="text"
            inputMode="numeric"
            maxLength={VALIDATION_RULES.otp.length}
            placeholder={fields.otpPlaceholder}
            {...verifyForm.register("otp")}
            className="h-11 w-full rounded-full border border-zinc-300 px-4 text-center text-base font-bold tracking-[0.35em] text-zinc-900 tabular-nums focus:border-zinc-900 focus:outline-none"
          />
          {verifyForm.formState.errors.otp && (
            <p className="mt-1 pl-3 text-xs text-red-600">
              {verifyForm.formState.errors.otp.message}
            </p>
          )}
        </div>

        <div className="flex items-center justify-between text-xs font-medium">
          <button
            type="button"
            onClick={() => setStep("request")}
            className="cursor-pointer text-zinc-600 hover:text-zinc-900 hover:underline"
          >
            {steps.changeEmailBtn}
          </button>
          <button
            type="button"
            disabled={secondsLeft > 0}
            onClick={() => issueMockOtp(targetEmail)}
            className="cursor-pointer text-blue-700 hover:underline disabled:cursor-not-allowed disabled:text-zinc-400"
          >
            {steps.resendCodeBtn}
          </button>
        </div>

        <div className="flex justify-end gap-3 pt-3">
          <button
            type="button"
            onClick={onCancel}
            className="h-11 cursor-pointer rounded-full border border-zinc-300 px-6 text-xs font-bold tracking-wider text-zinc-700 uppercase hover:bg-zinc-100"
          >
            {common.cancelBtn}
          </button>
          <button
            type="submit"
            disabled={secondsLeft <= 0}
            className="h-11 cursor-pointer rounded-full bg-black px-8 text-xs font-bold tracking-wider text-white uppercase hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {steps.verifyCodeBtn}
          </button>
        </div>
      </form>
    );
  }

  return (
    <form
      onSubmit={passwordForm.handleSubmit(handlePasswordSubmit)}
      noValidate
      className="space-y-4"
    >
      <div>
        <label className="mb-1.5 block text-xs font-semibold text-zinc-700">
          {fields.newPasswordLabel}
        </label>
        <input
          type="password"
          placeholder={fields.newPasswordPlaceholder}
          {...passwordForm.register("newPassword")}
          className="h-11 w-full rounded-full border border-zinc-300 px-4 text-sm text-zinc-900 focus:border-zinc-900 focus:outline-none"
        />
        {passwordForm.formState.errors.newPassword && (
          <p className="mt-1 pl-3 text-xs text-red-600">
            {passwordForm.formState.errors.newPassword.message}
          </p>
        )}
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-semibold text-zinc-700">
          {fields.confirmPasswordLabel}
        </label>
        <input
          type="password"
          placeholder={fields.confirmPasswordPlaceholder}
          {...passwordForm.register("confirmPassword")}
          className="h-11 w-full rounded-full border border-zinc-300 px-4 text-sm text-zinc-900 focus:border-zinc-900 focus:outline-none"
        />
        {passwordForm.formState.errors.confirmPassword && (
          <p className="mt-1 pl-3 text-xs text-red-600">
            {passwordForm.formState.errors.confirmPassword.message}
          </p>
        )}
      </div>

      <div className="flex justify-end gap-3 pt-3">
        <button
          type="button"
          onClick={onCancel}
          className="h-11 cursor-pointer rounded-full border border-zinc-300 px-6 text-xs font-bold tracking-wider text-zinc-700 uppercase hover:bg-zinc-100"
        >
          {common.cancelBtn}
        </button>
        <button
          type="submit"
          disabled={passwordForm.formState.isSubmitting}
          className="h-11 cursor-pointer rounded-full bg-black px-8 text-xs font-bold tracking-wider text-white uppercase hover:bg-zinc-800 disabled:opacity-60"
        >
          {passwordForm.formState.isSubmitting ? common.savingBtn : submitLabel}
        </button>
      </div>
    </form>
  );
}
