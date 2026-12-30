import { ACCOUNT_DRAWER_CONFIG } from "@/components/modals/constants/account-drawer";

export function formatCoolCashAmount(amount?: number | null): string {
  return `${Math.max(0, Number(amount ?? 0)).toLocaleString("vi-VN")} ${ACCOUNT_DRAWER_CONFIG.coolcash.unit}`;
}

export function formatMembershipReviewNote(
  reviewedAt: string,
  nextReviewAt: string
): string {
  return `${ACCOUNT_DRAWER_CONFIG.tierProgress.reviewPrefix} ${reviewedAt}, ${ACCOUNT_DRAWER_CONFIG.tierProgress.nextReviewPrefix} ${nextReviewAt}`;
}

export function formatViDate(date: Date): string {
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  return `${day}/${month}/${date.getFullYear()}`;
}
