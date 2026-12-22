export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterGroup {
  title: string;
  links: FooterLink[];
}

export interface FooterStore {
  name: string;
  address: string;
  hours: string;
  directionHref: string;
}

export interface FooterOffice {
  name: string;
  address: string;
}

export const FOOTER_TOP = {
  heading: "COOLMATE lắng nghe bạn!",
  description:
    "Chúng tôi luôn trân trọng và mong đợi nhận được mọi ý kiến đóng góp từ khách hàng để có thể nâng cấp trải nghiệm dịch vụ và sản phẩm tốt hơn nữa.",
  ctaLabel: "ĐÓNG GÓP Ý KIẾN",
  ctaHref: "/feedback",
  hotlineLabel: "Hotline",
  hotlineValue: "1900.272737 - 028.7777.2737",
  hotlineHours: "(8:30 sáng đến 22:00 tối)",
  emailLabel: "Thắc mắc về đơn hàng & sản phẩm",
  emailValue: "Cool@coolmate.me",
  socials: [
    { label: "Facebook", short: "f", href: "https://facebook.com/coolmate.me" },
    { label: "Zalo", short: "Zalo", href: "https://zalo.me/coolmate" },
    {
      label: "TikTok",
      short: "Tik",
      href: "https://tiktok.com/@cool.coolmate",
    },
    {
      label: "Instagram",
      short: "IG",
      href: "https://instagram.com/coolmate.me",
    },
    { label: "YouTube", short: "YT", href: "https://youtube.com/@coolmate" },
  ],
} as const;

export const FOOTER_COLUMNS: FooterGroup[][] = [
  [
    {
      title: "CoolClub",
      links: [
        { label: "Tài khoản CoolClub", href: "/account/info" },
        { label: "Đăng kí thành viên", href: "/register" },
        { label: "Ưu đãi & Đặc quyền", href: "/coolclub" },
      ],
    },
    {
      title: "Tài liệu - Tuyển dụng",
      links: [
        { label: "Tuyển dụng", href: "/careers" },
        { label: "Đăng ký bản quyền", href: "/copyright" },
      ],
    },
  ],
  [
    {
      title: "Chính sách",
      links: [
        {
          label: "Chính sách đổi trả tại cửa hàng",
          href: "/policy/store-return",
        },
        {
          label: "Chính sách đổi trả 60 ngày online",
          href: "/policy/online-return",
        },
        { label: "Chính sách khuyến mãi", href: "/policy/promotion" },
        { label: "Chính sách bảo mật", href: "/policy/privacy" },
        { label: "Chính sách giao hàng", href: "/policy/shipping" },
        { label: "Chính sách giá", href: "/policy/pricing" },
        { label: "Chính sách thanh toán & hoàn tiền", href: "/policy/payment" },
        { label: "Tiếp nhận và xử lý khiếu nại", href: "/policy/complaint" },
        { label: "Điều kiện hạn chế", href: "/policy/restrictions" },
      ],
    },
    {
      title: "Coolmate.me",
      links: [
        { label: "Newsroom", href: "/newsroom" },
        { label: "Lịch sử thay đổi website", href: "/changelog" },
        { label: "Quản lý Cookie", href: "/cookies" },
      ],
    },
  ],
  [
    {
      title: "Chăm sóc khách hàng",
      links: [
        { label: "Cam kết trải nghiệm khách hàng", href: "/commitment" },
        { label: "Hỏi đáp - FAQs", href: "/faqs" },
        { label: "Hướng dẫn chọn size Nam", href: "/size-guide/male" },
        { label: "Hướng dẫn chọn size Nữ", href: "/size-guide/female" },
      ],
    },
    {
      title: "Khám phá",
      links: [
        { label: "Community Threads", href: "/community" },
        { label: "Blog", href: "/blog" },
      ],
    },
  ],
  [
    {
      title: "Về COOLMATE",
      links: [
        { label: "Quy tắc ứng xử của Coolmate", href: "/code-of-conduct" },
        { label: "Coolmate 101", href: "/coolmate-101" },
        { label: "DVKH xuất sắc", href: "/customer-service" },
        { label: "Câu chuyện về Coolmate", href: "/our-story" },
        { label: "Nhà máy", href: "/factories" },
        { label: "Công nghệ & Testing Lab", href: "/innovation-lab" },
        { label: "Care & Share", href: "/care-and-share" },
        { label: "Phát triển bền vững", href: "/sustainability" },
        { label: "Tầm nhìn 2030", href: "/vision-2030" },
      ],
    },
  ],
];

export const FOOTER_STORES: {
  title: string;
  directionLabel: string;
  viewAllLabel: string;
  viewAllHref: string;
  stores: FooterStore[];
  officesTitle: string;
  offices: FooterOffice[];
} = {
  title: "Hệ thống cửa hàng",
  directionLabel: "Chỉ đường",
  viewAllLabel: "Xem tất cả cửa hàng",
  viewAllHref: "/stores",
  stores: [
    {
      name: "Coolmate Hanoi Centre",
      address:
        "B2-34, Tầng B2, Hanoi Centre, 175 Nguyễn Thái Học, Đống Đa, Hà Nội",
      hours: "Mở cửa 9:00 – 22:00 hằng ngày",
      directionHref: "https://maps.google.com/?q=175+Nguyen+Thai+Hoc+Ha+Noi",
    },
    {
      name: "Coolmate Hồ Chí Minh",
      address:
        "Tầng 1, LOTTE Mart Nam Sài Gòn – 469 Nguyễn Hữu Thọ, P. Tân Hưng, TP.HCM",
      hours: "Mở cửa 9:00 – 22:00 hằng ngày",
      directionHref: "https://maps.google.com/?q=469+Nguyen+Huu+Tho+TP+HCM",
    },
  ],
  officesTitle: "Văn phòng & Trung tâm vận hành",
  offices: [
    {
      name: "Văn phòng Hà Nội:",
      address:
        "Tầng 3-4, Tòa nhà BMM, Km2, Đường Phùng Hưng, Phường Hà Đông, Thành phố Hà Nội",
    },
    {
      name: "Trung tâm vận hành Hà Nội:",
      address:
        "Lô C8, KCN Lại Yên, Xã Lại Yên, Huyện Hoài Đức, Thành phố Hà Nội",
    },
    {
      name: "Văn phòng và Trung tâm vận hành TP.HCM:",
      address:
        "Lô C3, đường D2, KCN Cát Lái, Thạnh Mỹ Lợi, TP. Thủ Đức, TP. Hồ Chí Minh",
    },
    {
      name: "Trung tâm R&D:",
      address:
        "T6-01, The Manhattan Vinhomes Grand Park, Long Bình, TP. Thủ Đức",
    },
  ],
};

export const FOOTER_LEGAL = {
  company: "@ CÔNG TY TNHH FASTECH ASIA",
  registration:
    "Mã số doanh nghiệp: 0108617038. Giấy chứng nhận đăng ký doanh nghiệp do Sở Kế hoạch và Đầu tư TP Hà Nội cấp lần đầu ngày 20/02/2019.",
  badges: [
    { id: "ncsc", label: "NCSC Tín Nhiệm Mạng" },
    { id: "dmca", label: "DMCA Protected" },
    { id: "cr", label: "CR IQC 2637.21" },
    { id: "bct", label: "Đã Thông Báo Bộ Công Thương" },
  ],
} as const;
