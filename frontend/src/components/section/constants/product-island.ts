export interface ProductColor {
  name: string;
  swatch: string;
  image?: string;
  hoverImage?: string;
  borderDark?: boolean;
}

export interface ProductItem {
  id: string;
  name: string;
  href: string;
  image: string;
  hoverImage: string;
  bottomBanner?: string;
  price: string;
  originalPrice: string;
  discountBadge: string;
  rating?: number;
  badge?: {
    label: string;
    variant: "primary" | "dark";
  };
  colors: ProductColor[];
  extraColorCount?: number;
  sizes?: string[];
  quickDetailOnly?: boolean;
  promoTag?: string;
}

export interface FlashSaleSlot {
  id: string;
  status: string;
  time: string;
}

export interface SnowflakeDecoration {
  left: string;
  top: number;
  size: number;
  opacity: number;
}

export type ProductIslandHeader =
  | {
      type: "flash-sale";
      title: string;
      countdownLabel: string;
      initialSeconds: number;
      slots: FlashSaleSlot[];
      viewAllLabel: string;
      viewAllHref: string;
    }
  | {
      type: "special-drop";
      badgeLabel: string;
      title: string;
      decorations: SnowflakeDecoration[];
    };

export interface ProductIslandConfig {
  id: string;
  header: ProductIslandHeader;
  products: ProductItem[];
  priceAccent?: "primary" | "dark";
  showQuickAdd?: boolean;
  viewAll?: {
    label: string;
    href: string;
  };
}

export const PRODUCT_ISLAND_LABELS = {
  prevAriaLabel: "Previous slide",
  nextAriaLabel: "Next slide",
  quickAddAriaLabel: "Thêm nhanh vào giỏ hàng",
  quickAddTitle: "Thêm nhanh vào giỏ hàng",
  viewDetailLabel: "Xem chi tiết",
  selectColorPrefix: "Chọn màu",
  viewReviewsPrefix: "Xem đánh giá sản phẩm",
} as const;

export const FLASH_SALE_SECTION: ProductIslandConfig = {
  id: "flash-sale",
  priceAccent: "primary",
  viewAll: {
    label: "Xem tất cả",
    href: "/collection/coolmate-xmas-2026",
  },
  header: {
    type: "flash-sale",
    title: "FLASH SALE",
    countdownLabel: "Bắt đầu sau",
    initialSeconds: 13 * 3600 + 33 * 60 + 25,
    viewAllLabel: "Xem tất cả",
    viewAllHref: "/collection/coolmate-xmas-2026",
    slots: [
      { id: "slot-0", status: "Sắp diễn ra", time: "12:00 – 14:00" },
      { id: "slot-1", status: "Sắp diễn ra", time: "20:00 – 22:00" },
    ],
  },
  products: [
    {
      id: "6b0694b33ceeef12cd1e2bf7",
      name: "Quần Lót Nam Trunk Marvel DL Thor",
      href: "/product/quan-lot-nam-trunk-marvel-dl-thor?color=den",
      image:
        "https://mcdn.coolmate.me/uploads/2026/12/04/quan-lot-nam-trunk-marvel-dl-thor_12.jpg?aio=w-700",
      hoverImage:
        "https://mcdn.coolmate.me/uploads/2026/12/04/quan-lot-nam-trunk-marvel-dl-thor_14.jpg?aio=w-700",
      price: "9?.000đ",
      originalPrice: "169.000đ",
      discountBadge: "??%",
      badge: { label: "new", variant: "primary" },
      colors: [
        {
          name: "Đen",
          swatch:
            "https://mcdn.coolmate.me/uploads/2026/12/04/quan-lot-nam-trunk-marvel-dl-thor_13.jpg?aio=w-160",
          borderDark: true,
        },
      ],
    },
    {
      id: "6838027e3444e36eee632073",
      name: "Short nam 6inch Pickleball Dink Shot",
      href: "/product/quan-shorts-the-thao-nam-6inch-dink-shot?color=den",
      image:
        "https://mcdn.coolmate.me/uploads/May2025/short-nam-pickleball-dink-shot-8299-den.jpg?aio=w-700",
      hoverImage:
        "https://mcdn.coolmate.me/uploads/May2025/short-nam-pickleball-dink-shot-10-den_15.jpg?aio=w-700",
      price: "2?7.000đ",
      originalPrice: "399.000đ",
      discountBadge: "??%",
      colors: [
        {
          name: "Đen",
          swatch:
            "https://mcdn.coolmate.me/uploads/2026/10/27/WW1378.jpg?aio=w-160",
          borderDark: true,
        },
        {
          name: "Trắng",
          swatch:
            "https://mcdn.coolmate.me/uploads/2026/10/27/WW6064_50.jpg?aio=w-160",
        },
        {
          name: "Đỏ Apple Spiced",
          swatch:
            "https://mcdn.coolmate.me/uploads/2026/10/27/WW8207.jpg?aio=w-160",
        },
      ],
    },
    {
      id: "6a66ba358446b26b0215d315",
      name: "Áo Tanktop cầu lông nam Slide Flow Smash Energy",
      href: "/product/ao-tanktop-cau-long-nam-slide-flow-smash-energy?color=xanh-dam",
      image:
        "https://mcdn.coolmate.me/uploads/2026/07/28/ao-tanktop-cau-long-11_3.jpg?aio=w-700",
      hoverImage:
        "https://mcdn.coolmate.me/uploads/2026/07/28/ao-tanktop-cau-long-12_1.jpg?aio=w-700",
      price: "2?1.000đ",
      originalPrice: "299.000đ",
      discountBadge: "??%",
      badge: { label: "Bán chạy", variant: "dark" },
      colors: [
        {
          name: "Xanh đậm",
          swatch:
            "https://mcdn.coolmate.me/uploads/2026/07/28/xanh-navy.jpg?aio=w-160",
          borderDark: true,
        },
      ],
    },
    {
      id: "692eaf48c5ac7656b858d656",
      name: "Áo croptop Pickleball Drive Mesh Essentials",
      href: "/product/ao-crop-top-nu-pickle-ball-mesh-essentials?color=den",
      image:
        "https://mcdn.coolmate.me/uploads/December2025/ao-croptop-pkb-mesh-essentials-3-den_44.jpg?aio=w-700",
      hoverImage:
        "https://mcdn.coolmate.me/uploads/December2025/ao-croptop-pkb-mesh-essentials-4-den_26.jpg?aio=w-700",
      price: "1?2.000đ",
      originalPrice: "259.000đ",
      discountBadge: "??%",
      colors: [
        {
          name: "Đen",
          swatch:
            "https://mcdn.coolmate.me/uploads/December2025/ao-croptop-pkb-mesh-essentials-8101-den.jpg?aio=w-160",
          borderDark: true,
        },
        {
          name: "Navy",
          swatch:
            "https://mcdn.coolmate.me/uploads/December2025/ao-croptop-pkb-mesh-essentials-8831-xanh-navy.jpg?aio=w-160",
          image:
            "https://mcdn.coolmate.me/uploads/December2025/ao-croptop-pkb-mesh-essentials-6-xanh-navy_31.jpg?aio=w-700",
          hoverImage:
            "https://mcdn.coolmate.me/uploads/December2025/ao-croptop-pkb-mesh-essentials-6-xanh-navy_31.jpg?aio=w-700",
        },
        {
          name: "Trắng",
          swatch:
            "https://mcdn.coolmate.me/uploads/December2025/ao-croptop-pkb-mesh-essentials-631-trang.jpg?aio=w-160",
        },
        {
          name: "Đỏ",
          swatch:
            "https://mcdn.coolmate.me/uploads/2026/07/31/ao-crop-top-nu-pickle-ball-mesh-essentials-new_3.jpg?aio=w-160",
        },
      ],
    },
    {
      id: "6a39021f6b50310a32316d12",
      name: "Set đồ tập thể thao nữ 1 - Tím Trắng xám",
      href: "/product/set-do-tap-the-thao-nu-1-tim-trang-xam?color=tim-trang",
      image:
        "https://mcdn.coolmate.me/uploads/2026/06/23/set-do-tap-tt-nu-1-64-tim-xam.jpg?aio=w-700",
      hoverImage:
        "https://mcdn.coolmate.me/uploads/2026/06/23/set-do-tap-tt-nu-1-ao-thun-nu-chay-bo-core-tee-sieu-nhe--45-tim-purple-rose-tim-xam.jpg?aio=w-700",
      price: "4?5.000đ",
      originalPrice: "598.000đ",
      discountBadge: "??%",
      colors: [
        {
          name: "Tím Trắng",
          swatch:
            "https://mcdn.coolmate.me/uploads/2026/06/23/set-do-tap-tt-nu-1-65-tim-xam.jpg?aio=w-160",
          borderDark: true,
        },
      ],
    },
  ],
};

const WINTER_PROMO_TAG = "Giảm đến khi đỡ lạnh";
const WINTER_BOTTOM_BANNER =
  "https://mcdn.coolmate.me/uploads/2026/12/14/FT_20261214-165416.jpeg?aio=w-585";

export const SPECIAL_DROP_SECTION: ProductIslandConfig = {
  id: "special-drop",
  priceAccent: "dark",
  showQuickAdd: true,
  header: {
    type: "special-drop",
    badgeLabel: "Special drop",
    title: "Mùa đông cần 1 chiếc áo ấm nồng",
    decorations: [
      { left: "65.56%", top: 30, size: 34, opacity: 0.18 },
      { left: "73.33%", top: 90, size: 18, opacity: 0.25 },
      { left: "58.89%", top: 110, size: 14, opacity: 0.2 },
      { left: "80%", top: 40, size: 22, opacity: 0.15 },
    ],
  },
  products: [
    {
      id: "softfleece-navy",
      name: "Set thể thao nữ Softfleece - Xanh Navy",
      href: "/product/set-the-thao-nu-softfleece-xanh-navy?color=xanh-navy",
      image:
        "https://mcdn.coolmate.me/uploads/2026/12/12/set-ni-nu-soft-fleece-den-navy_26.jpg?aio=w-700",
      hoverImage:
        "https://mcdn.coolmate.me/uploads/2026/11/12/ao-ni-nu-half-zip-co-cao-softfleece-kh.jpg?aio=w-700",
      price: "628.000đ",
      originalPrice: "898.000đ",
      discountBadge: "-30%",
      badge: { label: "new", variant: "primary" },
      quickDetailOnly: true,
      promoTag: WINTER_PROMO_TAG,
      colors: [
        {
          name: "Xanh Navy",
          swatch:
            "https://mcdn.coolmate.me/uploads/2026/11/04/ao-ni-nu-half-zip-co-cao-softfleece-navy_2.jpg?aio=w-160",
          borderDark: true,
        },
      ],
    },
    {
      id: "ultrawarm-puffer-gile-ii",
      name: "Áo Phao Dày Ultrawarm Puffer Gile II",
      href: "/product/ao-phao-day-ultrawarm-puffer-gile-ii-new-2026?color=be",
      image:
        "https://mcdn.coolmate.me/uploads/2026/12/15/look-book-bryan-thumb_7_1.JPG?aio=w-700",
      hoverImage:
        "https://mcdn.coolmate.me/uploads/2026/12/15/look-book-bryan-thumb_9_1.JPG?aio=w-700",
      bottomBanner: WINTER_BOTTOM_BANNER,
      price: "517.000đ",
      originalPrice: "699.000đ",
      discountBadge: "-26%",
      sizes: ["M", "L", "XL", "2XL", "3XL"],
      promoTag: WINTER_PROMO_TAG,
      colors: [
        {
          name: "Be",
          swatch:
            "https://mcdn.coolmate.me/uploads/2026/10/19/ao-phao-day-ultrawarm-puffer-gile-ii-new-2026-be_14.jpg?aio=w-160",
          borderDark: true,
        },
        {
          name: "Xám đậm V2",
          swatch:
            "https://mcdn.coolmate.me/uploads/2026/10/19/ao-phao-day-ultrawarm-puffer-gile-ii-new-2026-xamdamv2_16.jpg?aio=w-160",
        },
        {
          name: "Đen V2",
          swatch:
            "https://mcdn.coolmate.me/uploads/October2025/60219_den.jpg?aio=w-160",
        },
      ],
    },
    {
      id: "softfleece-be-khaki",
      name: "Set thể thao nữ Softfleece - Be Khaki",
      href: "/product/set-the-thao-nu-softfleece-be?color=be-khaki",
      image:
        "https://mcdn.coolmate.me/uploads/2026/12/12/set-ni-nu-soft-fleece-den-be.jpg?aio=w-700",
      hoverImage:
        "https://mcdn.coolmate.me/uploads/2026/11/12/ao-ni-nu-half-zip-co-cao-softfleece_2.jpg?aio=w-700",
      price: "673.000đ",
      originalPrice: "898.000đ",
      discountBadge: "-25%",
      badge: { label: "new", variant: "primary" },
      quickDetailOnly: true,
      promoTag: WINTER_PROMO_TAG,
      colors: [
        {
          name: "Be Khaki",
          swatch:
            "https://mcdn.coolmate.me/uploads/2026/11/04/ao-ni-nu-half-zip-co-cao-softfleece-bekhaki_2.jpg?aio=w-160",
          borderDark: true,
        },
      ],
    },
    {
      id: "ao-phao-nu-ultra-soft",
      name: "Áo phao nữ có mũ Ultra Soft Essentials",
      href: "/product/ao-phao-nu-co-mu-ultra-soft-essentials?color=hong",
      image:
        "https://mcdn.coolmate.me/uploads/2026/11/17/ao-phao-nu-co-mu-ultra-soft-essentials-kh.jpg?aio=w-700",
      hoverImage:
        "https://mcdn.coolmate.me/uploads/2026/10/29/ao-phao-nu-co-mu-ultra-soft-essentials-hong_3.JPG.jpg?aio=w-700",
      bottomBanner: WINTER_BOTTOM_BANNER,
      price: "719.000đ",
      originalPrice: "899.000đ",
      discountBadge: "-20%",
      badge: { label: "Bán chạy", variant: "dark" },
      sizes: ["XS", "S", "M", "L", "XL"],
      promoTag: WINTER_PROMO_TAG,
      colors: [
        {
          name: "Hồng",
          swatch:
            "https://mcdn.coolmate.me/uploads/2026/10/29/mau-hong.jpg?aio=w-160",
          borderDark: true,
        },
        {
          name: "Be",
          swatch:
            "https://mcdn.coolmate.me/uploads/2026/10/29/mau-trang.jpg?aio=w-160",
        },
        {
          name: "Đen",
          swatch:
            "https://mcdn.coolmate.me/uploads/2026/10/29/mau-den.jpg?aio=w-160",
        },
      ],
    },
    {
      id: "ultrawarm-puffer-co-mu-ii",
      name: "Áo phao dày Ultrawarm Puffer có mũ II",
      href: "/product/ao-phao-day-ultrawarm-puffer-co-mu-ii-new-2026?color=xam-dam-v2",
      image:
        "https://mcdn.coolmate.me/uploads/2026/10/21/ao-phao-day-ultrawarm-puffer-co-mu-ii-new-2026-xamdam-v2_3.jpg?aio=w-700",
      hoverImage:
        "https://mcdn.coolmate.me/uploads/2026/10/21/ao-phao-day-ultrawarm-puffer-co-mu-ii-new-2026-xamdam-v2_9.jpg?aio=w-700",
      price: "674.000đ",
      originalPrice: "899.000đ",
      discountBadge: "-25%",
      sizes: ["M", "L", "XL", "2XL", "3XL"],
      promoTag: WINTER_PROMO_TAG,
      colors: [
        {
          name: "Xám đậm V2",
          swatch:
            "https://mcdn.coolmate.me/uploads/2026/10/21/ao-phao-day-ultrawarm-puffer-co-mu-ii-new-2026-xamdam-v2_13.jpg?aio=w-160",
          borderDark: true,
        },
        {
          name: "Đen V2",
          swatch:
            "https://mcdn.coolmate.me/uploads/2026/10/21/ao-phao-nhe-ultrawarm-new-2026-den-v2_12.jpg?aio=w-160",
        },
        {
          name: "Be",
          swatch:
            "https://mcdn.coolmate.me/uploads/2026/10/21/ao-phao-day-ultrawarm-puffer-co-mu-ii-new-2026-be_13.jpg?aio=w-160",
        },
      ],
    },
    {
      id: "ao-phao-nhe-ultrawarm",
      name: "Áo phao nhẹ Ultrawarm",
      href: "/product/ao-phao-nhe-ultrawarm-new-2026?color=be",
      image:
        "https://mcdn.coolmate.me/uploads/2026/12/15/look-book-bryan-thumb_10_1.JPG?aio=w-700",
      hoverImage:
        "https://mcdn.coolmate.me/uploads/2026/12/15/look-book-bryan-thumb_8_1.JPG?aio=w-700",
      price: "607.000đ",
      originalPrice: "799.000đ",
      discountBadge: "-24%",
      sizes: ["M", "L", "XL", "2XL", "3XL"],
      promoTag: WINTER_PROMO_TAG,
      colors: [
        {
          name: "Be",
          swatch:
            "https://mcdn.coolmate.me/uploads/2026/10/21/ao-phao-nhe-ultrawarm-new-2026-be_10.jpg?aio=w-160",
          borderDark: true,
        },
        {
          name: "Đen V2",
          swatch:
            "https://mcdn.coolmate.me/uploads/2026/10/21/ao-phao-nhe-ultrawarm-new-2026-den-v2_12.jpg?aio=w-160",
        },
        {
          name: "Xám đậm V2",
          swatch:
            "https://mcdn.coolmate.me/uploads/2026/10/21/ao-phao-nhe-ultrawarm-new-2026-xamdam-v2_11.jpg?aio=w-160",
        },
      ],
    },
    {
      id: "ao-phao-nhe-ultrawarm-co-mu",
      name: "Áo phao nhẹ Ultrawarm có mũ",
      href: "/product/ao-phao-nhe-ultrawarm-co-mu-new-2026?color=den-v2",
      image:
        "https://mcdn.coolmate.me/uploads/2026/10/20/ao-phao-nhe-ultrawarm-co-mu-new-2026-denv2_6.JPG?aio=w-700",
      hoverImage:
        "https://mcdn.coolmate.me/uploads/2026/10/20/ao-phao-nhe-ultrawarm-co-mu-new-2026-denv2_11.JPG?aio=w-700",
      price: "683.000đ",
      originalPrice: "899.000đ",
      discountBadge: "-24%",
      sizes: ["M", "L", "XL", "2XL", "3XL"],
      promoTag: WINTER_PROMO_TAG,
      colors: [
        {
          name: "Đen V2",
          swatch:
            "https://mcdn.coolmate.me/uploads/2026/10/20/mau-den_13.jpg?aio=w-160",
          borderDark: true,
        },
        {
          name: "Xám đậm V2",
          swatch:
            "https://mcdn.coolmate.me/uploads/2026/10/20/xam-dam-update.jpg?aio=w-160",
        },
        {
          name: "Xanh Midnight Navy V2",
          swatch:
            "https://mcdn.coolmate.me/uploads/2026/10/20/navy-sang-2.jpg?aio=w-160",
        },
        {
          name: "Xanh xám",
          swatch:
            "https://mcdn.coolmate.me/uploads/2026/10/20/xanh-xam-nhat.jpg?aio=w-160",
        },
      ],
    },
    {
      id: "ao-ni-nam-all-day-sweatshirt",
      name: "Áo nỉ nam All-day Sweatshirt",
      href: "/product/ao-ni-nam-all-day-sweatshirt?color=den",
      image:
        "https://mcdn.coolmate.me/uploads/2026/12/07/ao-ni-nam-all-day-sweatshirt-den-new_12.jpg?aio=w-700",
      hoverImage:
        "https://mcdn.coolmate.me/uploads/2026/12/07/ao-ni-nam-all-day-sweatshirt-den-new_11.jpg?aio=w-700",
      price: "369.000đ",
      originalPrice: "499.000đ",
      discountBadge: "-26%",
      rating: 4.5,
      extraColorCount: 1,
      sizes: ["S", "M", "L", "XL", "2XL", "3XL"],
      promoTag: WINTER_PROMO_TAG,
      colors: [
        {
          name: "Đen",
          swatch:
            "https://mcdn.coolmate.me/uploads/2026/12/07/mau-den.jpg?aio=w-160",
          borderDark: true,
        },
        {
          name: "Trắng",
          swatch:
            "https://mcdn.coolmate.me/uploads/2026/12/07/mau-trang.jpg?aio=w-160",
        },
        {
          name: "Xanh Navy",
          swatch:
            "https://mcdn.coolmate.me/uploads/2026/12/07/navy-sang.jpg?aio=w-160",
        },
      ],
    },
    {
      id: "ao-ni-nam-all-day-hoodie",
      name: "Áo nỉ nam All-day Hoodie",
      href: "/product/ao-ni-nam-all-day-hoodie?color=do",
      image:
        "https://mcdn.coolmate.me/uploads/October2025/ao-ni-nam-all-day-hoodie-3-do_91.jpg?aio=w-700",
      hoverImage:
        "https://mcdn.coolmate.me/uploads/October2025/ao-ni-nam-all-day-hoodie-4-do_60.jpg?aio=w-700",
      price: "497.000đ",
      originalPrice: "599.000đ",
      discountBadge: "-17%",
      rating: 4.8,
      extraColorCount: 1,
      sizes: ["S", "M", "L", "XL", "2XL", "3XL"],
      promoTag: WINTER_PROMO_TAG,
      colors: [
        {
          name: "Đỏ",
          swatch:
            "https://mcdn.coolmate.me/uploads/October2025/ao-ni-nam-all-day-hoodie-31-do.jpg?aio=w-160",
          borderDark: true,
        },
        {
          name: "Xanh Navy",
          swatch:
            "https://mcdn.coolmate.me/uploads/October2025/ao-ni-nam-all-day-hoodie-12-xanh-navy.jpg?aio=w-160",
        },
        {
          name: "Đen",
          swatch:
            "https://mcdn.coolmate.me/uploads/October2025/ao-ni-nam-all-day-hoodie-211-3-den.jpg?aio=w-160",
        },
      ],
    },
  ],
};

