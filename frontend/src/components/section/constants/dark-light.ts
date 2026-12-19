export interface MixMatchItem {
  id: string;
  label: string;
  image: string;
  href: string;
  copyright: string;
}

export const MIX_MATCH_CONFIG = {
  eyebrow: "DARK LIGHT COLLECTION",
  title: "MIX & MATCH",
  ctaLabel: "Mua ngay",
} as const;

export const MIX_MATCH_ITEMS: MixMatchItem[] = [
  {
    id: "bo-01-dr-doom",
    label: "BỘ 01 - DR. DOOM",
    image:
      "https://mcdn.coolmate.me/uploads/2026/12/10/TRONG_BST-_DESK.jpg?aio=w-768",
    href: "/collection/bst-marvel-dark-light?character=dr-doom",
    copyright: "© 2026 MARVEL",
  },
  {
    id: "bo-02-black-panther",
    label: "BỘ 02 - BLACK PANTHER",
    image:
      "https://mcdn.coolmate.me/uploads/2026/12/10/hero_banner-desk-1.jpg?aio=w-768",
    href: "/collection/bst-marvel-dark-light?character=black-panther",
    copyright: "© 2026 MARVEL",
  },
  {
    id: "bo-03-iron-man",
    label: "BỘ 03 - IRON MAN",
    image:
      "https://mcdn.coolmate.me/uploads/2026/12/07/ao-ni-nam-all-day-sweatshirt-den-new_12.jpg?aio=w-700",
    href: "/collection/bst-marvel-dark-light?character=iron-man",
    copyright: "© 2026 MARVEL",
  },
  {
    id: "bo-04-thor",
    label: "BỘ 04 - THOR",
    image:
      "https://mcdn.coolmate.me/uploads/2026/12/04/quan-lot-nam-trunk-marvel-dl-thor_12.jpg?aio=w-700",
    href: "/collection/bst-marvel-dark-light?character=thor",
    copyright: "© 2026 MARVEL",
  },
  {
    id: "bo-05-spider-man",
    label: "BỘ 05 - SPIDER-MAN",
    image:
      "https://mcdn.coolmate.me/uploads/October2025/ao-ni-nam-all-day-hoodie-3-do_91.jpg?aio=w-700",
    href: "/collection/bst-marvel-dark-light?character=spider-man",
    copyright: "© 2026 MARVEL",
  },
];

export const DOOMSDAY_VAULT_CONFIG = {
  eyebrow: "SPECIAL BOX",
  titleLines: ["GET YOUR", "DOOMSDAY VAULT"],
  description:
    "Lên đồ trọn bộ Doctor Doom trước giờ công chiếu — “đồng phục ra rạp” của fan Marvel Việt.",
  price: "459.000đ",
  ctaLabel: "SỞ HỮU NGAY",
  href: "/product/doomsday-vault-special-box",
  image:
    "https://mcdn.coolmate.me/uploads/2026/12/10/TRONG_BST-_DESK.jpg?aio=w-768",
  imageAlt: "Dark Light Collection - Doomsday Vault Special Box",
} as const;

