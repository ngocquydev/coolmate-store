export interface BenefitItem {
  id: string;
  icon: "percent" | "truck" | "return";
  title: string;
  ctaLabel: string;
  href: string;
}

export const BENEFITS_ITEMS: BenefitItem[] = [
  {
    id: "coolclub",
    icon: "percent",
    title: "Hoàn tiền đến 7% cho thành viên CoolClub",
    ctaLabel: "Tìm hiểu thêm",
    href: "/coolclub",
  },
  {
    id: "freeship",
    icon: "truck",
    title: "Miễn phí ship cho đơn từ 200k",
    ctaLabel: "Tìm hiểu thêm",
    href: "/shipping-policy",
  },
  {
    id: "return-60",
    icon: "return",
    title: "Đổi trả miễn phí trong vòng 60 ngày",
    ctaLabel: "Tìm hiểu thêm",
    href: "/return-policy",
  },
];
