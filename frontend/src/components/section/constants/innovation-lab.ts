export interface InnovationTechItem {
  id: string;
  badge: string;
  description: string;
  ctaLabel?: string;
  href: string;
  image: string;
  featured?: boolean;
}

export const INNOVATION_LAB_CONFIG = {
  titleLines: ["COOLMATE", "INNOVATION LAB"],
  description:
    "7 công nghệ vải, 7 cảm giác khác nhau. Chọn cảm giác bạn cần, xem ngay sản phẩm phù hợp.",
  ctaLabel: "KHÁM PHÁ INNOVATION LAB",
  ctaHref: "/innovation-lab",
} as const;

export const INNOVATION_TECH_ITEMS: InnovationTechItem[] = [
  {
    id: "reflect360",
    badge: "REFLECT360™",
    description: "Ánh đèn chiếu tới, bạn hiện ra từ mọi phía",
    ctaLabel: "Xem sản phẩm",
    href: "/innovation-lab/reflect360",
    image:
      "https://mcdn.coolmate.me/uploads/2026/11/27/ao-thun-chay-bo-phan-quang-pokemon-charizard_8.jpg?aio=w-700",
    featured: true,
  },
  {
    id: "exdry",
    badge: "EXDRY™",
    description: "Mồ hôi đi ra, cảm giác khô ở lại",
    href: "/innovation-lab/exdry",
    image:
      "https://mcdn.coolmate.me/uploads/2026/01/14/ao-polo-the-thao-nu-exdry-promax-Artboard_5-xanh-navy.jpg?aio=w-500",
  },
  {
    id: "zeromark",
    badge: "ZEROMARK™",
    description: "Không vết mồ hôi. Không rào cản.",
    href: "/innovation-lab/zeromark",
    image:
      "https://mcdn.coolmate.me/uploads/2026/11/05/collection-_0mark.jpg?aio=w-500",
  },
  {
    id: "exwarm",
    badge: "EXWARM™",
    description: "Ấm từ sợi, không từ độ dày",
    href: "/innovation-lab/exwarm",
    image:
      "https://mcdn.coolmate.me/uploads/2026/10/27/ao-giu-nhiet-nu-ex-warm-co-trung-den_15.jpg?aio=w-500",
  },
  {
    id: "uvx",
    badge: "UVX™",
    description: "Che nắng mà vẫn nhẹ, vẫn thoáng",
    href: "/innovation-lab/uvx",
    image:
      "https://mcdn.coolmate.me/uploads/2026/07/06/ao-khoac-nam-co-mu-daily-wear-truot-nuoc-chong-uv-fix-99_4.jpg?aio=w-500",
  },
  {
    id: "excool",
    badge: "EXCOOL™",
    description: "Mát ngay từ lần chạm đầu tiên",
    href: "/innovation-lab/excool",
    image:
      "https://mcdn.coolmate.me/uploads/September2025/combo-03-quan-lot-nam-trunk-excool-microfiber-seamless-khong-duong-may-xanh-navy-1.jpg?aio=w-500",
  },
  {
    id: "seamless",
    badge: "Seamless",
    description: "Bớt đường may, bớt cọ xát",
    href: "/innovation-lab/seamless",
    image:
      "https://mcdn.coolmate.me/uploads/2026/11/03/SEAMLESS_MOTION.jpg?aio=w-500",
  },
];

