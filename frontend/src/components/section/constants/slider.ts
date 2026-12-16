export interface SliderItem {
  id: string;
  desktopImage: string;
  mobileImage: string;
  alt: string;
  href: string;
}

export const HERO_SLIDER_CONFIG = {
  ariaLabel: "Hero Banner Slideshow",
  prevAriaLabel: "Previous slide",
  nextAriaLabel: "Next slide",
  slideAriaPrefix: "Slide",
  autoPlayMs: 5000,
  desktopMediaQuery: "(min-width: 768px)",
  desktopWidth: 2048,
  desktopHeight: 787,
  mobileWidth: 672,
  mobileHeight: 275,
} as const;

export const HERO_SLIDES: SliderItem[] = [
  {
    id: "slide-1",
    desktopImage:
      "https://mcdn.coolmate.me/uploads/2026/12/12/hero__Xmas.jpg?aio=w-2048",
    mobileImage:
      "https://mcdn.coolmate.me/uploads/2026/12/12/Xmas_2026_mobi.jpg?aio=w-672",
    alt: "Hero banner 1",
    href: "/collection/coolmate-xmas-2026",
  },
  {
    id: "slide-2",
    desktopImage:
      "https://mcdn.coolmate.me/uploads/2026/12/10/hero_banner-desk.jpg?aio=w-2048",
    mobileImage:
      "https://mcdn.coolmate.me/uploads/2026/12/10/hero_banner-desk-1.jpg?aio=w-672",
    alt: "Hero banner 2",
    href: "/collection/bst-marvel-dark-light",
  },
  {
    id: "slide-3",
    desktopImage:
      "https://mcdn.coolmate.me/uploads/2026/10/27/hero-home-desk.jpg?aio=w-2048",
    mobileImage:
      "https://mcdn.coolmate.me/uploads/2026/10/27/hero-mobi-2_1.jpg?aio=w-672",
    alt: "Hero banner 3",
    href: "/collection/do-thu-dong",
  },
  {
    id: "slide-4",
    desktopImage:
      "https://mcdn.coolmate.me/uploads/2026/12/11/_Hero_banner_1.jpg?aio=w-2048",
    mobileImage:
      "https://mcdn.coolmate.me/uploads/2026/12/11/a_1.jpg?aio=w-672",
    alt: "Hero banner 4",
    href: "/collection/pokemon-on-the-run",
  },
  {
    id: "slide-5",
    desktopImage:
      "https://mcdn.coolmate.me/uploads/2026/11/17/as.jpg?aio=w-2048",
    mobileImage:
      "https://mcdn.coolmate.me/uploads/2026/11/17/Frame_87976_1.jpg?aio=w-672",
    alt: "Hero banner 5",
    href: "/collection/khanh-huyen-x-coolmate",
  },
];
