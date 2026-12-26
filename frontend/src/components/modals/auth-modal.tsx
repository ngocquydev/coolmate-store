"use client";

import { useState } from "react";
import Link from "next/link";
import { Coins, Eye, EyeOff, Gift, Percent, X } from "lucide-react";
import {
  forgotPasswordSchema,
  loginSchema,
  registerSchema,
} from "@/lib/validations/auth";
import {
  FACEBOOK_AUTH_URL,
  GOOGLE_AUTH_URL,
} from "@/api/services/auth.service";
import { AUTH_MODAL_CONFIG } from "./constants/auth-modal";
import { useAuthStore } from "@/stores/auth.store";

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

      <h2 className="text-xl leading-snug font-bold text-neutral-900 sm:text-2xl">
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
            aria-label="Google"
            className="flex size-10 cursor-pointer items-center justify-center rounded-lg border border-neutral-200 bg-white text-sm font-bold text-red-500 transition-colors hover:bg-neutral-50"
          >
            G
          </a>
          <a
            href={FACEBOOK_AUTH_URL}
            aria-label="Facebook"
            className="flex size-10 cursor-pointer items-center justify-center rounded-lg border border-neutral-200 bg-white text-base font-bold text-blue-600 transition-colors hover:bg-neutral-50"
          >
            f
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

export function AuthModal({
  open,
  onClose,
  initialMode = "login",
}: AuthModalProps) {
  const [mode, setMode] = useState<AuthMode>(initialMode);
  const [showPassword, setShowPassword] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const { loginLocal, registerLocal, isLoading } = useAuthStore();
  const handleAgreedChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setAgreed(e.target.checked);
    setErrors((prev) => {
      if (!prev.agreed) return prev;
      const next = { ...prev };
      delete next.agreed;
      return next;
    });
  };

  const validateSingleField = (name: string, value: string) => {
    const schemaMap = {
      login: loginSchema.shape,
      register: registerSchema.shape,
      forgot: forgotPasswordSchema.shape,
    } as const;
    const fieldSchema = (
      schemaMap[mode] as Record<
        string,
        {
          safeParse: (v: unknown) => {
            success: boolean;
            error?: { issues: { message: string }[] };
          };
        }
      >
    )[name];
    if (!fieldSchema) return;

    const result = fieldSchema.safeParse(value);
    setErrors((prev) => {
      if (result.success) {
        if (!prev[name]) return prev;
        const next = { ...prev };
        delete next[name];
        return next;
      }
      const message = result.error?.issues[0]?.message;
      if (!message || prev[name] === message) return prev;
      return { ...prev, [name]: message };
    });
  };

  const handleFieldEvent = (
    e: React.FormEvent<HTMLFormElement> | React.FocusEvent<HTMLFormElement>
  ) => {
    const target = e.target;
    if (!(target instanceof HTMLInputElement)) return;
    if (!target.name || target.type === "checkbox") return;
    validateSingleField(target.name, target.value);
  };

  if (!open) return null;

  const switchMode = (next: AuthMode) => {
    setMode(next);
    setShowPassword(false);
    setErrors({});
  };

  const handleLoginSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const result = loginSchema.safeParse({
      username: String(formData.get("username") ?? ""),
      password: String(formData.get("password") ?? ""),
    });
    if (!result.success) {
      const nextErrors: Record<string, string> = {};
      for (const issue of result.error.issues) {
        const key = String(issue.path[0] ?? "form");
        if (!nextErrors[key]) nextErrors[key] = issue.message;
      }
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    try {
      await loginLocal(result.data);
      onClose();
    } catch (error: unknown) {
      const apiMessage = (
        error as { response?: { data?: { message?: string | string[] } } }
      )?.response?.data?.message;
      const message = Array.isArray(apiMessage)
        ? apiMessage[0]
        : apiMessage || "Đăng nhập thất bại, vui lòng thử lại";
      setErrors({ form: message });
    }
  };

  const handleRegisterSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const result = registerSchema.safeParse({
      fullName: String(formData.get("fullName") ?? ""),
      phone: String(formData.get("phone") ?? ""),
      username: String(formData.get("username") ?? ""),
      password: String(formData.get("password") ?? ""),
      agreed,
    });
    if (!result.success) {
      const nextErrors: Record<string, string> = {};
      for (const issue of result.error.issues) {
        const key = String(issue.path[0] ?? "form");
        if (!nextErrors[key]) nextErrors[key] = issue.message;
      }
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    try {
      await registerLocal({
        fullName: result.data.fullName,
        phone: result.data.phone,
        username: result.data.username,
        password: result.data.password,
      });
      onClose();
    } catch (error: unknown) {
      const apiMessage = (
        error as { response?: { data?: { message?: string | string[] } } }
      )?.response?.data?.message;
      const message = Array.isArray(apiMessage)
        ? apiMessage[0]
        : apiMessage || "Đăng ký thất bại, vui lòng thử lại";
      setErrors({ form: message });
    }
  };

  const handleForgotSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const result = forgotPasswordSchema.safeParse({
      username: String(formData.get("username") ?? ""),
    });
    if (!result.success) {
      const nextErrors: Record<string, string> = {};
      for (const issue of result.error.issues) {
        const key = String(issue.path[0] ?? "form");
        if (!nextErrors[key]) nextErrors[key] = issue.message;
      }
      setErrors(nextErrors);
      return;
    }
    setErrors({});
    switchMode("login");
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="relative max-h-[90vh] w-full max-w-[460px] overflow-y-auto rounded-2xl bg-white p-6 text-neutral-900 shadow-2xl sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Đóng"
          className="absolute top-3 right-3 flex size-8 cursor-pointer items-center justify-center rounded-full bg-neutral-900 text-white transition-opacity hover:opacity-80"
        >
          <X className="size-4" />
        </button>

        {mode === "login" && (
          <div className="space-y-4">
            <CoolClubHeader />
            <form
              onSubmit={handleLoginSubmit}
              onChange={handleFieldEvent}
              onBlur={handleFieldEvent}
              noValidate
              className="space-y-3"
            >
              <div>
                <input
                  type="text"
                  name="username"
                  placeholder={AUTH_MODAL_CONFIG.login.usernamePlaceholder}
                  className="h-11 w-full rounded-full border border-neutral-300 px-4 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-neutral-900 focus:outline-none"
                />
                {errors.username && (
                  <p className="mt-1 pl-3 text-xs text-red-600">
                    {errors.username}
                  </p>
                )}
              </div>
              <div>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder={AUTH_MODAL_CONFIG.login.passwordPlaceholder}
                    className="h-11 w-full rounded-full border border-neutral-300 pr-11 pl-4 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-neutral-900 focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label="Hiện/ẩn mật khẩu"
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
                    {errors.password}
                  </p>
                )}
              </div>

              {errors.form && (
                <p className="rounded-lg bg-red-50 px-3 py-2 text-center text-xs text-red-600">
                  {errors.form}
                </p>
              )}

              <button
                type="submit"
                disabled={isLoading}
                className="h-11 w-full cursor-pointer rounded-full bg-neutral-950 text-xs font-bold tracking-wider text-white uppercase transition-colors hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isLoading
                  ? "Đang xử lý..."
                  : AUTH_MODAL_CONFIG.login.submitLabel}
              </button>
            </form>

            <div className="flex items-center justify-between pt-1 text-xs font-medium text-blue-700">
              <button
                type="button"
                onClick={() => switchMode("register")}
                className="cursor-pointer hover:underline"
              >
                {AUTH_MODAL_CONFIG.login.registerLink}
              </button>
              <button
                type="button"
                onClick={() => switchMode("forgot")}
                className="cursor-pointer hover:underline"
              >
                {AUTH_MODAL_CONFIG.login.forgotLink}
              </button>
            </div>
          </div>
        )}

        {mode === "register" && (
          <div className="space-y-4">
            <CoolClubHeader />
            <form
              onSubmit={handleRegisterSubmit}
              onChange={handleFieldEvent}
              onBlur={handleFieldEvent}
              noValidate
              className="space-y-3"
            >
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <input
                    type="text"
                    name="fullName"
                    placeholder={AUTH_MODAL_CONFIG.register.namePlaceholder}
                    className="h-11 w-full rounded-full border border-neutral-300 px-4 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-neutral-900 focus:outline-none"
                  />
                  {errors.fullName && (
                    <p className="mt-1 pl-3 text-xs text-red-600">
                      {errors.fullName}
                    </p>
                  )}
                </div>
                <div>
                  <input
                    type="tel"
                    name="phone"
                    placeholder={AUTH_MODAL_CONFIG.register.phonePlaceholder}
                    className="h-11 w-full rounded-full border border-neutral-300 px-4 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-neutral-900 focus:outline-none"
                  />
                  {errors.phone && (
                    <p className="mt-1 pl-3 text-xs text-red-600">
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <input
                  type="text"
                  name="username"
                  placeholder="Tên đăng nhập"
                  className="h-11 w-full rounded-full border border-neutral-300 px-4 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-neutral-900 focus:outline-none"
                />
                {errors.username && (
                  <p className="mt-1 pl-3 text-xs text-red-600">
                    {errors.username}
                  </p>
                )}
              </div>

              <div>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder={AUTH_MODAL_CONFIG.register.passwordPlaceholder}
                    className="h-11 w-full rounded-full border border-neutral-300 pr-11 pl-4 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-neutral-900 focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label="Hiện/ẩn mật khẩu"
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
                    {errors.password}
                  </p>
                )}
              </div>

              <div>
                <label className="flex cursor-pointer items-center gap-2 text-xs text-neutral-700">
                  <input
                    type="checkbox"
                    checked={agreed}
                    onChange={handleAgreedChange}
                    className="size-4 rounded border-neutral-300 accent-blue-700"
                  />
                  <span>
                    {AUTH_MODAL_CONFIG.register.agreePrefix}{" "}
                    <Link
                      href={AUTH_MODAL_CONFIG.register.agreeHref}
                      className="text-blue-700 underline"
                      onClick={onClose}
                    >
                      {AUTH_MODAL_CONFIG.register.agreeLink}
                    </Link>
                  </span>
                </label>
                {errors.agreed && (
                  <p className="mt-1 pl-1 text-xs text-red-600">
                    {errors.agreed}
                  </p>
                )}
              </div>

              {errors.form && (
                <p className="rounded-lg bg-red-50 px-3 py-2 text-center text-xs text-red-600">
                  {errors.form}
                </p>
              )}

              <button
                type="submit"
                disabled={isLoading}
                className="h-11 w-full cursor-pointer rounded-full bg-neutral-950 text-xs font-bold tracking-wider text-white uppercase transition-colors hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isLoading
                  ? "Đang xử lý..."
                  : AUTH_MODAL_CONFIG.register.submitLabel}
              </button>
            </form>

            <div className="text-center text-xs font-medium text-blue-700">
              <button
                type="button"
                onClick={() => switchMode("login")}
                className="cursor-pointer hover:underline"
              >
                {AUTH_MODAL_CONFIG.register.loginLink}
              </button>
            </div>
          </div>
        )}

        {mode === "forgot" && (
          <div className="space-y-5 pt-2">
            <h2 className="text-center text-2xl font-bold text-neutral-900">
              {AUTH_MODAL_CONFIG.forgot.title}
            </h2>

            <form
              onSubmit={handleForgotSubmit}
              onChange={handleFieldEvent}
              onBlur={handleFieldEvent}
              noValidate
              className="space-y-4"
            >
              <div>
                <input
                  type="text"
                  name="identifier"
                  placeholder={AUTH_MODAL_CONFIG.forgot.emailPlaceholder}
                  className="h-11 w-full rounded-full border border-neutral-300 px-4 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-neutral-900 focus:outline-none"
                />
                {errors.identifier && (
                  <p className="mt-1 pl-3 text-xs text-red-600">
                    {errors.identifier}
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
                onClick={() => switchMode("login")}
                className="cursor-pointer hover:underline"
              >
                {AUTH_MODAL_CONFIG.forgot.backToLogin}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
