export interface CommunityStat {
  value: string;
  label: string;
}

export interface CommunityCardItem {
  id: string;
  href: string;
  image: string;
  alt: string;
  title: string;
  badge?: string;
  subtitle?: string;
  stats?: CommunityStat[];
  variant: "dark" | "light";
}

export const COMMUNITY_CONFIG = {
  title: "Cộng đồng Coolmate",
  ctaLabel: "Khám phá",
  ctaHref: "/community",
  nextAriaLabel: "Xem tiếp",
} as const;

export const COMMUNITY_ITEMS: CommunityCardItem[] = [
  {
    id: "community-motion",
    href: "/community",
    image: "https://mcdn.coolmate.me/uploads/2026/11/06/wm.jpg?aio=w-1280",
    alt: "More than a brand - We are a community in motion",
    title: "MORE THAN A BRAND — WE ARE A COMMUNITY IN MOTION",
    variant: "dark",
    stats: [
      { value: "70+", label: "CLB / Đối tác" },
      { value: "3", label: "Đại sứ" },
      { value: "40", label: "Bạn đồng hành" },
    ],
  },
  {
    id: "community-event",
    href: "/events",
    image: "https://mcdn.coolmate.me/uploads/2026/11/06/Group_2.jpg?aio=w-1280",
    alt: "Sự kiện tiếp theo sắp ra mắt",
    badge: "Sự kiện Coolmate",
    title: "Sự kiện tiếp theo sắp ra mắt",
    subtitle: "Để lại thông tin, Coolmate báo bạn đầu tiên",
    variant: "dark",
  },
  {
    id: "care-and-share",
    href: "/care-and-share",
    image:
      "https://mcdn.coolmate.me/uploads/2026/11/03/BST_Thu_Dong_2026.jpg?aio=w-768",
    alt: "Hành trình Care & Share",
    title: "Hành trình Care & Share",
    subtitle: "Một công ty không cần phải lớn mới có thể làm điều ý nghĩa",
    variant: "light",
  },
];
