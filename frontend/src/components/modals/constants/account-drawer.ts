import { APP_ROUTES } from "@/lib/constants/routes";
import { formatCurrency } from "@/utils/format-currency";

export type CoolClubTierKey = "bronze" | "silver" | "gold" | "platinum";

export interface TierMeta {
  key: CoolClubTierKey;
  label: string;
  badgeColor: string;
  borderColor: string;
  minSpend: number;
  nextTierKey: CoolClubTierKey | null;
}

export const COOLCLUB_TIERS: Record<CoolClubTierKey, TierMeta> = {
  bronze: {
    key: "bronze",
    label: "MỚI",
    badgeColor: "#273ccd",
    borderColor: "#273ccd",
    minSpend: 0,
    nextTierKey: "silver",
  },
  silver: {
    key: "silver",
    label: "BẠC",
    badgeColor: "#6b7280",
    borderColor: "#9ca3af",
    minSpend: 500_000,
    nextTierKey: "gold",
  },
  gold: {
    key: "gold",
    label: "VÀNG",
    badgeColor: "#b4833e",
    borderColor: "#c89d54",
    minSpend: 1_500_000,
    nextTierKey: "platinum",
  },
  platinum: {
    key: "platinum",
    label: "BẠCH KIM",
    badgeColor: "#18181b",
    borderColor: "#27272a",
    minSpend: 3_000_000,
    nextTierKey: null,
  },
};

export const TIER_MILESTONES: CoolClubTierKey[] = [
  "bronze",
  "silver",
  "gold",
  "platinum",
];

export interface TierProgress {
  currentTier: TierMeta;
  nextTier: TierMeta | null;
  remainingSpendFormatted: string | null;
  progressPercent: number;
}

export function formatCoolCashAmount(amount?: number | null): string {
  return `${Math.max(0, Number(amount ?? 0)).toLocaleString("vi-VN")} ${ACCOUNT_DRAWER_CONFIG.coolcash.unit}`;
}

export function formatMembershipReviewNote(
  reviewedAt: string,
  nextReviewAt: string
): string {
  return `${ACCOUNT_DRAWER_CONFIG.tierProgress.reviewPrefix} ${reviewedAt}, ${ACCOUNT_DRAWER_CONFIG.tierProgress.nextReviewPrefix} ${nextReviewAt}`;
}

function formatViDate(date: Date): string {
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  return `${day}/${month}/${date.getFullYear()}`;
}

export function getMembershipReviewNote(referenceDate = new Date()): string {
  const quarter = Math.floor(referenceDate.getMonth() / 3);
  const currentReviewDate = new Date(
    referenceDate.getFullYear(),
    quarter * 3,
    1
  );
  const nextReviewDate = new Date(
    referenceDate.getFullYear(),
    (quarter + 1) * 3,
    1
  );
  return formatMembershipReviewNote(
    formatViDate(currentReviewDate),
    formatViDate(nextReviewDate)
  );
}

export function calculateTierProgress(
  tier?: string | null,
  totalSpent?: number | null
): TierProgress {
  const normalized = (tier ?? "bronze").toLowerCase() as CoolClubTierKey;
  const currentTier = COOLCLUB_TIERS[normalized] ?? COOLCLUB_TIERS.bronze;
  const nextTier = currentTier.nextTierKey
    ? COOLCLUB_TIERS[currentTier.nextTierKey]
    : null;

  if (!nextTier) {
    return {
      currentTier,
      nextTier: null,
      remainingSpendFormatted: null,
      progressPercent: 100,
    };
  }

  const maxThreshold = COOLCLUB_TIERS.platinum.minSpend;
  const spent = Math.max(0, Number(totalSpent ?? currentTier.minSpend));
  const remaining = Math.max(0, nextTier.minSpend - spent);
  const milestoneIndex = TIER_MILESTONES.indexOf(currentTier.key);
  const basePercent = Math.round(
    (milestoneIndex / (TIER_MILESTONES.length - 1)) * 100
  );
  const calculatedPercent =
    maxThreshold > 0 ? Math.round((spent / maxThreshold) * 100) : 0;

  return {
    currentTier,
    nextTier,
    remainingSpendFormatted: formatCurrency(remaining),
    progressPercent: Math.min(
      100,
      Math.max(basePercent || 4, calculatedPercent)
    ),
  };
}

export type AccountDrawerIconId =
  "account" | "orders" | "vouchers" | "addresses" | "reviews" | "policies";

export interface AccountDrawerNavItem {
  id: AccountDrawerIconId;
  label: string;
  href: string;
}

export const ACCOUNT_DRAWER_CONFIG = {
  greetingPrefix: "Hi,",
  fallbackDisplayName: "Thành viên CoolClub",
  closeAriaLabel: "Đóng bảng tài khoản",
  navAriaLabel: "Menu tài khoản",
  lookback: {
    eyebrow: "LOOKBACK",
    getYear: (date = new Date()) => String(date.getFullYear()),
    href: APP_ROUTES.profileTab("coolcash"),
  },
  tierProgress: {
    spendMoreLabel: "Chi tiêu thêm",
    toUpgradeLabel: "để lên hạng",
    highestTierPrefix: "Bạn đang ở hạng thành viên cao nhất",
    reviewPrefix: "Hạng thành viên được xét lại vào ngày",
    nextReviewPrefix: "ngày xét hạng tiếp theo:",
  },
  coolcash: {
    unit: "CoolCash",
    currentLabel: "Bạn đang có",
    pendingLabel: "Chờ:",
    ctaLabel: "Về CoolClub",
    ctaHref: APP_ROUTES.profileTab("coolcash"),
    tooltip:
      "1 CoolCash = 1đ, được hoàn từ đơn hàng và dùng trừ trực tiếp khi thanh toán.",
  },
  referral: {
    rewardPercent: 10,
    headingPrefix: "Nhận",
    description:
      "giá trị đơn hàng đầu tiên của bạn bè được quy đổi thành CoolCash.",
    primaryCta: "Giới thiệu bạn bè",
    primaryHref: APP_ROUTES.profileTab("referral"),
    secondaryCta: "Tìm hiểu thêm",
    secondaryHref: APP_ROUTES.profileTab("referral"),
  },
  menuItems: [
    {
      id: "account",
      label: "Thông tin tài khoản",
      href: APP_ROUTES.profile,
    },
    {
      id: "orders",
      label: "Lịch sử đơn hàng",
      href: APP_ROUTES.profileTab("orders"),
    },
    {
      id: "vouchers",
      label: "Ví Voucher",
      href: APP_ROUTES.profileTab("vouchers"),
    },
    {
      id: "addresses",
      label: "Sổ địa chỉ",
      href: APP_ROUTES.profileTab("addresses"),
    },
    {
      id: "reviews",
      label: "Đánh giá và phản hồi",
      href: APP_ROUTES.profileTab("reviews"),
    },
    {
      id: "policies",
      label: "Chính sách & Câu hỏi thường gặp",
      href: APP_ROUTES.profileTab("policies"),
    },
  ] satisfies AccountDrawerNavItem[],
  logoutLabel: "Đăng xuất",
} as const;
