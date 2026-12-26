export interface CartItem {
  id: string;
  name: string;
  href: string;
  image: string;
  color: string;
  size: string;
  price: number;
  originalPrice?: number;
  quantity: number;
}

export const CART_CONFIG = {
  title: "Giỏ hàng của bạn",
  selectAllLabel: "Chọn tất cả",
  removeSelectedLabel: "Xóa đã chọn",
  emptyTitle: "Giỏ hàng đang trống",
  emptyDescription:
    "Hãy khám phá thêm các sản phẩm mới nhất từ Coolmate để lấp đầy giỏ hàng nhé!",
  continueShoppingLabel: "Tiếp tục mua sắm",
  continueShoppingHref: "/",
  summaryTitle: "Tóm tắt đơn hàng",
  voucherPlaceholder: "Nhập mã giảm giá (VD: COOLNEW40K)",
  applyVoucherLabel: "Áp dụng",
  subtotalLabel: "Tạm tính",
  discountLabel: "Giảm giá",
  shippingLabel: "Phí giao hàng",
  freeShippingLabel: "Miễn phí",
  freeShippingThreshold: 200000,
  shippingFee: 25000,
  totalLabel: "Tổng cộng",
  checkoutLabel: "TIẾN HÀNH ĐẶT HÀNG",
  vatNote: "Đã bao gồm VAT (nếu có)",
  voucherCode: "COOLNEW40K",
  voucherDiscount: 40000,
  voucherSuccess: "Đã áp dụng mã giảm giá 40.000đ",
  voucherInvalid: "Mã giảm giá không hợp lệ",
  decreaseQuantityAriaLabel: "Giảm số lượng",
  increaseQuantityAriaLabel: "Tăng số lượng",
  removeItemAriaPrefix: "Xóa",
} as const;

export const INITIAL_CART_ITEMS: CartItem[] = [
  {
    id: "cart-1",
    name: "Áo Phao Dày Ultrawarm Puffer Gile II",
    href: "/product/ao-phao-day-ultrawarm-puffer-gile-ii-new-2026?color=be",
    image:
      "https://mcdn.coolmate.me/uploads/2026/12/15/look-book-bryan-thumb_7_1.JPG?aio=w-700",
    color: "Be",
    size: "L",
    price: 517000,
    originalPrice: 699000,
    quantity: 1,
  },
  {
    id: "cart-2",
    name: "Combo 3 Quần Lót Nam Trunk Bamboo",
    href: "/product/combo-3-quan-lot-nam-trunk-bamboo-khang-khuan-2?color=den",
    image:
      "https://mcdn.coolmate.me/uploads/2026/07/11/combo-3-quan-lot-nam-trunk-bamboo-khang-khuan-2-fixthumb_2.jpg?aio=w-700",
    color: "Đen",
    size: "XL",
    price: 269000,
    originalPrice: 299000,
    quantity: 2,
  },
  {
    id: "cart-3",
    name: "Áo croptop Pickleball Drive Mesh Essentials",
    href: "/product/ao-crop-top-nu-pickle-ball-mesh-essentials?color=xanh-navy",
    image:
      "https://mcdn.coolmate.me/uploads/December2025/ao-croptop-pkb-mesh-essentials-6-xanh-navy_31.jpg?aio=w-700",
    color: "Navy",
    size: "M",
    price: 192000,
    originalPrice: 259000,
    quantity: 1,
  },
];
