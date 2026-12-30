"use client";

import { useEffect, useId, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowDownToLine,
  ArrowRight,
  ChevronDown,
  CircleHelp,
  FileText,
  Info,
  Percent,
  Power,
  Star,
  X,
} from "lucide-react";
import { APP_ROUTES } from "@/lib/constants/routes";
import { useAuthStore } from "@/stores/auth.store";
import { formatCoolCashAmount } from "@/utils/format-membership";
import {
  ACCOUNT_DRAWER_CONFIG,
  COOLCLUB_TIERS,
  TIER_MILESTONES,
  calculateTierProgress,
  getMembershipReviewNote,
  type AccountDrawerIconId,
} from "./constants/account-drawer";

interface AccountDrawerProps {
  open: boolean;
  onClose: () => void;
}

export function CoolClubCrownBadge({
  color,
  size = "md",
}: {
  color: string;
  size?: "sm" | "md";
}) {
  const dimension = size === "sm" ? "size-4.5" : "size-5.5";
  return (
    <span
      className={`inline-flex ${dimension} shrink-0 items-center justify-center rounded-[7px] border-[1.75px] bg-white`}
      style={{ borderColor: color, color }}
      aria-hidden
    >
      <svg
        viewBox="0 0 16 16"
        className={size === "sm" ? "size-2.5" : "size-3"}
        fill="currentColor"
      >
        <path d="M2.2 11.8h11.6l.7-6.3-3.6 2.3L8 4.2 5.1 7.8 1.5 5.5l.7 6.3Zm.4 1.4a.6.6 0 0 0 0 1.2h10.8a.6.6 0 0 0 0-1.2H2.6Z" />
      </svg>
    </span>
  );
}

function CoolCashCoinIcon() {
  return (
    <span
      className="inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-[#273ccd] text-white"
      aria-hidden
    >
      <svg
        viewBox="0 0 20 20"
        className="size-3.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <circle cx="8" cy="8" r="3.5" />
        <circle cx="12" cy="12" r="3.5" />
      </svg>
    </span>
  );
}

function DrawerMenuIcon({ id }: { id: AccountDrawerIconId }) {
  switch (id) {
    case "account":
      return (
        <span className="relative flex size-8 shrink-0 items-center justify-center rounded-full bg-black text-white">
          <ChevronDown className="size-4 stroke-[2.5]" />
        </span>
      );
    case "orders":
      return (
        <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-black text-white">
          <FileText className="size-4" />
        </span>
      );
    case "vouchers":
      return (
        <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-black text-white">
          <Percent className="size-4 stroke-[2.5]" />
        </span>
      );
    case "addresses":
      return (
        <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-black text-white">
          <ArrowDownToLine className="size-4 stroke-[2.25]" />
        </span>
      );
    case "reviews":
      return (
        <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-black text-white">
          <Star className="size-4" />
        </span>
      );
    case "policies":
      return (
        <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-black text-white">
          <CircleHelp className="size-4" />
        </span>
      );
  }
}

function ReferralIllustration() {
  return (
    <svg
      viewBox="0 0 150 120"
      className="pointer-events-none absolute -right-1 bottom-2 h-28 w-36 select-none"
      fill="none"
      aria-hidden
    >
      <path
        d="M110 22c-7-8-20-6-25 4-5-10-18-12-25-4-8 9-6 23 5 33l20 18 20-18c11-10 13-24 5-33Z"
        fill="url(#heartGrad)"
        opacity="0.55"
      />
      <g transform="rotate(14 82 48)">
        <rect
          x="56"
          y="28"
          width="48"
          height="32"
          rx="6"
          fill="#5c7cfa"
          opacity="0.5"
        />
        <rect
          x="63"
          y="36"
          width="24"
          height="4"
          rx="2"
          fill="#dbe4ff"
          opacity="0.7"
        />
        <rect
          x="63"
          y="44"
          width="32"
          height="4"
          rx="2"
          fill="#dbe4ff"
          opacity="0.45"
        />
      </g>
      <g transform="rotate(16 104 78)">
        <rect
          x="80"
          y="58"
          width="46"
          height="34"
          rx="6"
          fill="#4c6ef5"
          stroke="#748ffc"
          strokeWidth="1"
        />
        <circle cx="94" cy="71" r="5" fill="#ff922b" />
        <path d="M86 84c1.5-4.5 14.5-4.5 16 0" fill="#ff922b" />
        <rect x="104" y="69" width="15" height="3.5" rx="1.75" fill="#bac8ff" />
        <rect x="104" y="76" width="11" height="3.5" rx="1.75" fill="#91a7ff" />
      </g>
      <path
        d="M52 33h6M55 30v6"
        stroke="#ffd43b"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <rect
        x="118"
        y="92"
        width="22"
        height="5"
        rx="2.5"
        transform="rotate(22 118 92)"
        fill="#ffd43b"
      />
      <defs>
        <linearGradient
          id="heartGrad"
          x1="60"
          y1="14"
          x2="130"
          y2="75"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#91a7ff" />
          <stop offset="1" stopColor="#364fc7" stopOpacity="0.2" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function AccountDrawer({ open, onClose }: AccountDrawerProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const headingId = useId();
  const router = useRouter();
  const { user, logout } = useAuthStore();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [open]);

  const handleBackdropClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    const dialog = dialogRef.current;
    if (!dialog || e.target !== dialog) return;

    const rect = dialog.getBoundingClientRect();
    const clickedInsideBox =
      rect.top <= e.clientY &&
      e.clientY <= rect.top + rect.height &&
      rect.left <= e.clientX &&
      e.clientX <= rect.left + rect.width;

    if (!clickedInsideBox) {
      onClose();
    }
  };

  const handleLogout = async () => {
    await logout();
    onClose();
    router.push(APP_ROUTES.home);
  };

  if (!user) return null;

  const displayName =
    user.fullName || user.username || ACCOUNT_DRAWER_CONFIG.fallbackDisplayName;
  const tierProgress = calculateTierProgress(
    user.coolclubTier,
    user.totalSpent
  );
  const { currentTier, nextTier, remainingSpendFormatted, progressPercent } =
    tierProgress;
  const formattedCoolCash = formatCoolCashAmount(user.coolcashBalance);
  const formattedPendingCoolCash = formatCoolCashAmount(user.coolcashPending);
  const reviewNote = getMembershipReviewNote();
  const lookbackYear = ACCOUNT_DRAWER_CONFIG.lookback.getYear();

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={headingId}
      onClose={onClose}
      onClick={handleBackdropClick}
      {...({ closedby: "any" } as Record<string, unknown>)}
      className="account-drawer-dialog fixed inset-y-0 right-0 left-auto m-0 h-svh max-h-svh w-[min(410px,92dvw)] max-w-none overflow-hidden border-0 bg-white p-0 text-zinc-900 shadow-2xl"
    >
      <div className="flex h-full flex-col bg-white">
        {/* Sticky Header */}
        <div className="sticky top-0 z-20 flex items-start justify-between border-b border-zinc-100 bg-white px-6 pt-5 pb-3.5">
          <div>
            <h2
              id={headingId}
              className="text-[22px] leading-tight font-bold tracking-tight text-zinc-950"
            >
              {ACCOUNT_DRAWER_CONFIG.greetingPrefix} {displayName}
            </h2>
            <div className="mt-1.5 inline-flex items-center gap-1.5">
              <span
                className="text-xs font-extrabold tracking-wide uppercase"
                style={{ color: currentTier.badgeColor }}
              >
                {currentTier.label}
              </span>
              <CoolClubCrownBadge color={currentTier.borderColor} size="md" />
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={ACCOUNT_DRAWER_CONFIG.closeAriaLabel}
            className="cursor-pointer rounded-full p-1.5 text-zinc-400 transition-colors hover:bg-zinc-100 hover:text-zinc-800"
          >
            <X className="size-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 space-y-4 overflow-y-auto overscroll-contain px-5 pt-3.5 pb-8">
          {/* Lookback Banner */}
          <Link
            href={ACCOUNT_DRAWER_CONFIG.lookback.href}
            onClick={onClose}
            className="group relative flex items-center justify-between overflow-hidden rounded-2xl bg-linear-to-r from-[#071528] via-[#122e56] to-[#081933] px-5 py-4 text-white shadow-xs"
          >
            <div
              className="pointer-events-none absolute -top-8 left-12 size-28 rounded-full bg-[#b8f95b]/20 blur-2xl"
              aria-hidden
            />
            <div
              className="pointer-events-none absolute -right-6 -bottom-10 size-28 rounded-full bg-blue-500/25 blur-2xl"
              aria-hidden
            />

            <div className="relative z-10 flex items-center gap-3.5">
              <svg
                viewBox="0 0 44 38"
                className="h-10 w-11 shrink-0 drop-shadow-[0_0_8px_rgba(181,245,110,0.55)]"
                fill="none"
                aria-hidden
              >
                <path
                  d="M17 2h9l-4.5 12H36l-4 8H18.5L14 36H5l4.5-14H2l4-8h15L17 2Z"
                  fill="url(#lookbackStar)"
                  stroke="#e9ffbe"
                  strokeWidth="1.2"
                />
                <defs>
                  <linearGradient
                    id="lookbackStar"
                    x1="4"
                    y1="2"
                    x2="34"
                    y2="36"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop stopColor="#d8ff7a" />
                    <stop offset="0.55" stopColor="#7cf29c" />
                    <stop offset="1" stopColor="#3b82f6" />
                  </linearGradient>
                </defs>
              </svg>

              <div>
                <p className="text-[11px] font-medium tracking-[0.22em] text-white/85 uppercase">
                  {ACCOUNT_DRAWER_CONFIG.lookback.eyebrow}
                </p>
                <p className="mt-0.5 bg-linear-to-r from-white via-white to-[#c8fb6e] bg-clip-text text-3xl leading-none font-extrabold tracking-tight text-transparent">
                  {lookbackYear}
                </p>
              </div>
            </div>

            <span className="relative z-10 inline-flex h-9 w-13 items-center justify-center rounded-full border border-white/60 text-white transition-transform group-hover:translate-x-0.5 group-hover:bg-white/10">
              <ArrowRight className="size-4" />
            </span>
          </Link>

          {/* Tier Spend Progress Card */}
          <div className="rounded-xl bg-[#f5f5f5] p-4">
            {nextTier && remainingSpendFormatted ? (
              <div>
                <p className="text-xs text-zinc-600">
                  {ACCOUNT_DRAWER_CONFIG.tierProgress.spendMoreLabel}
                </p>
                <div className="mt-1 flex flex-wrap items-baseline gap-1.5">
                  <span className="text-xl font-extrabold text-[#273ccd]">
                    {remainingSpendFormatted}
                  </span>
                  <span className="text-xs text-zinc-700">
                    {ACCOUNT_DRAWER_CONFIG.tierProgress.toUpgradeLabel}
                  </span>
                  <span className="inline-flex items-center gap-1 self-center">
                    <span className="text-[11px] font-extrabold text-zinc-600 uppercase">
                      {nextTier.label}
                    </span>
                    <CoolClubCrownBadge
                      color={nextTier.borderColor}
                      size="sm"
                    />
                  </span>
                </div>
              </div>
            ) : (
              <p className="text-xs font-semibold text-zinc-800">
                {ACCOUNT_DRAWER_CONFIG.tierProgress.highestTierPrefix}{" "}
                {currentTier.label}
              </p>
            )}

            {/* Milestone Progress Bar */}
            <div className="mt-3.5">
              <div className="relative h-1.5 w-full rounded-full bg-zinc-200">
                <div
                  className="h-full rounded-full bg-[#273ccd] transition-all"
                  style={{ width: `${progressPercent}%` }}
                />
                <span
                  className="absolute top-1/2 size-2.5 -translate-1/2 rounded-full bg-[#273ccd] ring-2 ring-white"
                  style={{
                    left: `${Math.min(Math.max(progressPercent, 3), 97)}%`,
                  }}
                  aria-hidden
                />
              </div>

              <div className="mt-2 flex items-center justify-between">
                {TIER_MILESTONES.map((milestoneKey) => (
                  <CoolClubCrownBadge
                    key={milestoneKey}
                    color={COOLCLUB_TIERS[milestoneKey].borderColor}
                    size="sm"
                  />
                ))}
              </div>
            </div>

            <p className="mt-3 text-[11px] leading-relaxed text-zinc-600 italic">
              {reviewNote}
            </p>
          </div>

          {/* CoolCash Balance */}
          <div className="flex items-start justify-between px-0.5 pt-1">
            <div className="space-y-2">
              <p className="text-xs text-zinc-600">
                {ACCOUNT_DRAWER_CONFIG.coolcash.currentLabel}
              </p>
              <div className="flex items-center gap-2">
                <CoolCashCoinIcon />
                <span className="text-base font-extrabold text-zinc-950">
                  {formattedCoolCash}
                </span>
                <span
                  title={ACCOUNT_DRAWER_CONFIG.coolcash.tooltip}
                  className="cursor-help text-zinc-400"
                >
                  <Info className="size-3.5" />
                </span>
              </div>
              <div>
                <Link
                  href={ACCOUNT_DRAWER_CONFIG.coolcash.ctaHref}
                  onClick={onClose}
                  className="inline-flex items-center gap-1.5 rounded-full bg-black px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-zinc-800"
                >
                  {ACCOUNT_DRAWER_CONFIG.coolcash.ctaLabel}
                  <ArrowRight className="size-3.5" />
                </Link>
              </div>
            </div>

            <div className="pt-0.5 text-right text-xs text-zinc-500">
              <p>{ACCOUNT_DRAWER_CONFIG.coolcash.pendingLabel}</p>
              <p className="mt-0.5 font-medium text-zinc-600">
                {formattedPendingCoolCash}
              </p>
            </div>
          </div>

          {/* Referral Card */}
          <div className="relative overflow-hidden rounded-2xl bg-linear-to-br from-[#2036d1] via-[#2a43e7] to-[#3a56f7] p-5 text-white">
            <ReferralIllustration />

            <div className="relative z-10 max-w-58.75 space-y-1.5">
              <h3 className="text-2xl font-extrabold tracking-tight">
                {ACCOUNT_DRAWER_CONFIG.referral.headingPrefix}{" "}
                {ACCOUNT_DRAWER_CONFIG.referral.rewardPercent}%
              </h3>
              <p className="text-xs/relaxed text-white/90">
                {ACCOUNT_DRAWER_CONFIG.referral.description}
              </p>
            </div>

            <div className="relative z-10 mt-4 flex flex-wrap items-center gap-2.5">
              <Link
                href={ACCOUNT_DRAWER_CONFIG.referral.primaryHref}
                onClick={onClose}
                className="rounded-full bg-white px-4 py-2 text-xs font-bold text-zinc-900 transition-colors hover:bg-zinc-100"
              >
                {ACCOUNT_DRAWER_CONFIG.referral.primaryCta}
              </Link>
              <Link
                href={ACCOUNT_DRAWER_CONFIG.referral.secondaryHref}
                onClick={onClose}
                className="rounded-full border border-white/80 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/10"
              >
                {ACCOUNT_DRAWER_CONFIG.referral.secondaryCta}
              </Link>
            </div>
          </div>

          {/* Navigation Menu List */}
          <nav aria-label={ACCOUNT_DRAWER_CONFIG.navAriaLabel} className="pt-1">
            <ul className="space-y-1">
              {ACCOUNT_DRAWER_CONFIG.menuItems.map((item) => (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    onClick={onClose}
                    className="group flex items-center justify-between rounded-xl px-1.5 py-2.5 text-sm font-medium text-zinc-900 transition-colors hover:bg-zinc-100/80"
                  >
                    <span className="flex items-center gap-3.5">
                      <DrawerMenuIcon id={item.id} />
                      <span>{item.label}</span>
                    </span>
                    <ArrowRight className="size-4 text-zinc-800 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </li>
              ))}

              <li>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="group flex w-full cursor-pointer items-center justify-between rounded-xl px-1.5 py-2.5 text-sm font-medium text-red-600 transition-colors hover:bg-red-50/70"
                >
                  <span className="flex items-center gap-3.5">
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-linear-to-b from-[#ff7676] via-[#ef4444] to-[#c81e1e] text-white shadow-xs">
                      <Power className="size-4 stroke-[2.25]" />
                    </span>
                    <span>{ACCOUNT_DRAWER_CONFIG.logoutLabel}</span>
                  </span>
                  <ArrowRight className="size-4 text-red-500 transition-transform group-hover:translate-x-0.5" />
                </button>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </dialog>
  );
}
