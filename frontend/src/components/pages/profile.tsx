"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "react-toastify";
import { extractApiErrorMessage } from "@/api/axios";
import {
  ArrowUpToLine,
  Check,
  ChevronDown,
  Copy,
  Headset,
  Percent,
  Power,
  ShoppingBag,
  Star,
  X,
} from "lucide-react";
import { CoolClubCrownBadge } from "@/components/modals/account-drawer";
import { AuthModal } from "@/components/modals/auth-modal";
import { ProfileModalDialog } from "@/components/modals/profile-modal";
import {
  ACCOUNT_DRAWER_CONFIG,
  COOLCLUB_TIERS,
  TIER_MILESTONES,
  calculateTierProgress,
  getMembershipReviewNote,
} from "@/components/modals/constants/account-drawer";
import { formatCoolCashAmount } from "@/utils/format-membership";
import { AccountUpdateForm } from "@/components/section/account-update-form";
import { LoginUpdateForm } from "@/components/section/login-update-form";
import { SidebarItemIcon } from "@/components/section/sidebar-item-icon";
import { APP_ROUTES } from "@/lib/constants/routes";
import { cn } from "@/lib/utils";
import { useAuthStore, type AuthUser } from "@/stores/auth.store";
import {
  PROFILE_FAQ_ITEMS,
  PROFILE_PAGE_CONFIG,
  PROFILE_SIDEBAR_ITEMS,
  PROFILE_TAB_IDS,
  buildReferralCode,
  formatGenderLabel,
  formatReferralDescription,
  formatReferralHeadline,
  type ProfileTabId,
} from "./constants/profile";

export function ProfilePage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { user, isAuthenticated, isHydrated, updateProfile, logout } =
    useAuthStore();

  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [editAccountOpen, setEditAccountOpen] = useState(false);
  const [editLoginOpen, setEditLoginOpen] = useState(false);
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [copiedCode, setCopiedCode] = useState(false);

  const rawTab = searchParams.get("tab") as ProfileTabId | null;
  const activeTab: ProfileTabId =
    rawTab && PROFILE_TAB_IDS.has(rawTab) ? rawTab : "info";

  const { common, infoTab, modals, notices, tabs, unauthenticated } =
    PROFILE_PAGE_CONFIG;

  const selectTab = (tab: ProfileTabId) => {
    setNotice(null);
    router.push(APP_ROUTES.profileTab(tab), { scroll: false });
  };

  const handleLogout = async () => {
    await logout();
    router.push(APP_ROUTES.home);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleUpdateProfile = async (payload: Partial<AuthUser>) => {
    try {
      await updateProfile(payload);
      setEditAccountOpen(false);
      setNotice(notices.accountUpdated);
      toast.success(notices.accountUpdated);
    } catch (error) {
      toast.error(extractApiErrorMessage(error, notices.updateFailed));
    }
  };

  const handleLoginSave = async (patch: Partial<AuthUser>) => {
    try {
      await updateProfile(patch);
      setEditLoginOpen(false);
      setNotice(notices.loginUpdated);
      toast.success(notices.loginUpdated);
    } catch (error) {
      toast.error(extractApiErrorMessage(error, notices.updateFailed));
    }
  };

  if (!isHydrated) {
    return (
      <div className="min-h-[70svh] w-full bg-[#f2f2f2]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 py-8 sm:px-6 lg:grid-cols-[270px_1fr] lg:px-8 lg:py-10">
          <div className="space-y-2.5">
            {PROFILE_SIDEBAR_ITEMS.map((item) => (
              <div
                key={item.id}
                className="h-12 animate-pulse rounded-xl bg-white/80"
              />
            ))}
          </div>
          <div className="h-130 animate-pulse rounded-2xl bg-white p-8" />
        </div>
      </div>
    );
  }

  if (!isAuthenticated || !user) {
    return (
      <div className="flex min-h-[70svh] w-full items-center justify-center bg-[#f2f2f2] px-4 py-16">
        <div className="w-full max-w-md rounded-2xl bg-white p-8 text-center shadow-xs">
          <h1 className="text-2xl font-bold text-zinc-950">
            {unauthenticated.title}
          </h1>
          <p className="mt-2 text-sm/relaxed text-zinc-600">
            {unauthenticated.description}
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <button
              type="button"
              onClick={() => setAuthModalOpen(true)}
              className="cursor-pointer rounded-full bg-black px-7 py-3 text-xs font-bold tracking-wider text-white uppercase transition-colors hover:bg-zinc-800"
            >
              {unauthenticated.loginCta}
            </button>
            <Link
              href={unauthenticated.homeHref}
              className="rounded-full border border-zinc-300 px-7 py-3 text-xs font-bold tracking-wider text-zinc-800 uppercase transition-colors hover:bg-zinc-100"
            >
              {unauthenticated.homeCta}
            </Link>
          </div>
        </div>
        <AuthModal
          open={authModalOpen}
          onClose={() => setAuthModalOpen(false)}
        />
      </div>
    );
  }

  const tierProgress = calculateTierProgress(
    user.coolclubTier,
    user.totalSpent
  );
  const { currentTier, nextTier, remainingSpendFormatted } = tierProgress;
  const formattedCoolCash = formatCoolCashAmount(user.coolcashBalance);
  const formattedPendingCoolCash = formatCoolCashAmount(user.coolcashPending);
  const reviewNote = getMembershipReviewNote();
  const referralCode = buildReferralCode(user.username, user.id);
  const rewardPercent = ACCOUNT_DRAWER_CONFIG.referral.rewardPercent;

  const accountRows = [
    {
      label: infoTab.fields.fullName,
      value: user.fullName || common.emptyText,
    },
    {
      label: infoTab.fields.phone,
      value: user.phone || common.emptyText,
    },
    {
      label: infoTab.fields.gender,
      value: formatGenderLabel(user.gender),
    },
    {
      label: infoTab.fields.birthday,
      value: user.birthday || infoTab.birthdayPrompt,
    },
    {
      label: infoTab.fields.height,
      value: user.height
        ? `${user.height} ${common.heightUnit}`
        : common.emptyText,
    },
    {
      label: infoTab.fields.weight,
      value: user.weight
        ? `${user.weight} ${common.weightUnit}`
        : common.emptyText,
    },
  ];

  const copyReferralCode = async () => {
    try {
      await navigator.clipboard.writeText(referralCode);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), tabs.referral.copyTimeoutMs);
    } catch {
      setCopiedCode(false);
    }
  };

  return (
    <div className="flex flex-1 flex-col bg-[#f2f2f2] text-zinc-900">
      <div className="mx-auto w-full max-w-7xl flex-1 px-4 py-7 sm:px-6 lg:px-8 lg:py-10">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[270px_1fr] lg:items-start lg:gap-8">
          {/* Left Sidebar Navigation */}
          <aside aria-label={PROFILE_PAGE_CONFIG.navAriaLabel}>
            <nav className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:gap-1.5 lg:overflow-visible lg:pb-0">
              {PROFILE_SIDEBAR_ITEMS.map((item) => {
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => selectTab(item.id)}
                    className={cn(
                      "flex shrink-0 cursor-pointer items-center gap-3.5 rounded-xl px-4 py-3 text-left text-sm transition-colors lg:w-full",
                      isActive
                        ? "bg-black font-semibold text-white shadow-xs"
                        : "font-medium text-zinc-800 hover:bg-white/80"
                    )}
                  >
                    <SidebarItemIcon item={item} active={isActive} />
                    <span className="whitespace-nowrap lg:whitespace-normal">
                      {item.label}
                    </span>
                  </button>
                );
              })}

              <button
                type="button"
                onClick={handleLogout}
                className="flex shrink-0 cursor-pointer items-center gap-3.5 rounded-xl px-4 py-3 text-left text-sm font-medium text-red-600 transition-colors hover:bg-red-50/80 lg:mt-1 lg:w-full"
              >
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-linear-to-b from-[#ff7676] via-[#ef4444] to-[#c81e1e] text-white shadow-xs">
                  <Power className="size-4 stroke-[2.25]" />
                </span>
                <span className="whitespace-nowrap">{common.logoutLabel}</span>
              </button>
            </nav>
          </aside>

          {/* Right Main White Card */}
          <section className="rounded-2xl bg-white p-6 shadow-[0_1px_3px_rgba(0,0,0,0.04)] sm:p-9 lg:px-12 lg:py-10">
            {notice && (
              <div className="mb-6 flex items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800">
                <span>{notice}</span>
                <button
                  type="button"
                  onClick={() => setNotice(null)}
                  aria-label={common.closeNoticeAriaLabel}
                  className="cursor-pointer text-emerald-600 hover:text-emerald-900"
                >
                  <X className="size-4" />
                </button>
              </div>
            )}

            {/* Account Info Tab */}
            {activeTab === "info" && (
              <div>
                <div>
                  <h1 className="text-2xl font-bold tracking-tight text-zinc-950 sm:text-[26px]">
                    {infoTab.accountHeading}
                  </h1>

                  <dl className="mt-7 space-y-5 text-[15px]">
                    {accountRows.map((row) => (
                      <div
                        key={row.label}
                        className="grid grid-cols-1 gap-1 sm:grid-cols-[210px_1fr] sm:items-center"
                      >
                        <dt className="text-zinc-500">{row.label}</dt>
                        <dd className="font-medium text-zinc-950">
                          {row.value}
                        </dd>
                      </div>
                    ))}
                  </dl>

                  <div className="mt-7">
                    <button
                      type="button"
                      onClick={() => setEditAccountOpen(true)}
                      className="inline-flex h-12 min-w-58.75 cursor-pointer items-center justify-center rounded-full border border-zinc-800 px-10 text-xs font-bold tracking-wider text-zinc-950 uppercase transition-colors hover:bg-zinc-950 hover:text-white"
                    >
                      {common.updateBtn}
                    </button>
                  </div>
                </div>

                {/* Login Credentials Section */}
                <div className="mt-11">
                  <h2 className="text-2xl font-bold tracking-tight text-zinc-950 sm:text-[26px]">
                    {infoTab.loginHeading}
                  </h2>

                  <dl className="mt-7 space-y-5 text-[15px]">
                    {user.username && (
                      <div className="grid grid-cols-1 gap-1 sm:grid-cols-[210px_1fr] sm:items-center">
                        <dt className="text-zinc-500">
                          {infoTab.fields.username}
                        </dt>
                        <dd className="font-medium text-zinc-950">
                          {user.username}
                        </dd>
                      </div>
                    )}

                    <div className="grid grid-cols-1 gap-1 sm:grid-cols-[210px_1fr] sm:items-center">
                      <dt className="text-zinc-500">{infoTab.fields.email}</dt>
                      <dd className="font-medium text-zinc-950">
                        {user.email || common.emptyText}
                      </dd>
                    </div>

                    <div className="grid grid-cols-1 gap-1 sm:grid-cols-[210px_1fr] sm:items-center">
                      <dt className="text-zinc-500">
                        {infoTab.fields.password}
                      </dt>
                      <dd className="font-bold tracking-[0.18em] text-zinc-950">
                        {common.passwordMask}
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-7">
                    <button
                      type="button"
                      onClick={() => setEditLoginOpen(true)}
                      className="inline-flex h-12 min-w-58.75 cursor-pointer items-center justify-center rounded-full border border-zinc-800 px-10 text-xs font-bold tracking-wider text-zinc-950 uppercase transition-colors hover:bg-zinc-950 hover:text-white"
                    >
                      {common.updateBtn}
                    </button>
                  </div>
                </div>

                {/* Advanced Section */}
                <div className="mt-11">
                  <h2 className="text-2xl font-bold tracking-tight text-zinc-950 sm:text-[26px]">
                    {infoTab.advancedHeading}
                  </h2>

                  <div className="mt-6">
                    <button
                      type="button"
                      onClick={() => setDeleteConfirmOpen(true)}
                      className="inline-flex h-12 min-w-58.75 cursor-pointer items-center justify-center rounded-full border border-red-500 px-10 text-xs font-bold tracking-wider text-red-500 uppercase transition-colors hover:bg-red-500 hover:text-white"
                    >
                      {infoTab.deleteAccountBtn}
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Referral Tab */}
            {activeTab === "referral" && (
              <div className="space-y-6">
                <h1 className="text-2xl font-bold text-zinc-950">
                  {tabs.referral.title}
                </h1>
                <div className="rounded-2xl bg-linear-to-br from-[#2036d1] via-[#2a43e7] to-[#3a56f7] p-6 text-white sm:p-8">
                  <p className="text-xs font-semibold tracking-wider text-white/80 uppercase">
                    {tabs.referral.badge}
                  </p>
                  <h2 className="mt-1 text-2xl font-extrabold sm:text-3xl">
                    {formatReferralHeadline(rewardPercent)}
                  </h2>
                  <p className="mt-2 max-w-xl text-sm/relaxed text-white/90">
                    {formatReferralDescription(rewardPercent)}
                  </p>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <div className="rounded-full bg-white/15 px-5 py-2.5 font-mono text-sm font-bold tracking-wider text-white ring-1 ring-white/30">
                      {referralCode}
                    </div>
                    <button
                      type="button"
                      onClick={copyReferralCode}
                      className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-bold text-zinc-950 transition-colors hover:bg-zinc-100"
                    >
                      {copiedCode ? (
                        <>
                          <Check className="size-4 text-emerald-600" />
                          {tabs.referral.copiedLabel}
                        </>
                      ) : (
                        <>
                          <Copy className="size-4" />
                          {tabs.referral.copyLabel}
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Companion Tab */}
            {activeTab === "companion" && (
              <div className="space-y-4">
                <h1 className="text-2xl font-bold text-zinc-950">
                  {tabs.companion.title}
                </h1>
                <p className="text-sm text-zinc-600">
                  {tabs.companion.description}
                </p>
                <div className="rounded-xl border border-dashed border-zinc-300 bg-zinc-50 p-8 text-center">
                  <p className="text-sm font-medium text-zinc-700">
                    {tabs.companion.emptyTitle}
                  </p>
                </div>
              </div>
            )}

            {/* Orders Tab */}
            {activeTab === "orders" && (
              <div className="space-y-5">
                <h1 className="text-2xl font-bold text-zinc-950">
                  {tabs.orders.title}
                </h1>
                <div className="rounded-xl border border-dashed border-zinc-300 bg-zinc-50 px-6 py-12 text-center">
                  <ShoppingBag className="mx-auto size-10 text-zinc-400" />
                  <p className="mt-3 text-sm font-semibold text-zinc-800">
                    {tabs.orders.emptyTitle}
                  </p>
                  <p className="mt-1 text-xs text-zinc-500">
                    {tabs.orders.emptyDescription}
                  </p>
                  <Link
                    href={tabs.orders.shopHref}
                    className="mt-5 inline-flex rounded-full bg-black px-6 py-2.5 text-xs font-bold tracking-wider text-white uppercase transition-colors hover:bg-zinc-800"
                  >
                    {tabs.orders.shopCta}
                  </Link>
                </div>
              </div>
            )}

            {/* CoolCash History Tab */}
            {activeTab === "coolcash" && (
              <div className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <h1 className="text-2xl font-bold text-zinc-950">
                    {tabs.coolcash.title}
                  </h1>
                  <div className="inline-flex items-center gap-2 rounded-full bg-[#eef2ff] px-4 py-1.5 text-xs font-extrabold text-[#273ccd]">
                    <span>
                      {tabs.coolcash.tierBadgePrefix} {currentTier.label}
                    </span>
                    <CoolClubCrownBadge
                      color={currentTier.borderColor}
                      size="sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="rounded-xl bg-[#f5f5f5] p-5">
                    <p className="text-xs text-zinc-500">
                      {tabs.coolcash.availableBalanceLabel}
                    </p>
                    <p className="mt-1.5 text-2xl font-extrabold text-[#273ccd]">
                      {formattedCoolCash}
                    </p>
                    <p className="mt-1 text-xs text-zinc-500">
                      {tabs.coolcash.pendingActivationPrefix}{" "}
                      {formattedPendingCoolCash}
                    </p>
                  </div>

                  <div className="rounded-xl bg-[#f5f5f5] p-5">
                    <p className="text-xs text-zinc-500">
                      {tabs.coolcash.upgradeProgressLabel}
                    </p>
                    {nextTier && remainingSpendFormatted ? (
                      <p className="mt-1.5 text-sm font-semibold text-zinc-900">
                        {tabs.coolcash.spendMoreLabel}{" "}
                        <span className="font-extrabold text-[#273ccd]">
                          {remainingSpendFormatted}
                        </span>{" "}
                        {tabs.coolcash.toUpgradeLabel} {nextTier.label}
                      </p>
                    ) : (
                      <p className="mt-1.5 text-sm font-semibold text-zinc-900">
                        {tabs.coolcash.highestTierLabel} {currentTier.label}
                      </p>
                    )}
                    <div className="mt-3 flex items-center justify-between">
                      {TIER_MILESTONES.map((milestoneKey) => (
                        <CoolClubCrownBadge
                          key={milestoneKey}
                          color={COOLCLUB_TIERS[milestoneKey].borderColor}
                          size="sm"
                        />
                      ))}
                    </div>
                  </div>
                </div>

                <p className="text-xs text-zinc-500 italic">{reviewNote}</p>
              </div>
            )}

            {/* Vouchers Tab */}
            {activeTab === "vouchers" && (
              <div className="space-y-4">
                <h1 className="text-2xl font-bold text-zinc-950">
                  {tabs.vouchers.title}
                </h1>
                <div className="rounded-xl border border-dashed border-zinc-300 bg-zinc-50 px-6 py-10 text-center">
                  <Percent className="mx-auto size-9 text-zinc-400" />
                  <p className="mt-3 text-sm font-semibold text-zinc-800">
                    {tabs.vouchers.emptyTitle}
                  </p>
                  <p className="mt-1 text-xs text-zinc-500">
                    {tabs.vouchers.emptyDescription}
                  </p>
                </div>
              </div>
            )}

            {/* Addresses Tab */}
            {activeTab === "addresses" && (
              <div className="space-y-4">
                <h1 className="text-2xl font-bold text-zinc-950">
                  {tabs.addresses.title}
                </h1>
                <div className="rounded-xl border border-dashed border-zinc-300 bg-zinc-50 px-6 py-10 text-center">
                  <p className="text-sm font-semibold text-zinc-800">
                    {tabs.addresses.emptyTitle}
                  </p>
                  <p className="mt-1 text-xs text-zinc-500">
                    {tabs.addresses.emptyDescription}
                  </p>
                </div>
              </div>
            )}

            {/* Reviews Tab */}
            {activeTab === "reviews" && (
              <div className="space-y-4">
                <h1 className="text-2xl font-bold text-zinc-950">
                  {tabs.reviews.title}
                </h1>
                <div className="rounded-xl border border-dashed border-zinc-300 bg-zinc-50 px-6 py-10 text-center">
                  <Star className="mx-auto size-9 text-zinc-400" />
                  <p className="mt-3 text-sm font-semibold text-zinc-800">
                    {tabs.reviews.emptyTitle}
                  </p>
                  <p className="mt-1 text-xs text-zinc-500">
                    {tabs.reviews.emptyDescription}
                  </p>
                </div>
              </div>
            )}

            {/* Policies & FAQ Tab */}
            {activeTab === "policies" && (
              <div className="space-y-5">
                <h1 className="text-2xl font-bold text-zinc-950">
                  {tabs.policies.title}
                </h1>
                <div className="divide-y divide-zinc-200 rounded-xl border border-zinc-200">
                  {PROFILE_FAQ_ITEMS.map((faq, idx) => (
                    <details
                      key={faq.question}
                      name="profile-faq"
                      open={idx === 0}
                      className="group p-5"
                    >
                      <summary className="flex cursor-pointer list-none items-center justify-between text-sm font-semibold text-zinc-900">
                        <span>{faq.question}</span>
                        <ChevronDown className="size-4 shrink-0 text-zinc-500 transition-transform group-open:rotate-180" />
                      </summary>
                      <p className="mt-3 text-sm/relaxed text-zinc-600">
                        {faq.answer}
                      </p>
                    </details>
                  ))}
                </div>
              </div>
            )}
          </section>
        </div>
      </div>

      {/* Bottom Back-To-Top Strip */}
      <div className="border-t border-zinc-200 bg-white py-3.5 text-center">
        <button
          type="button"
          onClick={scrollToTop}
          className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-bold tracking-wider text-zinc-950 uppercase transition-colors hover:text-[#273ccd]"
        >
          <span>{common.backToTopLabel}</span>
          <ArrowUpToLine className="size-3.5 stroke-[2.5]" />
        </button>
      </div>

      {/* Floating Support Button */}
      <a
        href={common.supportHref}
        aria-label={common.supportAriaLabel}
        className="fixed bottom-5 left-5 z-30 flex size-14 flex-col items-center justify-center rounded-full border border-blue-100 bg-white text-[#273ccd] shadow-lg transition-transform hover:scale-105"
      >
        <Headset className="size-5" />
        <span className="mt-0.5 text-[9px] font-extrabold tracking-tight uppercase">
          {common.supportLabel}
        </span>
      </a>

      {/* Modal: Update Account Info */}
      <ProfileModalDialog
        open={editAccountOpen}
        title={modals.editAccount.title}
        onClose={() => setEditAccountOpen(false)}
      >
        <AccountUpdateForm
          user={user}
          onSave={handleUpdateProfile}
          onCancel={() => setEditAccountOpen(false)}
        />
      </ProfileModalDialog>

      {/* Modal: Update Login Credentials */}
      <ProfileModalDialog
        open={editLoginOpen}
        title={modals.editLogin.title}
        onClose={() => setEditLoginOpen(false)}
      >
        <LoginUpdateForm
          user={user}
          onSave={handleLoginSave}
          onCancel={() => setEditLoginOpen(false)}
        />
      </ProfileModalDialog>

      {/* Modal: Confirm Account Deletion */}
      <ProfileModalDialog
        open={deleteConfirmOpen}
        title={modals.deleteAccount.title}
        onClose={() => setDeleteConfirmOpen(false)}
      >
        <div className="space-y-5">
          <p className="text-sm/relaxed text-zinc-600">
            {modals.deleteAccount.descriptionPrefix}{" "}
            <strong className="text-zinc-900">{formattedCoolCash}</strong>{" "}
            {modals.deleteAccount.descriptionSuffix}
          </p>

          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setDeleteConfirmOpen(false)}
              className="h-11 cursor-pointer rounded-full border border-zinc-300 px-6 text-xs font-bold tracking-wider text-zinc-700 uppercase hover:bg-zinc-100"
            >
              {modals.deleteAccount.keepBtn}
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="h-11 cursor-pointer rounded-full bg-red-600 px-7 text-xs font-bold tracking-wider text-white uppercase hover:bg-red-700"
            >
              {modals.deleteAccount.confirmBtn}
            </button>
          </div>
        </div>
      </ProfileModalDialog>
    </div>
  );
}
