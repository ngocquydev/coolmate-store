"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Coins, Eye, EyeOff, Gift, Percent, X } from "lucide-react";
import { extractApiErrorMessage } from "@/api/axios";
import {
  FACEBOOK_AUTH_URL,
  GOOGLE_AUTH_URL,
} from "@/api/services/auth.service";
import {
  forgotPasswordSchema,
  loginSchema,
  registerSchema,
  type ForgotPasswordFormValues,
  type LoginFormValues,
  type RegisterFormValues,
} from "@/lib/validations/auth";
import { useAuthStore } from "@/stores/auth.store";
import { AUTH_MODAL_CONFIG } from "./constants/auth-modal";

type AuthMode = "login" | "register" | "forgot";

interface AuthModalProps {
  open: boolean;
  onClose: () => void;
  initialMode?: AuthMode;
}

function BenefitIcon({ id }: { id: string }) {
  switch (id) {
    case "voucher":
      return <Percent className="size-4 shrink-0 text-neutral-700" />;
    case "gift":
      return <Gift className="size-4 shrink-0 text-neutral-700" />;
    default:
      return <Coins className="size-4 shrink-0 text-neutral-700" />;
  }
}

function CoolClubHeader() {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-1 text-lg font-black tracking-tight">
        <span className="text-blue-700">{AUTH_MODAL_CONFIG.brandPrefix}</span>
        <span className="rounded bg-blue-700 px-1.5 py-0.5 text-sm text-white">
          {AUTH_MODAL_CONFIG.brandSuffix}
        </span>
      </div>

      <h2 className="text-xl/snug font-bold text-neutral-900 sm:text-2xl">
        {AUTH_MODAL_CONFIG.heading}
      </h2>

      <div className="space-y-2">
        <p className="text-xs text-neutral-600">
          {AUTH_MODAL_CONFIG.benefitsTitle}
        </p>
        <div className="grid grid-cols-3 gap-2">
          {AUTH_MODAL_CONFIG.benefits.map((item) => (
            <div
              key={item.id}
              className="flex items-center gap-2 rounded-lg border border-neutral-200 bg-neutral-50/70 px-2.5 py-2"
            >
              <BenefitIcon id={item.id} />
              <span className="text-[11px] leading-tight font-semibold text-neutral-800">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-2.5">
        <p className="text-xs font-semibold text-neutral-800">
          {AUTH_MODAL_CONFIG.socialTitle}
        </p>
        <div className="flex items-center gap-2.5">
          <a
            href={GOOGLE_AUTH_URL}
            aria-label={AUTH_MODAL_CONFIG.socialProviders.google.ariaLabel}
            className="flex size-10 cursor-pointer items-center justify-center rounded-lg border border-neutral-200 bg-white text-sm font-bold text-red-500 transition-colors hover:bg-neutral-50"
          >
            {AUTH_MODAL_CONFIG.socialProviders.google.short}
          </a>
          <a
            href={FACEBOOK_AUTH_URL}
            aria-label={AUTH_MODAL_CONFIG.socialProviders.facebook.ariaLabel}
            className="flex size-10 cursor-pointer items-center justify-center rounded-lg border border-neutral-200 bg-white text-base font-bold text-blue-600 transition-colors hover:bg-neutral-50"
          >
            {AUTH_MODAL_CONFIG.socialProviders.facebook.short}
          </a>
        </div>
      </div>

      <div className="relative flex items-center py-1">
        <div className="flex-1 border-t border-neutral-200" />
        <span className="px-3 text-xs text-neutral-500">
          {AUTH_MODAL_CONFIG.dividerText}
        </span>
        <div className="flex-1 border-t border-neutral-200" />
      </div>
    </div>
  );
}

function LoginForm({
  onSuccess,
  onSwitchMode,
}: {
  onSuccess: () => void;
  onSwitchMode: (mode: AuthMode) => void;
}) {
  const [showPassword, setShowPassword] = useState(false);
  const { loginLocal, isLoading } = useAuthStore();

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    mode: "all",
    defaultValues: {
      username: "",
      password: "",
    },
  });

  const onSubmit = async (data: LoginFormValues) => {
    try {
      await loginLocal(data);
      onSuccess();
    } catch (error: unknown) {
      setError("root", {
        message: extractApiErrorMessage(
          error,
          AUTH_MODAL_CONFIG.login.failedFallback
        ),
      });
    }
  };

  return (
    <div className="space-y-4">
      <CoolClubHeader />
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-3">
        <div>
          <input
            type="text"
            placeholder={AUTH_MODAL_CONFIG.login.usernamePlaceholder}
            {...register("username")}
            className="h-11 w-full rounded-full border border-neutral-300 px-4 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-neutral-900 focus:outline-none"
          />
          {errors.username && (
            <p className="mt-1 pl-3 text-xs text-red-600">
              {errors.username.message}
            </p>
          )}
        </div>

        <div>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder={AUTH_MODAL_CONFIG.login.passwordPlaceholder}
              {...register("password")}
              className="h-11 w-full rounded-full border border-neutral-300 pr-11 pl-4 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-neutral-900 focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={AUTH_MODAL_CONFIG.togglePasswordAriaLabel}
              className="absolute top-1/2 right-3.5 -translate-y-1/2 cursor-pointer text-neutral-500 hover:text-neutral-900"
            >
              {showPassword ? (
                <EyeOff className="size-4" />
              ) : (
                <Eye className="size-4" />
              )}
            </button>
          </div>
          {errors.password && (
            <p className="mt-1 pl-3 text-xs text-red-600">
              {errors.password.message}
            </p>
          )}
        </div>

        {errors.root?.message && (
          <p className="rounded-lg bg-red-50 px-3 py-2 text-center text-xs text-red-600">
            {errors.root.message}
          </p>
        )}

        <button
          type="submit"
          disabled={isLoading}
          className="h-11 w-full cursor-pointer rounded-full bg-neutral-950 text-xs font-bold tracking-wider text-white uppercase transition-colors hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isLoading
            ? AUTH_MODAL_CONFIG.submittingLabel
            : AUTH_MODAL_CONFIG.login.submitLabel}
        </button>
      </form>

      <div className="flex items-center justify-between pt-1 text-xs font-medium text-blue-700">
        <button
          type="button"
          onClick={() => onSwitchMode("register")}
          className="cursor-pointer hover:underline"
        >
          {AUTH_MODAL_CONFIG.login.registerLink}
        </button>
        <button
          type="button"
          onClick={() => onSwitchMode("forgot")}
          className="cursor-pointer hover:underline"
        >
          {AUTH_MODAL_CONFIG.login.forgotLink}
        </button>
      </div>
    </div>
  );
}

function RegisterForm({
  onSuccess,
  onCloseModal,
  onSwitchMode,
}: {
  onSuccess: () => void;
  onCloseModal: () => void;
  onSwitchMode: (mode: AuthMode) => void;
}) {
  const [showPassword, setShowPassword] = useState(false);
  const { registerLocal, isLoading } = useAuthStore();

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    mode: "all",
    defaultValues: {
      fullName: "",
      phone: "",
      username: "",
      password: "",
      agreed: false,
    },
  });

  const onSubmit = async (data: RegisterFormValues) => {
    try {
      await registerLocal({
        fullName: data.fullName,
        phone: data.phone,
        username: data.username,
        password: data.password,
      });
      onSuccess();
    } catch (error: unknown) {
      setError("root", {
        message: extractApiErrorMessage(
          error,
          AUTH_MODAL_CONFIG.register.failedFallback
        ),
      });
    }
  };

  return (
    <div className="space-y-4">
      <CoolClubHeader />
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-3">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <input
              type="text"
              placeholder={AUTH_MODAL_CONFIG.register.namePlaceholder}
              {...register("fullName")}
              className="h-11 w-full rounded-full border border-neutral-300 px-4 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-neutral-900 focus:outline-none"
            />
            {errors.fullName && (
              <p className="mt-1 pl-3 text-xs text-red-600">
                {errors.fullName.message}
              </p>
            )}
          </div>
          <div>
            <input
              type="tel"
              placeholder={AUTH_MODAL_CONFIG.register.phonePlaceholder}
              {...register("phone")}
              className="h-11 w-full rounded-full border border-neutral-300 px-4 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-neutral-900 focus:outline-none"
            />
            {errors.phone && (
              <p className="mt-1 pl-3 text-xs text-red-600">
                {errors.phone.message}
              </p>
            )}
          </div>
        </div>

        <div>
          <input
            type="text"
            placeholder={AUTH_MODAL_CONFIG.register.usernamePlaceholder}
            {...register("username")}
            className="h-11 w-full rounded-full border border-neutral-300 px-4 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-neutral-900 focus:outline-none"
          />
          {errors.username && (
            <p className="mt-1 pl-3 text-xs text-red-600">
              {errors.username.message}
            </p>
          )}
        </div>

        <div>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder={AUTH_MODAL_CONFIG.register.passwordPlaceholder}
              {...register("password")}
              className="h-11 w-full rounded-full border border-neutral-300 pr-11 pl-4 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-neutral-900 focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={AUTH_MODAL_CONFIG.togglePasswordAriaLabel}
              className="absolute top-1/2 right-3.5 -translate-y-1/2 cursor-pointer text-neutral-500 hover:text-neutral-900"
            >
              {showPassword ? (
                <EyeOff className="size-4" />
              ) : (
                <Eye className="size-4" />
              )}
            </button>
          </div>
          {errors.password && (
            <p className="mt-1 pl-3 text-xs text-red-600">
              {errors.password.message}
            </p>
          )}
        </div>

        <div>
          <label className="flex cursor-pointer items-center gap-2 text-xs text-neutral-700">
            <input
              type="checkbox"
              {...register("agreed")}
              className="size-4 rounded border-neutral-300 accent-blue-700"
            />
            <span>
              {AUTH_MODAL_CONFIG.register.agreePrefix}{" "}
              <Link
                href={AUTH_MODAL_CONFIG.register.agreeHref}
                className="text-blue-700 underline"
                onClick={onCloseModal}
              >
                {AUTH_MODAL_CONFIG.register.agreeLink}
              </Link>
            </span>
          </label>
          {errors.agreed && (
            <p className="mt-1 pl-1 text-xs text-red-600">
              {errors.agreed.message}
            </p>
          )}
        </div>

        {errors.root?.message && (
          <p className="rounded-lg bg-red-50 px-3 py-2 text-center text-xs text-red-600">
            {errors.root.message}
          </p>
        )}

        <button
          type="submit"
          disabled={isLoading}
          className="h-11 w-full cursor-pointer rounded-full bg-neutral-950 text-xs font-bold tracking-wider text-white uppercase transition-colors hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isLoading
            ? AUTH_MODAL_CONFIG.submittingLabel
            : AUTH_MODAL_CONFIG.register.submitLabel}
        </button>
      </form>

      <div className="text-center text-xs font-medium text-blue-700">
        <button
          type="button"
          onClick={() => onSwitchMode("login")}
          className="cursor-pointer hover:underline"
        >
          {AUTH_MODAL_CONFIG.register.loginLink}
        </button>
      </div>
    </div>
  );
}

function ForgotPasswordForm({
  onSwitchMode,
}: {
  onSwitchMode: (mode: AuthMode) => void;
}) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordFormValues>({
    resolver: zodResolver(forgotPasswordSchema),
    mode: "all",
    defaultValues: {
      identifier: "",
    },
  });

  const onSubmit = () => {
    onSwitchMode("login");
  };

  return (
    <div className="space-y-5 pt-2">
      <h2 className="text-center text-2xl font-bold text-neutral-900">
        {AUTH_MODAL_CONFIG.forgot.title}
      </h2>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
        <div>
          <input
            type="text"
            placeholder={AUTH_MODAL_CONFIG.forgot.emailPlaceholder}
            {...register("identifier")}
            className="h-11 w-full rounded-full border border-neutral-300 px-4 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-neutral-900 focus:outline-none"
          />
          {errors.identifier && (
            <p className="mt-1 pl-3 text-xs text-red-600">
              {errors.identifier.message}
            </p>
          )}
        </div>

        <button
          type="submit"
          className="h-11 w-full cursor-pointer rounded-full bg-neutral-950 text-xs font-bold tracking-wider text-white uppercase transition-colors hover:bg-neutral-800"
        >
          {AUTH_MODAL_CONFIG.forgot.submitLabel}
        </button>
      </form>

      <div className="text-center text-xs font-medium text-blue-700">
        <button
          type="button"
          onClick={() => onSwitchMode("login")}
          className="cursor-pointer hover:underline"
        >
          {AUTH_MODAL_CONFIG.forgot.backToLogin}
        </button>
      </div>
    </div>
  );
}

export function AuthModal({
  open,
  onClose,
  initialMode = "login",
}: AuthModalProps) {
  const [mode, setMode] = useState<AuthMode>(initialMode);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="relative max-h-[90vh] w-full max-w-115 overflow-y-auto rounded-2xl bg-white p-6 text-neutral-900 shadow-2xl sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={AUTH_MODAL_CONFIG.closeAriaLabel}
          className="absolute top-3 right-3 flex size-8 cursor-pointer items-center justify-center rounded-full bg-neutral-900 text-white transition-opacity hover:opacity-80"
        >
          <X className="size-4" />
        </button>

        {mode === "login" && (
          <LoginForm onSuccess={onClose} onSwitchMode={setMode} />
        )}

        {mode === "register" && (
          <RegisterForm
            onSuccess={onClose}
            onCloseModal={onClose}
            onSwitchMode={setMode}
          />
        )}

        {mode === "forgot" && <ForgotPasswordForm onSwitchMode={setMode} />}
      </div>
    </div>
  );
}
