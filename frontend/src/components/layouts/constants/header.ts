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
    authenticatedAriaPrefix: "Tài khoản",
    authenticatedFallbackName: "CoolClub",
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

export interface SubmenuLink {
  label: string;
  href: string;
  highlight?: "blue" | "bold";
}

export interface SubmenuColumn {
  title: string;
  href: string;
  links: SubmenuLink[];
}

export interface SportSubmenuItem {
  label: string;
  href: string;
  image: string;
}

export interface SubmenuPromoCard {
  title: string;
  href: string;
  image: string;
}

export type MegaMenuData =
  | {
      type: "columns";
      columns: SubmenuColumn[];
      bottomLabel: string;
      bottomLinks: SubmenuLink[];
      promos: SubmenuPromoCard[];
    }
  | {
      type: "sports";
      groups: {
        title: string;
        href: string;
        items: SportSubmenuItem[];
      }[];
      bottomLabel: string;
      bottomLinks: SubmenuLink[];
      promos: SubmenuPromoCard[];
    };

export const HEADER_MEGA_MENUS: Record<string, MegaMenuData> = {
  "/nam": {
    type: "columns",
    columns: [
      {
        title: "TẤT CẢ ĐỒ NAM",
        href: "/nam",
        links: [
          {
            label: "Sản phẩm mới",
            href: "/collection/san-pham-moi?gender_type=male",
            highlight: "blue",
          },
          {
            label: "Bán chạy nhất",
            href: "/collection/ban-chay-nhat?gender_type=male",
            highlight: "bold",
          },
          { label: "Khám phá Bộ sưu tập", href: "/highlight-collections" },
          { label: "CoolX", href: "/coolx" },
        ],
      },
      {
        title: "ÁO NAM",
        href: "/collection/ao-nam",
        links: [
          { label: "Tất cả áo", href: "/collection/ao-nam" },
          { label: "Áo Khoác", href: "/collection/ao-khoac-nam" },
          { label: "Áo Dài Tay & Hoodies", href: "/collection/ao-dai-tay-nam" },
          { label: "Áo Thun", href: "/collection/ao-thun-nam" },
          { label: "Áo Polo & Sơ Mi", href: "/collection/ao-polo-nam" },
          { label: "Áo Tanktop", href: "/collection/ao-tanktop-nam" },
          { label: "Áo in bản quyền", href: "/collection/ao-in-ban-quyen" },
        ],
      },
      {
        title: "QUẦN NAM",
        href: "/collection/quan-nam",
        links: [
          { label: "Tất cả quần", href: "/collection/quan-nam" },
          { label: "Quần Short", href: "/collection/quan-short-nam" },
          { label: "Quần Jean & Kaki", href: "/collection/quan-jean-nam" },
          { label: "Quần Jogger & Pants", href: "/collection/quan-dai-nam" },
        ],
      },
      {
        title: "ĐỒ LÓT",
        href: "/collection/quan-lot-nam",
        links: [
          { label: "Tất cả quần lót", href: "/collection/quan-lot-nam" },
          { label: "Brief (Tam giác)", href: "/collection/quan-lot-brief" },
          { label: "Trunk (Boxer)", href: "/collection/quan-lot-trunk" },
          {
            label: "Boxer Brief (Boxer dài)",
            href: "/collection/quan-lot-boxer-brief",
          },
          { label: "Long Leg", href: "/collection/quan-lot-long-leg" },
        ],
      },
      {
        title: "PHỤ KIỆN NAM",
        href: "/collection/phu-kien-nam",
        links: [],
      },
    ],
    bottomLabel: "THEO NHU CẦU",
    bottomLinks: [
      { label: "MẶC HÀNG NGÀY", href: "/collection/mac-hang-ngay" },
      { label: "MẶC Ở NHÀ", href: "/collection/mac-o-nha" },
      {
        label: "MẶC THỂ THAO",
        href: "/collection/coolmate-activewear?gender_type=male",
      },
    ],
    promos: [
      {
        title: "BST Thu Đông",
        href: "/collection/do-thu-dong",
        image:
          "https://mcdn.coolmate.me/uploads/2026/11/03/BST_Thu_Dong_2026.jpg?aio=w-768",
      },
      {
        title: "Marvel Dark Light Collection",
        href: "/collection/bst-marvel-dark-light",
        image:
          "https://mcdn.coolmate.me/uploads/2026/12/10/TRONG_BST-_DESK.jpg?aio=w-768",
      },
    ],
  },
  "/nu": {
    type: "columns",
    columns: [
      {
        title: "TẤT CẢ ĐỒ NỮ",
        href: "/nu",
        links: [
          {
            label: "Sản phẩm mới",
            href: "/collection/san-pham-moi?gender_type=female",
            highlight: "blue",
          },
          {
            label: "Bán chạy nhất",
            href: "/collection/ban-chay-nhat?gender_type=female",
            highlight: "bold",
          },
          { label: "Khám phá Bộ sưu tập", href: "/highlight-collections" },
          { label: "CoolX", href: "/coolx" },
        ],
      },
      {
        title: "ÁO NỮ",
        href: "/collection/ao-nu",
        links: [
          { label: "Tất cả áo", href: "/collection/ao-nu" },
          { label: "Áo Khoác", href: "/collection/ao-khoac-nu" },
          { label: "Áo Dài Tay", href: "/collection/ao-dai-tay-nu" },
          { label: "Áo Thun & Polo", href: "/collection/ao-thun-nu" },
          { label: "Bra & Singlet", href: "/collection/bra-singlet" },
          { label: "Áo in bản quyền", href: "/collection/ao-in-ban-quyen-nu" },
        ],
      },
      {
        title: "QUẦN & VÁY NỮ",
        href: "/collection/quan-nu",
        links: [
          { label: "Tất cả quần", href: "/collection/quan-nu" },
          { label: "Jogger & Pants", href: "/collection/quan-dai-nu" },
          { label: "Quần Legging", href: "/collection/quan-legging" },
          { label: "Quần Shorts", href: "/collection/quan-short-nu" },
          { label: "Váy - Đầm", href: "/collection/vay-dam-nu" },
        ],
      },
      {
        title: "PHỤ KIỆN NỮ",
        href: "/collection/phu-kien-nu",
        links: [],
      },
    ],
    bottomLabel: "THEO NHU CẦU",
    bottomLinks: [
      { label: "MẶC HÀNG NGÀY", href: "/collection/mac-hang-ngay-nu" },
      { label: "MẶC Ở NHÀ", href: "/collection/mac-o-nha-nu" },
      {
        label: "MẶC THỂ THAO",
        href: "/collection/coolmate-activewear-nu?gender_type=female",
      },
    ],
    promos: [
      {
        title: "KHÁNH HUYỀN × COOLMATE",
        href: "/collection/khanh-huyen-x-coolmate",
        image:
          "https://mcdn.coolmate.me/uploads/2026/12/02/img_1.jpg?aio=w-768",
      },
      {
        title: "SEAMLESS MOTION",
        href: "/collection/seamless-motion",
        image:
          "https://mcdn.coolmate.me/uploads/2026/11/03/SEAMLESS_MOTION.jpg?aio=w-768",
      },
    ],
  },
  "/the-thao": {
    type: "sports",
    groups: [
      {
        title: "THỂ THAO NAM",
        href: "/collection/coolmate-activewear?gender_type=male",
        items: [
          {
            label: "Đồ thể thao đa năng",
            href: "/collection/do-the-thao",
            image:
              "https://mcdn.coolmate.me/uploads/2026/11/06/Group_2.jpg?aio=w-768",
          },
          {
            label: "Pickleball",
            href: "/collection/pickleball-nam",
            image:
              "https://mcdn.coolmate.me/uploads/May2025/short-nam-pickleball-dink-shot-8299-den.jpg?aio=w-700",
          },
          {
            label: "Chạy bộ",
            href: "/collection/chay-bo-nam",
            image:
              "https://mcdn.coolmate.me/uploads/2026/11/27/ao-thun-chay-bo-phan-quang-pokemon-charizard_8.jpg?aio=w-700",
          },
          {
            label: "Gym",
            href: "/collection/gym-nam",
            image:
              "https://mcdn.coolmate.me/uploads/2026/07/28/ao-tanktop-cau-long-11_3.jpg?aio=w-700",
          },
          {
            label: "Bóng đá",
            href: "/collection/bong-da",
            image:
              "https://mcdn.coolmate.me/uploads/2026/11/06/quan-dai-the-thao-nam-tracksuit-knit-den_3.jpg?aio=w-700",
          },
          {
            label: "Bơi lội",
            href: "/collection/boi-loi-nam",
            image:
              "https://mcdn.coolmate.me/uploads/2026/11/05/collection-_0mark.jpg?aio=w-768",
          },
          {
            label: "Cầu lông",
            href: "/collection/cau-long-nam",
            image:
              "https://mcdn.coolmate.me/uploads/2026/07/28/ao-tanktop-cau-long-12_1.jpg?aio=w-700",
          },
        ],
      },
      {
        title: "THỂ THAO NỮ",
        href: "/collection/coolmate-activewear-nu?gender_type=female",
        items: [
          {
            label: "Đồ thể thao đa năng",
            href: "/collection/do-the-thao-nu",
            image:
              "https://mcdn.coolmate.me/uploads/2026/11/06/wm.jpg?aio=w-768",
          },
          {
            label: "Pickleball",
            href: "/collection/pickleball-nu",
            image:
              "https://mcdn.coolmate.me/uploads/December2025/vay-thun-knit-aline-pkb-driveshot-ess-1-trang_68.jpg?aio=w-700",
          },
          {
            label: "Chạy bộ",
            href: "/collection/chay-bo-nu",
            image:
              "https://mcdn.coolmate.me/uploads/2026/11/27/ao-tanktop-nu-chay-bo-phan-quang-pokemon-xam_1.jpg?aio=w-700",
          },
          {
            label: "Yoga & Pilates",
            href: "/collection/yoga-pilates",
            image:
              "https://mcdn.coolmate.me/uploads/2026/11/17/bra-coolflex-everyday-active-kh.jpg?aio=w-700",
          },
          {
            label: "Gym",
            href: "/collection/gym-nu",
            image:
              "https://mcdn.coolmate.me/uploads/2026/04/06/quan-legging-sportwear-high-waist-4-7-den1.jpg?aio=w-700",
          },
          {
            label: "Bơi lội",
            href: "/collection/boi-loi-nu",
            image:
              "https://mcdn.coolmate.me/uploads/2026/10/23/ao-dai-tay-the-thao-nu-regular-fit-new-den_4.JPG?aio=w-700",
          },
          {
            label: "Cầu lông",
            href: "/collection/cau-long-nu",
            image:
              "https://mcdn.coolmate.me/uploads/2026/01/14/ao-polo-the-thao-nu-exdry-promax-Artboard_5-xanh-navy.jpg?aio=w-700",
          },
        ],
      },
    ],
    bottomLabel: "NỔI BẬT",
    bottomLinks: [
      { label: "HOÀNG SAO X COOLMATE", href: "/collection/bst-the-martian" },
      { label: "SEAMLESS MOTION", href: "/collection/seamless-motion" },
      {
        label: "RUN SAFE IN THE DARK",
        href: "/collection/run-safe-in-the-dark",
      },
      { label: "ZEROMARK™", href: "/collection/zero-mark-collection" },
    ],
    promos: [
      {
        title: "RUN SAFE IN THE DARK COLLECTION",
        href: "/collection/run-safe-in-the-dark",
        image:
          "https://mcdn.coolmate.me/uploads/2026/12/01/Frame_87961_1.jpg?aio=w-768",
      },
      {
        title: "SEAMLESS MOTION",
        href: "/collection/seamless-motion",
        image:
          "https://mcdn.coolmate.me/uploads/2026/11/03/SEAMLESS_MOTION.jpg?aio=w-768",
      },
    ],
  },
};
