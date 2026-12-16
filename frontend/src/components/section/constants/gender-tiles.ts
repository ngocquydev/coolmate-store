export interface GenderChip {
  label: string;
  href: string;
}

export interface GenderTileItem {
  id: string;
  title: string;
  href: string;
  desktopImage: string;
  mobileImage: string;
  ctaLabel: string;
  chips: GenderChip[];
}

export const GENDER_TILES: GenderTileItem[] = [
  {
    id: "male",
    title: "Đồ nam",
    href: "/nam",
    desktopImage:
      "https://mcdn.coolmate.me/uploads/2026/11/06/Group_2.jpg?aio=w-1280",
    mobileImage:
      "https://mcdn.coolmate.me/uploads/2026/11/05/Image1234_1.jpg?aio=w-768",
    ctaLabel: "Mua Ngay",
    chips: [
      { label: "Áo Thun", href: "/collection/ao-thun-nam" },
      { label: "Quần short", href: "/collection/quan-short-nam" },
      { label: "Đồ lót", href: "/collection/quan-lot-nam" },
      { label: "Áo khoác", href: "/collection/ao-khoac-nam" },
      { label: "Phụ kiện nam", href: "/collection/phu-kien-nam" },
      {
        label: "Thể thao",
        href: "/collection/coolmate-activewear?gender_type=male",
      },
    ],
  },
  {
    id: "female",
    title: "Đồ nữ",
    href: "/nu",
    desktopImage:
      "https://mcdn.coolmate.me/uploads/2026/11/06/wm.jpg?aio=w-1280",
    mobileImage:
      "https://mcdn.coolmate.me/uploads/2026/11/05/2.jpg?aio=w-768",
    ctaLabel: "Mua ngay",
    chips: [
      { label: "Áo", href: "/collection/ao-nu" },
      { label: "Quần", href: "/collection/quan-nu" },
      { label: "Bra & Singlet", href: "/collection/bra-singlet" },
      { label: "Áo khoác", href: "/collection/ao-khoac-nu" },
      {
        label: "Thể thao",
        href: "/collection/coolmate-activewear-nu?gender_type=female",
      },
      { label: "Quần Legging", href: "/collection/quan-legging" },
    ],
  },
];

