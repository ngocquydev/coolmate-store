export interface FeaturedCollectionItem {
  id: string;
  title: string;
  image: string;
  href: string;
}

export const FEATURED_COLLECTIONS_CONFIG = {
  title: "Bộ sưu tập nổi bật",
  viewAllLabel: "Xem tất cả",
  viewAllHref: "/highlight-collections",
  ctaLabel: "Khám phá",
} as const;

export const FEATURED_COLLECTIONS: FeaturedCollectionItem[] = [
  {
    id: "do-thu-dong",
    title: "BST Thu Đông 2026",
    image:
      "https://mcdn.coolmate.me/uploads/2026/11/03/BST_Thu_Dong_2026.jpg?aio=w-768",
    href: "/collection/do-thu-dong",
  },
  {
    id: "bst-marvel-dark-light",
    title: "BST Dark Light - Marvel Doomsday",
    image:
      "https://mcdn.coolmate.me/uploads/2026/12/10/TRONG_BST-_DESK.jpg?aio=w-768",
    href: "/collection/bst-marvel-dark-light",
  },
  {
    id: "pokemon-on-the-run",
    title: "Pokémon - On The Run",
    image:
      "https://mcdn.coolmate.me/uploads/2026/12/01/Frame_87961_1.jpg?aio=w-768",
    href: "/collection/pokemon-on-the-run",
  },
  {
    id: "pokemon-on-the-day",
    title: "BST POKÉMON - ON THE DAY",
    image: "https://mcdn.coolmate.me/uploads/2026/11/06/Doc_1.jpg?aio=w-768",
    href: "/collection/pokemon-on-the-day",
  },
  {
    id: "jack-munro-x-coolmate",
    title: "JACK MUNRO X COOLMATE",
    image:
      "https://mcdn.coolmate.me/uploads/2026/12/07/23-11-26_COOLMATE-JACKMUNRO11741_1_1.jpg?aio=w-768",
    href: "/collection/jack-munro-x-coolmate",
  },
  {
    id: "khanh-huyen-x-coolmate",
    title: "KHÁNH HUYỀN × COOLMATE",
    image: "https://mcdn.coolmate.me/uploads/2026/12/02/img_1.jpg?aio=w-768",
    href: "/collection/khanh-huyen-x-coolmate",
  },
  {
    id: "an-truong-x-coolmate",
    title: "AN TRƯƠNG X COOLMATE",
    image:
      "https://mcdn.coolmate.me/uploads/2026/11/05/CM-05630_1.jpg?aio=w-768",
    href: "/an-truong-x-coolmate",
  },
  {
    id: "bst-the-martian",
    title: "DƯƠNG QUỐC HOÀNG X COOLMATE",
    image:
      "https://mcdn.coolmate.me/uploads/2026/11/03/DUONG_QUOC_HOANG_X_COOLMATE.jpg?aio=w-768",
    href: "/collection/bst-the-martian",
  },
  {
    id: "seamless-motion",
    title: "SEAMLESS MOTION",
    image:
      "https://mcdn.coolmate.me/uploads/2026/11/03/SEAMLESS_MOTION.jpg?aio=w-768",
    href: "/collection/seamless-motion",
  },
  {
    id: "hello-kitty",
    title: "BST HELLO KITTY",
    image:
      "https://mcdn.coolmate.me/uploads/2026/11/03/BST_HELLO_KITTY.jpg?aio=w-768",
    href: "/collection/hello-kitty",
  },
  {
    id: "zero-mark-collection",
    title: "ZEROMARK Collection",
    image:
      "https://mcdn.coolmate.me/uploads/2026/11/05/collection-_0mark.jpg?aio=w-768",
    href: "/collection/zero-mark-collection",
  },
];
