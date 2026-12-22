"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Check,
  Coins,
  Eye,
  EyeOff,
  Gift,
  Percent,
  QrCode,
  ShieldCheck,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  forgotPasswordSchema,
  loginSchema,
  registerSchema,
} from "@/lib/validations/auth";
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
          <button
            type="button"
            aria-label="Google"
            className="flex size-10 cursor-pointer items-center justify-center rounded-lg border border-neutral-200 bg-white text-sm font-bold text-red-500 transition-colors hover:bg-neutral-50"
          >
            G
          </button>
          <button
            type="button"
            aria-label="Facebook"
            className="flex size-10 cursor-pointer items-center justify-center rounded-lg border border-neutral-200 bg-white text-base font-bold text-blue-600 transition-colors hover:bg-neutral-50"
          >
            f
          </button>
          <div className="group relative">
            <button
              type="button"
              aria-label="QR Code"
              className="flex size-10 cursor-pointer items-center justify-center rounded-lg border border-neutral-200 bg-white text-neutral-800 transition-colors hover:bg-neutral-50"
            >
              <QrCode className="size-5" />
            </button>
            <div className="pointer-events-none absolute bottom-full left-1/2 z-20 mb-2 hidden w-56 -translate-x-1/2 rounded-lg bg-neutral-950 px-3 py-2 text-center text-[11px] leading-snug text-white shadow-lg group-hover:block">
              {AUTH_MODAL_CONFIG.qrTooltip}
            </div>
          </div>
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

function HumanVerifyBox({
  verified,
  onToggle,
}: {
  verified: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="flex items-center justify-between rounded border border-neutral-300 bg-neutral-50 px-3.5 py-2.5">
      <button
        type="button"
        onClick={onToggle}
        className="flex cursor-pointer items-center gap-2.5 text-left"
      >
        <span
          className={cn(
            "flex size-6 items-center justify-center rounded border transition-colors",
            verified
              ? "border-emerald-600 bg-emerald-600 text-white"
              : "border-neutral-400 bg-white"
          )}
        >
          {verified && <Check className="size-4" strokeWidth={2.5} />}
        </span>
        <span className="text-xs font-medium text-neutral-800">
          {verified
            ? AUTH_MODAL_CONFIG.verifySuccess
            : AUTH_MODAL_CONFIG.verifyLabel}
        </span>
      </button>

      <div className="flex flex-col items-end text-[9px] text-neutral-500">
        <div className="flex items-center gap-1 font-bold text-orange-500">
          <ShieldCheck className="size-3.5" />
          <span>CLOUDFLARE</span>
        </div>
        <span>Quyền riêng tư • Giúp đỡ</span>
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
  const [verified, setVerified] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  if (!open) return null;

  const switchMode = (next: AuthMode) => {
    setMode(next);
    setShowPassword(false);
    setVerified(false);
    setErrors({});
  };

  const handleLoginSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const result = loginSchema.safeParse({
      identifier: String(formData.get("identifier") ?? ""),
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
    onClose();
  };

  const handleRegisterSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const result = registerSchema.safeParse({
      fullName: String(formData.get("fullName") ?? ""),
      phone: String(formData.get("phone") ?? ""),
      email: String(formData.get("email") ?? ""),
      password: String(formData.get("password") ?? ""),
      agreed,
      verified,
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
    onClose();
  };

  const handleForgotSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const result = forgotPasswordSchema.safeParse({
      identifier: String(formData.get("identifier") ?? ""),
      verified,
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
            <form onSubmit={handleLoginSubmit} noValidate className="space-y-3">
              <div>
                <input
                  type="text"
                  name="identifier"
                  placeholder={AUTH_MODAL_CONFIG.login.emailPlaceholder}
                  className="h-11 w-full rounded-full border border-neutral-300 px-4 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-neutral-900 focus:outline-none"
                />
                {errors.identifier && (
                  <p className="mt-1 pl-3 text-xs text-red-600">
                    {errors.identifier}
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

              <button
                type="submit"
                className="h-11 w-full cursor-pointer rounded-full bg-neutral-950 text-xs font-bold tracking-wider text-white uppercase transition-colors hover:bg-neutral-800"
              >
                {AUTH_MODAL_CONFIG.login.submitLabel}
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
                  type="email"
                  name="email"
                  placeholder={AUTH_MODAL_CONFIG.register.emailPlaceholder}
                  className="h-11 w-full rounded-full border border-neutral-300 px-4 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-neutral-900 focus:outline-none"
                />
                {errors.email && (
                  <p className="mt-1 pl-3 text-xs text-red-600">
                    {errors.email}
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
                    onChange={(e) => setAgreed(e.target.checked)}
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

              <div>
                <HumanVerifyBox
                  verified={verified}
                  onToggle={() => setVerified((prev) => !prev)}
                />
                {errors.verified && (
                  <p className="mt-1 pl-1 text-xs text-red-600">
                    {errors.verified}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="h-11 w-full cursor-pointer rounded-full bg-neutral-950 text-xs font-bold tracking-wider text-white uppercase transition-colors hover:bg-neutral-800"
              >
                {AUTH_MODAL_CONFIG.register.submitLabel}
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

              <div>
                <HumanVerifyBox
                  verified={verified}
                  onToggle={() => setVerified((prev) => !prev)}
                />
                {errors.verified && (
                  <p className="mt-1 pl-1 text-xs text-red-600">
                    {errors.verified}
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
