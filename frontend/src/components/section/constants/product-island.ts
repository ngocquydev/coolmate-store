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
    }
  | {
      type: "new-arrivals";
      title: string;
      links: { label: string; href: string }[];
    };

export interface ProductIslandConfig {
  id: string;
  variant?: "island" | "plain";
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

const UNDERWEAR_BOTTOM_BANNER =
  "https://mcdn.coolmate.me/uploads/2026/12/14/FT_20261214-165409.jpeg?aio=w-585";
const FOOTER_40K_BANNER =
  "https://mcdn.coolmate.me/uploads/2026/10/20/footerr_-40K.jpg?aio=w-585";

export const NEW_ARRIVALS_SECTION: ProductIslandConfig = {
  id: "new-arrivals",
  variant: "plain",
  priceAccent: "dark",
  showQuickAdd: true,
  header: {
    type: "new-arrivals",
    title: "Mới về",
    links: [
      {
        label: "Mới về cho Nam",
        href: "/collection/san-pham-moi?gender_type=male",
      },
      {
        label: "Mới về cho Nữ",
        href: "/collection/san-pham-moi?gender_type=female",
      },
    ],
  },
  products: [
    {
      id: "6b0d43018b1d4c3bc83f385a",
      name: "Pack 3 Quần Lót Nam Trunk Cotton Color Block",
      href: "/product/pack-3-quan-lot-trunk-cotton-color-block?color=den",
      image:
        "https://mcdn.coolmate.me/uploads/2026/11/30/pack-3-quan-lot-trunk-cotton-color-block_17.jpg?aio=w-700",
      hoverImage:
        "https://mcdn.coolmate.me/uploads/2026/11/30/pack-3-quan-lot-trunk-cotton-color-block_31.jpg?aio=w-700",
      bottomBanner: UNDERWEAR_BOTTOM_BANNER,
      price: "359.000đ",
      originalPrice: "399.000đ",
      discountBadge: "-10%",
      badge: { label: "new", variant: "primary" },
      sizes: ["M", "L", "XL", "2XL", "3XL", "4XL"],
      colors: [
        {
          name: "Đen",
          swatch:
            "https://mcdn.coolmate.me/uploads/2026/11/30/pack-3-quan-lot-trunk-cotton-color-block_27.jpg?aio=w-160",
          borderDark: true,
        },
        {
          name: "Mix màu",
          swatch:
            "https://mcdn.coolmate.me/uploads/2026/11/30/pack-3-quan-lot-trunk-cotton-color-block_18.jpg?aio=w-160",
        },
      ],
    },
    {
      id: "6b092891f290ce58de0383b1",
      name: "Áo tanktop nữ chạy bộ phản quang Pokémon",
      href: "/product/ao-tanktop-nu-chay-bo-phan-quang-pokemon?color=xam",
      image:
        "https://mcdn.coolmate.me/uploads/2026/11/27/ao-tanktop-nu-chay-bo-phan-quang-pokemon-xam_1.jpg?aio=w-700",
      hoverImage:
        "https://mcdn.coolmate.me/uploads/2026/11/27/ao-tanktop-nu-chay-bo-phan-quang-pokemon-xam_4.jpg?aio=w-700",
      bottomBanner: FOOTER_40K_BANNER,
      price: "249.000đ",
      originalPrice: "",
      discountBadge: "",
      badge: { label: "new", variant: "primary" },
      sizes: ["XS", "S", "M", "L", "XL"],
      colors: [
        {
          name: "Xám",
          swatch:
            "https://mcdn.coolmate.me/uploads/2026/11/27/ao-thun-chay-bo-phan-quang-pokemon-gengar_10.jpg?aio=w-160",
          borderDark: true,
        },
        {
          name: "Đen phối vàng",
          swatch:
            "https://mcdn.coolmate.me/uploads/2026/11/27/ao-thun-chay-bo-phan-quang-pokemon-pikachu_9.jpg?aio=w-160",
        },
      ],
    },
    {
      id: "6af1418aa1fbe65e2b6c49b7",
      name: "Áo khoác 2 lớp BondTech",
      href: "/product/ao-khoac-2-lop-bondtech?color=den",
      image:
        "https://mcdn.coolmate.me/uploads/2026/11/09/ao-khoac-2-lop-bondtech-den_3.jpg?aio=w-700",
      hoverImage:
        "https://mcdn.coolmate.me/uploads/2026/11/09/ao-khoac-2-lop-bondtech-den_10.jpg?aio=w-700",
      bottomBanner: WINTER_BOTTOM_BANNER,
      price: "639.000đ",
      originalPrice: "799.000đ",
      discountBadge: "-20%",
      sizes: ["M", "L", "XL", "2XL", "3XL"],
      colors: [
        {
          name: "Đen",
          swatch:
            "https://mcdn.coolmate.me/uploads/2026/11/09/ao-khoac-2-lop-bondtech-den_6.jpg?aio=w-160",
          borderDark: true,
        },
        {
          name: "Xanh Navy than",
          swatch:
            "https://mcdn.coolmate.me/uploads/2026/11/09/ao-khoac-2-lop-bondtech-navy_7.jpg?aio=w-160",
        },
        {
          name: "Xanh Blue",
          swatch:
            "https://mcdn.coolmate.me/uploads/2026/11/09/ao-khoac-2-lop-bondtech-xanhblue_4.jpg?aio=w-160",
        },
      ],
    },
    {
      id: "6afd1efe7bf07c58a16771f1",
      name: "Áo giữ nhiệt nữ tích hợp bracup",
      href: "/product/ao-giu-nhiet-nu-tich-hop-bracup?color=den",
      image:
        "https://mcdn.coolmate.me/uploads/2026/11/18/ao-giu-nhiet-nu-tich-hop-bracup-den_4.jpg?aio=w-700",
      hoverImage:
        "https://mcdn.coolmate.me/uploads/2026/11/18/ao-giu-nhiet-nu-tich-hop-bracup-den_9.jpg?aio=w-700",
      bottomBanner: FOOTER_40K_BANNER,
      price: "314.000đ",
      originalPrice: "349.000đ",
      discountBadge: "-10%",
      badge: { label: "new", variant: "primary" },
      sizes: ["XS", "S", "M", "L", "XL"],
      colors: [
        {
          name: "Đen",
          swatch:
            "https://mcdn.coolmate.me/uploads/2026/11/18/mau-den.jpg?aio=w-160",
          borderDark: true,
        },
        {
          name: "Xám tro",
          swatch:
            "https://mcdn.coolmate.me/uploads/2026/11/18/xam-tro.jpg?aio=w-160",
        },
        {
          name: "Trắng",
          swatch:
            "https://mcdn.coolmate.me/uploads/2026/11/18/mau-trang.jpg?aio=w-160",
        },
      ],
    },
    {
      id: "6ae176a70dde2a1ae6369e2c",
      name: "Quần dài thể thao nam Tracksuit Knit",
      href: "/product/quan-dai-the-thao-nam-tracksuit-knit?color=den",
      image:
        "https://mcdn.coolmate.me/uploads/2026/11/06/quan-dai-the-thao-nam-tracksuit-knit-den_3.jpg?aio=w-700",
      hoverImage:
        "https://mcdn.coolmate.me/uploads/2026/11/06/quan-dai-the-thao-nam-tracksuit-knit-den_6.jpg?aio=w-700",
      bottomBanner: WINTER_BOTTOM_BANNER,
      price: "392.000đ",
      originalPrice: "490.000đ",
      discountBadge: "-20%",
      sizes: ["M", "L", "XL", "2XL", "3XL"],
      colors: [
        {
          name: "Đen",
          swatch:
            "https://mcdn.coolmate.me/uploads/2026/11/06/mau-den.jpg?aio=w-160",
          borderDark: true,
        },
        {
          name: "Xám đậm",
          swatch:
            "https://mcdn.coolmate.me/uploads/2026/11/06/xam-dam.jpg?aio=w-160",
        },
        {
          name: "Xanh đậm",
          swatch:
            "https://mcdn.coolmate.me/uploads/2026/11/06/navy-sang.jpg?aio=w-160",
        },
      ],
    },
    {
      id: "6ad9d62d0df45d7fa003b728",
      name: "Áo dài tay thể thao nữ Regular Fit",
      href: "/product/ao-dai-tay-the-thao-nu-regular-fit?color=den",
      image:
        "https://mcdn.coolmate.me/uploads/2026/10/23/ao-dai-tay-the-thao-nu-regular-fit-new-den_4.JPG?aio=w-700",
      hoverImage:
        "https://mcdn.coolmate.me/uploads/2026/10/23/ao-dai-tay-the-thao-nu-regular-fit-new-den_7.JPG?aio=w-700",
      price: "233.000đ",
      originalPrice: "259.000đ",
      discountBadge: "-10%",
      sizes: ["XS", "S", "M", "L", "XL"],
      colors: [
        {
          name: "Đen",
          swatch:
            "https://mcdn.coolmate.me/uploads/2026/10/23/mau-den_3.jpg?aio=w-160",
          borderDark: true,
        },
        {
          name: "Be",
          swatch:
            "https://mcdn.coolmate.me/uploads/2026/10/23/mau-be.jpg?aio=w-160",
        },
        {
          name: "Nâu",
          swatch:
            "https://mcdn.coolmate.me/uploads/2026/10/23/mau-nau.jpg?aio=w-160",
        },
      ],
    },
  ],
};

export const BEST_SELLER_SECTION: ProductIslandConfig = {
  id: "best-seller",
  variant: "plain",
  priceAccent: "dark",
  showQuickAdd: true,
  header: {
    type: "new-arrivals",
    title: "Bán chạy",
    links: [
      {
        label: "Xem thêm đồ nam",
        href: "/collection/ban-chay-nhat?gender_type=male",
      },
      {
        label: "Xem thêm đồ nữ",
        href: "/collection/ban-chay-nhat?gender_type=female",
      },
    ],
  },
  products: [
    {
      id: "60d68fde5dd48749c4484b98",
      name: "Combo 3 Quần Lót Nam Trunk Bamboo",
      href: "/product/combo-3-quan-lot-nam-trunk-bamboo-khang-khuan-2?color=den",
      image:
        "https://mcdn.coolmate.me/uploads/2026/07/11/combo-3-quan-lot-nam-trunk-bamboo-khang-khuan-2-fixthumb_2.jpg?aio=w-700",
      hoverImage:
        "https://mcdn.coolmate.me/uploads/2026/11/20/combo-3-quan-lot-trunk-bamboo-update_1.jpg?aio=w-700",
      bottomBanner: UNDERWEAR_BOTTOM_BANNER,
      price: "269.000đ",
      originalPrice: "299.000đ",
      discountBadge: "-10%",
      rating: 4.9,
      extraColorCount: 2,
      badge: { label: "Bán chạy", variant: "dark" },
      sizes: ["M", "L", "XL", "2XL", "3XL", "4XL"],
      colors: [
        {
          name: "Đen",
          swatch:
            "https://mcdn.coolmate.me/uploads/September2025/combo-3-quan-lot-nam-trunk-bamboo-khang-khuan-2-den-7.jpg?aio=w-160",
          borderDark: true,
        },
        {
          name: "Trắng",
          swatch:
            "https://mcdn.coolmate.me/uploads/September2025/combo-3-quan-lot-nam-trunk-bamboo-khang-khuan-2-trang-7.jpg?aio=w-160",
        },
        {
          name: "Xanh đậm",
          swatch:
            "https://mcdn.coolmate.me/uploads/September2025/combo-3-quan-lot-nam-trunk-bamboo-khang-khuan-2-xanh-dam-7.jpg?aio=w-160",
        },
        {
          name: "Xám",
          swatch:
            "https://mcdn.coolmate.me/uploads/September2025/combo-3-quan-lot-nam-trunk-bamboo-khang-khuan-2-xam-7.jpg?aio=w-160",
        },
      ],
    },
    {
      id: "69cc78573057a52cae7ac9ea",
      name: "Quần leggings Sportswear High-waist",
      href: "/product/legging-sportwear-high-waist?color=den",
      image:
        "https://mcdn.coolmate.me/uploads/2026/04/06/quan-legging-sportwear-high-waist-4-7-den1.jpg?aio=w-700",
      hoverImage:
        "https://mcdn.coolmate.me/uploads/2026/04/06/quan-legging-sportwear-high-waist-4-8-den.jpg?aio=w-700",
      price: "386.000đ",
      originalPrice: "429.000đ",
      discountBadge: "-10%",
      badge: { label: "Bán chạy", variant: "dark" },
      sizes: ["XS", "S", "M", "L", "XL"],
      colors: [
        {
          name: "Đen",
          swatch:
            "https://mcdn.coolmate.me/uploads/2026/04/01/quan-legging-sportwear-highwaist-37-den.jpg?aio=w-160",
          borderDark: true,
        },
        {
          name: "Navy",
          swatch:
            "https://mcdn.coolmate.me/uploads/2026/04/01/quan-legging-sportwear-highwaist-36-navy.jpg?aio=w-160",
        },
      ],
    },
    {
      id: "6b08eeecbd8bb553562c8699",
      name: "Áo thun chạy bộ phản quang Pokémon Charizard",
      href: "/product/ao-thun-chay-bo-phan-quang-pokemon-charizard?color=den-phoi-cam",
      image:
        "https://mcdn.coolmate.me/uploads/2026/11/27/ao-thun-chay-bo-phan-quang-pokemon-charizard_8.jpg?aio=w-700",
      hoverImage:
        "https://mcdn.coolmate.me/uploads/2026/11/27/ao-thun-chay-bo-phan-quang-pokemon-charizard_6.jpg?aio=w-700",
      bottomBanner: FOOTER_40K_BANNER,
      price: "360.000đ",
      originalPrice: "379.000đ",
      discountBadge: "-5%",
      badge: { label: "Bán chạy", variant: "dark" },
      sizes: ["S", "M", "L", "XL", "2XL", "3XL"],
      colors: [
        {
          name: "Đen phối cam",
          swatch:
            "https://mcdn.coolmate.me/uploads/2026/11/27/ao-thun-chay-bo-phan-quang-pokemon-charizard_12.jpg?aio=w-160",
          borderDark: true,
        },
      ],
    },
    {
      id: "66e8e6abaa675b56814ce27a",
      name: "Combo 3 Quần Lót Nam trunk Lenzing Modal cạp logo Coolmate",
      href: "/product/combo-3-quan-lot-trunk-lenzing-modal-cap-logo-coolmate?color=mix-mau-1",
      image:
        "https://mcdn.coolmate.me/uploads/September2024/combo1.jpg?aio=w-700",
      hoverImage:
        "https://mcdn.coolmate.me/uploads/2026/07/14/Den_1.JPG?aio=w-700",
      bottomBanner: UNDERWEAR_BOTTOM_BANNER,
      price: "269.000đ",
      originalPrice: "299.000đ",
      discountBadge: "-10%",
      rating: 5.0,
      extraColorCount: 5,
      badge: { label: "Bán chạy", variant: "dark" },
      sizes: ["M", "L", "XL", "2XL", "3XL"],
      colors: [
        {
          name: "Mix màu 1",
          swatch:
            "https://mcdn.coolmate.me/uploads/September2024/combo1_49.jpg?aio=w-160",
          borderDark: true,
        },
        {
          name: "Mix màu 2",
          swatch:
            "https://mcdn.coolmate.me/uploads/September2024/combo2_70.jpg?aio=w-160",
        },
        {
          name: "Mix màu 3",
          swatch:
            "https://mcdn.coolmate.me/uploads/September2024/combo3_3.jpg?aio=w-160",
        },
        {
          name: "Đen",
          swatch:
            "https://mcdn.coolmate.me/uploads/September2024/a6_62.jpg?aio=w-160",
        },
      ],
    },
    {
      id: "696733f19b3058131f1c3986",
      name: "Áo Polo thể thao nữ Promax Exdry",
      href: "/product/ao-polo-the-thao-nu-promax-exdry?color=xanh-navy",
      image:
        "https://mcdn.coolmate.me/uploads/2026/01/14/ao-polo-the-thao-nu-exdry-promax-Artboard_5-xanh-navy.jpg?aio=w-700",
      hoverImage:
        "https://mcdn.coolmate.me/uploads/2026/01/14/ao-polo-the-thao-nu-exdry-promax-Artboard_6-xanh-navy.jpg?aio=w-700",
      price: "224.000đ",
      originalPrice: "249.000đ",
      discountBadge: "-10%",
      rating: 5.0,
      extraColorCount: 1,
      badge: { label: "Bán chạy", variant: "dark" },
      sizes: ["XS", "S", "M", "L", "XL"],
      colors: [
        {
          name: "Xanh Navy",
          swatch:
            "https://mcdn.coolmate.me/uploads/2026/01/14/ao-polo-the-thao-nu-exdry-promax-39-xanh-navy.jpg?aio=w-160",
          borderDark: true,
        },
        {
          name: "Xanh blue",
          swatch:
            "https://mcdn.coolmate.me/uploads/2026/01/14/ao-polo-the-thao-nu-exdry-promax-42-xanh-blue.jpg?aio=w-160",
        },
        {
          name: "Trắng",
          swatch:
            "https://mcdn.coolmate.me/uploads/2026/01/14/ao-polo-the-thao-nu-exdry-promax-40-trang.jpg?aio=w-160",
        },
        {
          name: "Vàng",
          swatch:
            "https://mcdn.coolmate.me/uploads/2026/01/14/ao-polo-the-thao-nu-exdry-promax-43-vang-chanh.jpg?aio=w-160",
        },
      ],
    },
    {
      id: "6ad031f426ccff636f7416c7",
      name: '"Hoàng Sao x Coolmate" Mũ Lưỡi Trai thêu The Martian',
      href: "/product/mu-luoi-trai-theu-the-martian?color=den",
      image:
        "https://mcdn.coolmate.me/uploads/2026/10/15/mu-luoi-trai-theu-the-martian_1.JPG.jpg?aio=w-700",
      hoverImage:
        "https://mcdn.coolmate.me/uploads/2026/10/15/mu-luoi-trai-theu-the-martian_2.JPG.jpg?aio=w-700",
      price: "199.000đ",
      originalPrice: "229.000đ",
      discountBadge: "-13%",
      badge: { label: "Bán chạy", variant: "dark" },
      sizes: ["Freesize"],
      colors: [
        {
          name: "Đen",
          swatch:
            "https://mcdn.coolmate.me/uploads/2026/10/15/mu-luoi-trai-theu-the-martian_1.JPG.jpg?aio=w-160",
          borderDark: true,
        },
      ],
    },
    {
      id: "611b88b53154485cc757ef62",
      name: "Quần dài nam Daily Pants",
      href: "/product/quan-dai-nam-daily-pants?color=xanh-laurel",
      image:
        "https://mcdn.coolmate.me/uploads/December2024/quan-dai-nam-daily-pants-xanh-laurel__(3).jpg?aio=w-700",
      hoverImage:
        "https://mcdn.coolmate.me/uploads/December2024/quan-dai-nam-daily-pants-xanh-laurel__(5).jpg?aio=w-700",
      bottomBanner: WINTER_BOTTOM_BANNER,
      price: "269.000đ",
      originalPrice: "299.000đ",
      discountBadge: "-10%",
      rating: 4.9,
      badge: { label: "Bán chạy", variant: "dark" },
      sizes: ["M", "L", "XL", "2XL", "3XL"],
      colors: [
        {
          name: "Xanh Laurel",
          swatch:
            "https://mcdn.coolmate.me/uploads/December2024/quan-dai-nam-daily-pants-xanh-laurel__(1).jpg?aio=w-160",
          borderDark: true,
        },
        {
          name: "Xanh Navy",
          swatch:
            "https://mcdn.coolmate.me/uploads/December2024/quan-dai-nam-daily-pants-xanh-navy_(1).jpg?aio=w-160",
        },
        {
          name: "Đen",
          swatch:
            "https://mcdn.coolmate.me/uploads/December2024/quan-dai-nam-daily-pants-den_(1).jpg?aio=w-160",
        },
        {
          name: "Xám xanh",
          swatch:
            "https://mcdn.coolmate.me/uploads/December2024/quan-dai-nam-daily-pants-xam-xanh_(1).jpg?aio=w-160",
        },
      ],
    },
    {
      id: "6937bfb8b5508a2f6c4fbfea",
      name: "Váy thun Knit Aline Pickleball Driveshot Essentials",
      href: "/product/vay-thun-knit-aline-pickleball-driveshot-essentials?color=trang",
      image:
        "https://mcdn.coolmate.me/uploads/December2025/vay-thun-knit-aline-pkb-driveshot-ess-1-trang_68.jpg?aio=w-700",
      hoverImage:
        "https://mcdn.coolmate.me/uploads/December2025/vay-thun-knit-aline-pkb-driveshot-ess-2-trang_88.jpg?aio=w-700",
      price: "381.000đ",
      originalPrice: "449.000đ",
      discountBadge: "-15%",
      rating: 4.5,
      badge: { label: "Bán chạy", variant: "dark" },
      sizes: ["XS", "S", "M", "L", "XL"],
      colors: [
        {
          name: "Trắng",
          swatch:
            "https://mcdn.coolmate.me/uploads/December2025/vay-thun-knit-aline-pkb-driveshot-ess-21-trang.jpg?aio=w-160",
          borderDark: true,
        },
        {
          name: "Đen",
          swatch:
            "https://mcdn.coolmate.me/uploads/December2025/vay-thun-knit-aline-pkb-driveshot-ess-41-den.jpg?aio=w-160",
        },
        {
          name: "Navy",
          swatch:
            "https://mcdn.coolmate.me/uploads/December2025/vay-thun-knit-aline-pkb-driveshot-ess-61-xanh-navy.jpg?aio=w-160",
        },
      ],
    },
    {
      id: "633127cf95e4c74c770b51c9",
      name: "Áo Khoác Nam có mũ Daily Wear",
      href: "/product/ao-khoac-nam-co-mu-daily-wear-truot-nuoc-chong-uv-99?color=xanh-reu",
      image:
        "https://mcdn.coolmate.me/uploads/2026/07/06/ao-khoac-nam-co-mu-daily-wear-truot-nuoc-chong-uv-fix-99_4.jpg?aio=w-700",
      hoverImage:
        "https://mcdn.coolmate.me/uploads/2026/07/06/ao-khoac-nam-co-mu-daily-wear-truot-nuoc-chong-uv-fix-99_11.jpg?aio=w-700",
      bottomBanner: WINTER_BOTTOM_BANNER,
      price: "429.000đ",
      originalPrice: "499.000đ",
      discountBadge: "-14%",
      rating: 4.9,
      extraColorCount: 2,
      badge: { label: "Bán chạy", variant: "dark" },
      sizes: ["M", "L", "XL", "2XL"],
      colors: [
        {
          name: "Xanh rêu",
          swatch:
            "https://mcdn.coolmate.me/uploads/2026/07/06/xanh-reu.jpg?aio=w-160",
          borderDark: true,
        },
        {
          name: "Xanh Navy",
          swatch:
            "https://mcdn.coolmate.me/uploads/September2025/ao-khoac-nam-co-mu-daily-wear-truot-nuoc-chong-uv-99-xanh-navy-6.jpg?aio=w-160",
        },
        {
          name: "Xám",
          swatch:
            "https://mcdn.coolmate.me/uploads/2026/09/04/mau-xam.jpg?aio=w-160",
        },
        {
          name: "Đen",
          swatch:
            "https://mcdn.coolmate.me/uploads/September2025/ao-khoac-nam-co-mu-daily-wear-truot-nuoc-chong-uv-99-den-6.jpg?aio=w-160",
        },
      ],
    },
    {
      id: "68fa252da1028448e950ba96",
      name: "Áo dài tay thể thao nữ Slim Flex",
      href: "/product/ao-dai-tay-the-thao-nu-slim-flex?color=xanh",
      image:
        "https://mcdn.coolmate.me/uploads/2026/12/19/ao-dai-tay-tt-nu-slim-flex-1-1-xanh-bien_55.jpg?aio=w-700",
      hoverImage:
        "https://mcdn.coolmate.me/uploads/2026/12/19/ao-dai-tay-tt-nu-slim-flex-1-2-xanh-bien_87.jpg?aio=w-700",
      price: "233.000đ",
      originalPrice: "259.000đ",
      discountBadge: "-10%",
      rating: 5.0,
      badge: { label: "Bán chạy", variant: "dark" },
      sizes: ["S", "M", "L", "XL"],
      colors: [
        {
          name: "Xanh",
          swatch:
            "https://mcdn.coolmate.me/uploads/October2025/ao-dai-tay-the-thao-nu-slim-flex-12241-xanh.jpg?aio=w-160",
          borderDark: true,
        },
        {
          name: "Đen",
          swatch:
            "https://mcdn.coolmate.me/uploads/October2025/ao-dai-tay-the-thao-nu-slim-flex-12-den.jpg?aio=w-160",
        },
        {
          name: "Trắng",
          swatch:
            "https://mcdn.coolmate.me/uploads/October2025/ao-dai-tay-the-thao-nu-slim-flex-131-trang_98.jpg?aio=w-160",
        },
        {
          name: "Nâu",
          swatch:
            "https://mcdn.coolmate.me/uploads/2026/10/07/nau.jpg?aio=w-160",
        },
      ],
    },
    {
      id: "640f4ba8760cf46c703e9904",
      name: "Combo 3 Quần Lót Nam Trunk Excool",
      href: "/product/combo-03-quan-lot-nam-trunk-excool-microfiber-seamless-khong-duong-may?color=xanh-navy",
      image:
        "https://mcdn.coolmate.me/uploads/September2025/combo-03-quan-lot-nam-trunk-excool-microfiber-seamless-khong-duong-may-xanh-navy-1.jpg?aio=w-700",
      hoverImage:
        "https://mcdn.coolmate.me/uploads/September2025/combo-03-quan-lot-nam-trunk-excool-microfiber-seamless-khong-duong-may-xanh-navy-2.jpg?aio=w-700",
      bottomBanner: UNDERWEAR_BOTTOM_BANNER,
      price: "299.000đ",
      originalPrice: "329.000đ",
      discountBadge: "-9%",
      rating: 4.9,
      badge: { label: "Bán chạy", variant: "dark" },
      sizes: ["M", "L", "XL", "2XL", "3XL", "4XL"],
      colors: [
        {
          name: "Xanh Navy",
          swatch:
            "https://mcdn.coolmate.me/uploads/September2025/combo-03-quan-lot-nam-trunk-excool-microfiber-seamless-khong-duong-may-xanh-navy-8.jpg?aio=w-160",
          borderDark: true,
        },
        {
          name: "Đen",
          swatch:
            "https://mcdn.coolmate.me/uploads/September2025/combo-03-quan-lot-nam-trunk-excool-microfiber-seamless-khong-duong-may-den-7.jpg?aio=w-160",
        },
        {
          name: "Mix màu",
          swatch:
            "https://mcdn.coolmate.me/uploads/September2025/combo-03-quan-lot-nam-trunk-excool-microfiber-seamless-khong-duong-may-mix-mau-9_82.jpg?aio=w-160",
        },
        {
          name: "Mix màu 2",
          swatch:
            "https://mcdn.coolmate.me/uploads/September2025/combo-03-quan-lot-nam-trunk-excool-microfiber-seamless-khong-duong-may-mix-mau-2-8.jpg?aio=w-160",
        },
      ],
    },
    {
      id: "67c55b238d7e4251d1159dbf",
      name: "Áo Bra Coolflex Everyday Active",
      href: "/product/bra-coolflex-everyday-active?color=den",
      image:
        "https://mcdn.coolmate.me/uploads/2026/11/17/bra-coolflex-everyday-active-kh.jpg?aio=w-700",
      hoverImage:
        "https://mcdn.coolmate.me/uploads/2026/08/27/bra-cool-flex-everyday-active-new-fix-touch_22.jpg?aio=w-700",
      price: "359.000đ",
      originalPrice: "399.000đ",
      discountBadge: "-10%",
      rating: 5.0,
      badge: { label: "Bán chạy", variant: "dark" },
      sizes: ["XS", "S", "M", "L", "XL"],
      colors: [
        {
          name: "Đen",
          swatch:
            "https://mcdn.coolmate.me/uploads/March2025/bra-coolflex-everyday-active-61-den.jpg?aio=w-160",
          borderDark: true,
        },
        {
          name: "Navy",
          swatch:
            "https://mcdn.coolmate.me/uploads/March2025/bra-coolflex-everyday-active-4-navy.jpg?aio=w-160",
        },
        {
          name: "Cam",
          swatch:
            "https://mcdn.coolmate.me/uploads/March2025/bra-coolflex-everyday-active-31-hong_74.jpg?aio=w-160",
        },
      ],
    },
  ],
};

