import { FOOTER_TOP } from "@/components/layouts/constants/footer";
import { ACCOUNT_DRAWER_CONFIG } from "@/components/modals/constants/account-drawer";
import { APP_ROUTES } from "@/lib/constants/routes";

export type ProfileTabId =
  | "info"
  | "referral"
  | "companion"
  | "orders"
  | "coolcash"
  | "vouchers"
  | "addresses"
  | "reviews"
  | "policies";

export interface ProfileSidebarItem {
  id: ProfileTabId;
  label: string;
  iconTheme: "black" | "blue" | "light";
}

export const PROFILE_SIDEBAR_ITEMS: ProfileSidebarItem[] = [
  { id: "info", label: "Thông tin tài khoản", iconTheme: "black" },
  { id: "referral", label: "Giới thiệu bạn bè", iconTheme: "blue" },
  { id: "companion", label: "Bạn đồng hành", iconTheme: "light" },
  { id: "orders", label: "Lịch sử đơn hàng", iconTheme: "black" },
  { id: "coolcash", label: "Lịch sử CoolCash", iconTheme: "black" },
  { id: "vouchers", label: "Ví Voucher", iconTheme: "black" },
  { id: "addresses", label: "Sổ địa chỉ", iconTheme: "black" },
  { id: "reviews", label: "Đánh giá và phản hồi", iconTheme: "black" },
  {
    id: "policies",
    label: "Chính sách & Câu hỏi thường gặp",
    iconTheme: "black",
  },
];

export const PROFILE_TAB_IDS = new Set<ProfileTabId>(
  PROFILE_SIDEBAR_ITEMS.map((item) => item.id)
);

export const GENDER_LABELS: Record<string, string> = {
  male: "Nam",
  female: "Nữ",
  other: "Khác",
};

export const GENDER_OPTIONS: { value: string; label: string }[] = [
  { value: "", label: "Chưa cập nhật" },
  { value: "male", label: GENDER_LABELS.male },
  { value: "female", label: GENDER_LABELS.female },
  { value: "other", label: GENDER_LABELS.other },
];

export function formatGenderLabel(gender?: string | null): string {
  if (!gender) return PROFILE_PAGE_CONFIG.common.emptyText;
  return (
    GENDER_LABELS[gender.toLowerCase()] ?? PROFILE_PAGE_CONFIG.common.emptyText
  );
}

export function buildReferralCode(
  username?: string | null,
  id?: string
): string {
  const token = (username || (id ? id.slice(0, 6) : "MEMBER")).toUpperCase();
  return `${PROFILE_PAGE_CONFIG.tabs.referral.codePrefix}-${token}`;
}

export function formatReferralHeadline(rewardPercent: number): string {
  return `${PROFILE_PAGE_CONFIG.tabs.referral.headlinePrefix} ${rewardPercent}${PROFILE_PAGE_CONFIG.tabs.referral.headlineSuffix}`;
}

export function formatReferralDescription(rewardPercent: number): string {
  return `${PROFILE_PAGE_CONFIG.tabs.referral.descriptionPart1} ${rewardPercent}${PROFILE_PAGE_CONFIG.tabs.referral.descriptionPart2} ${rewardPercent}${PROFILE_PAGE_CONFIG.tabs.referral.descriptionPart3}`;
}

const PRIMARY_HOTLINE_DIGITS = FOOTER_TOP.hotlineValue
  .split("-")[0]
  .replace(/[^\d]/g, "");

export const PROFILE_PAGE_CONFIG = {
  navAriaLabel: "Điều hướng tài khoản",
  common: {
    emptyText: "Chưa cập nhật",
    updateBtn: "CẬP NHẬT",
    cancelBtn: "Huỷ",
    saveBtn: "Lưu thay đổi",
    savingBtn: "Đang lưu...",
    closeNoticeAriaLabel: "Đóng thông báo",
    passwordMask: "•".repeat(16),
    logoutLabel: "Đăng xuất",
    backToTopLabel: "LÊN ĐẦU TRANG",
    supportLabel: "HỖ TRỢ",
    supportAriaLabel: "Liên hệ hỗ trợ Coolmate",
    supportHref: `tel:${PRIMARY_HOTLINE_DIGITS}`,
    heightUnit: "cm",
    weightUnit: "kg",
  },
  unauthenticated: {
    title: "Bạn chưa đăng nhập",
    description:
      "Đăng nhập tài khoản CoolClub để quản lý hồ sơ, theo dõi đơn hàng và nhận hoàn tiền CoolCash.",
    loginCta: "Đăng nhập ngay",
    homeCta: "Về trang chủ",
    homeHref: APP_ROUTES.home,
  },
  notices: {
    accountUpdated: "Đã cập nhật thông tin thành công",
    loginUpdated: "Đã cập nhật thông tin đăng nhập thành công.",
    updateFailed: "Không thể cập nhật thông tin, vui lòng thử lại.",
  },
  infoTab: {
    accountHeading: "Thông tin tài khoản",
    loginHeading: "Thông tin đăng nhập",
    advancedHeading: "Nâng cao",
    deleteAccountBtn: "XOÁ TÀI KHOẢN",
    birthdayPrompt:
      "Hãy cập nhật ngày sinh để coolmate gửi cho bạn 1 phần quà đặc biệt nhé",
    fields: {
      fullName: "Họ và tên",
      phone: "Số điện thoại",
      gender: "Giới tính",
      birthday: "Ngày sinh",
      height: "Chiều cao",
      weight: "Cân nặng",
      username: "Tên đăng nhập",
      email: "Email",
      password: "Mật khẩu",
    },
  },
  modals: {
    editAccount: {
      title: "Cập nhật thông tin tài khoản",
      fields: {
        fullNameLabel: "Họ và tên",
        emailLabel: "Email",
        emailPlaceholder: "Nhập địa chỉ email",
        phoneLabel: "Số điện thoại",
        phonePlaceholder: "Nhập số điện thoại",
        genderLabel: "Giới tính",
        birthdayLabel: "Ngày sinh",
        heightLabel: "Chiều cao (cm)",
        heightPlaceholder: "VD: 172",
        weightLabel: "Cân nặng (kg)",
        weightPlaceholder: "VD: 65",
      },
    },
    editLogin: {
      title: "Cập nhật mật khẩu",
      fields: {
        emailLabel: "Email",
        emailPlaceholder: "Nhập địa chỉ email",
        otpLabel: "Mã xác nhận (6 chữ số)",
        otpPlaceholder: "Nhập mã 6 số",
        newPasswordLabel: "Mật khẩu mới",
        newPasswordPlaceholder: "Nhập mật khẩu mới",
        confirmPasswordLabel: "Xác nhận mật khẩu mới",
        confirmPasswordPlaceholder: "Nhập lại mật khẩu mới",
      },
      steps: {
        requestDesc:
          "Nhập email để nhận mã xác nhận 6 số trước khi đổi mật khẩu.",
        emailNotUpdatedNotice:
          "Bạn chưa cập nhật email. Vui lòng nhập email để nhận mã xác nhận OTP.",
        verifyDescPrefix: "Đã gửi mã 6 số tới",
        countdownPrefix: "Mã hết hạn sau",
        expiredText: "Mã xác nhận đã hết hạn. Vui lòng gửi lại mã mới.",
        demoHintPrefix: "Mã OTP test (mock):",
        sendCodeBtn: "Gửi mã xác nhận",
        resendCodeBtn: "Gửi lại mã",
        verifyCodeBtn: "Xác nhận mã",
        changeEmailBtn: "Đổi email",
      },
      submitLabel: "Cập nhật",
    },
    deleteAccount: {
      title: "Xác nhận xoá tài khoản",
      descriptionPrefix:
        "Bạn có chắc chắn muốn yêu cầu xoá tài khoản CoolClub không? Toàn bộ số dư",
      descriptionSuffix:
        "và ưu đãi hạng thành viên sẽ không thể khôi phục sau khi xoá.",
      keepBtn: "Giữ tài khoản",
      confirmBtn: "Xác nhận xoá",
    },
  },
  tabs: {
    referral: {
      title: "Giới thiệu bạn bè",
      badge: "CoolClub Referral",
      headlinePrefix: "Nhận",
      headlineSuffix: "% giá trị đơn hàng đầu tiên của bạn bè",
      descriptionPart1:
        "Chia sẻ mã giới thiệu của bạn cho bạn bè. Bạn bè nhận ưu đãi giảm",
      descriptionPart2: "% đơn đầu tiên, bạn nhận ngay",
      descriptionPart3: "% quy đổi thành CoolCash.",
      codePrefix: "COOL",
      copyLabel: "Sao chép mã",
      copiedLabel: "Đã sao chép",
      copyTimeoutMs: 2000,
    },
    companion: {
      title: "Bạn đồng hành",
      description:
        "Lưu số đo chiều cao, cân nặng của người thân hoặc bạn bè để chọn size nhanh chóng khi mua sắm tại Coolmate.",
      emptyTitle: "Bạn chưa thêm bạn đồng hành nào.",
    },
    orders: {
      title: "Lịch sử đơn hàng",
      emptyTitle: "Bạn chưa có đơn hàng nào",
      emptyDescription:
        "Khám phá các sản phẩm mới nhất của Coolmate và tích lũy CoolCash ngay hôm nay.",
      shopCta: "Mua sắm ngay",
      shopHref: APP_ROUTES.home,
    },
    coolcash: {
      title: "Lịch sử CoolCash",
      tierBadgePrefix: "Hạng",
      availableBalanceLabel: "Số dư khả dụng",
      pendingActivationPrefix: "Chờ kích hoạt:",
      upgradeProgressLabel: "Tiến độ thăng hạng",
      spendMoreLabel: ACCOUNT_DRAWER_CONFIG.tierProgress.spendMoreLabel,
      toUpgradeLabel: ACCOUNT_DRAWER_CONFIG.tierProgress.toUpgradeLabel,
      highestTierLabel: "Đã đạt hạng cao nhất",
    },
    vouchers: {
      title: "Ví Voucher",
      emptyTitle: "Chưa có mã giảm giá nào được lưu",
      emptyDescription:
        "Các voucher ưu đãi dành riêng cho thành viên CoolClub sẽ xuất hiện tại đây.",
    },
    addresses: {
      title: "Sổ địa chỉ",
      emptyTitle: "Bạn chưa lưu địa chỉ giao hàng mặc định",
      emptyDescription:
        "Thêm địa chỉ để thanh toán nhanh hơn cho các đơn hàng tiếp theo.",
    },
    reviews: {
      title: "Đánh giá và phản hồi",
      emptyTitle: "Bạn chưa có đánh giá sản phẩm nào",
      emptyDescription:
        "Đánh giá sản phẩm sau khi nhận hàng để nhận thêm thưởng CoolCash.",
    },
    policies: {
      title: "Chính sách & Câu hỏi thường gặp",
    },
  },
} as const;

export const PROFILE_FAQ_ITEMS = [
  {
    question: "CoolCash là gì và sử dụng như thế nào?",
    answer:
      "CoolCash là điểm thưởng tích lũy khi mua sắm tại Coolmate (1 CoolCash = 1đ). Bạn có thể dùng CoolCash để trừ trực tiếp vào giá trị đơn hàng tiếp theo.",
  },
  {
    question: "Chính sách đổi trả 60 ngày của Coolmate áp dụng ra sao?",
    answer:
      "Coolmate hỗ trợ đổi trả miễn phí tận nơi trong vòng 60 ngày với bất kỳ lý do gì đối với các sản phẩm còn nguyên tem mác hoặc gặp lỗi từ nhà sản xuất.",
  },
  {
    question: "Làm sao để thăng hạng thành viên CoolClub?",
    answer:
      "Hạng thành viên CoolClub (Mới, Bạc, Vàng, Bạch Kim) được xét tự động theo tổng chi tiêu tích lũy của bạn và xét lại định kỳ mỗi quý.",
  },
] as const;
