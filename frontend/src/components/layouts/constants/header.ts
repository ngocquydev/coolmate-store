export const HEADER_TOP_LEFT_LINKS = [
  { label: "VỀ COOLMATE", href: "/about" },
  { label: "CXP", href: "/cxp" },
  { label: "CARE & SHARE", href: "/care-and-share" },
  { label: "COOLX", href: "/coolx" },
] as const;

export const HEADER_TOP_RIGHT_LINKS = [
  { label: "Cửa hàng", href: "/stores" },
  { label: "Newsroom", href: "/newsroom" },
] as const;

export const HEADER_LANGUAGE = {
  label: "VN",
  ariaLabel: "Chọn ngôn ngữ",
} as const;

export const HEADER_BRAND = {
  prefix: "COOL",
  suffix: "MATE",
  ariaLabel: "Coolmate Trang chủ",
  href: "/",
} as const;

export const HEADER_NAV_ITEMS = [
  { label: "NAM", href: "/nam" },
  { label: "NỮ", href: "/nu" },
  { label: "THỂ THAO", href: "/the-thao" },
  { label: "PHỤ KIỆN", href: "/phu-kien" },
  { label: "INNOVATION LAB", href: "/innovation-lab" },
] as const;

export const HEADER_SALE_ITEM = {
  label: "SALE",
  badge: "-50%",
  href: "/sale",
} as const;

export const HEADER_SEARCH = {
  action: "/search",
  placeholder: "Search",
  ariaLabel: "Tìm kiếm",
} as const;

export const HEADER_ACTIONS = {
  account: {
    href: "/account",
    ariaLabel: "Tài khoản",
  },
  cart: {
    href: "/cart",
    ariaLabel: "Giỏ hàng",
  },
} as const;

export const HEADER_PROMO = {
  text: "BST Dark Light - Marvel Doomsday",
  ctaLabel: "MUA NGAY",
  href: "/collections/marvel-doomsday",
} as const;
