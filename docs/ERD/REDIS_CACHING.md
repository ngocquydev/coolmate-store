# Coolmate Store — Redis Caching & Concurrency Design

Thiết kế tầng **Redis 7** (đã cấu hình trong `docker-compose.yml` và `REDIS_URL`) nhằm giảm tải cho PostgreSQL, tăng tốc độ phản hồi API và chống oversell khi Flash Sale.

---

## Sơ đồ kiến trúc Redis Caching

![Coolmate Store Redis Caching Architecture](./coolmate-redis-caching.png)

> File vector phóng to không vỡ nét: [coolmate-redis-caching.svg](./coolmate-redis-caching.svg)

---

## 1. Quy ước đặt tên Key

```text
coolmate:<domain>:<entity>:<identifier>
```

---

## 2. Chiến lược Caching theo nghiệp vụ

| Nghiệp vụ | Key Pattern | Kiểu dữ liệu | TTL | Chiến lược & Invalidation |
| :--- | :--- | :--- | :--- | :--- |
| **Trang chủ (Slider, BST, Bán chạy)** | `coolmate:home:sections` | `String (JSON)` | `10 phút` | **Cache-Aside.** Xóa key khi admin cập nhật sản phẩm nổi bật / BST. |
| **Cây danh mục** | `coolmate:categories:tree` | `String (JSON)` | `1 giờ` | **Cache-Aside.** Xóa key khi thêm/sửa/ẩn danh mục. |
| **Chi tiết sản phẩm** | `coolmate:product:slug:{slug}` | `String (JSON)` | `15 phút` | **Cache-Aside.** Xóa key khi sửa giá, biến thể hoặc ảnh sản phẩm. |
| **Flash Sale Stock (Chống oversell)** | `coolmate:flashsale:{id}:stock:{productId}` | `String (Int)` | Hết khung giờ + `1 giờ` | **Atomic `DECRBY` / `INCRBY`** (hoặc Lua script) kiểm tra tồn kho trước khi tạo order. |
| **Giỏ hàng khách vãng lai** | `coolmate:cart:session:{sessionId}` | `Hash` (`variantId -> qty`) | `7 ngày` | Gia hạn TTL mỗi lần thao tác; merge vào bảng `carts` khi user đăng nhập. |
| **Mã giảm giá (Voucher)** | `coolmate:voucher:{code}` | `Hash` | `30 phút` | Kiểm tra nhanh điều kiện & `used_count` trước khi chốt đơn. |
| **Refresh Token / Blacklist** | `coolmate:auth:refresh:{userId}` | `String` / `Set` | `7 ngày` | Thu hồi token khi user đăng xuất hoặc đổi mật khẩu. |
| **Rate Limit (Login / OTP)** | `coolmate:ratelimit:{ip}:{route}` | `String (Int)` | `60 giây` | Giới hạn số lần gọi API đăng nhập, quên mật khẩu, gửi OTP. |

---

## 3. Luồng chống Oversell cho Flash Sale

1. Trước khi mở khung giờ Flash Sale (`12:00 - 14:00`, `20:00 - 22:00`), worker đồng bộ `stock_limit - sold_count` từ bảng `flash_sale_items` lên Redis (`SET coolmate:flashsale:{id}:stock:{productId} {qty}`).
2. Khi user đặt hàng, backend chạy **Lua script** kiểm tra `qty >= requested` và `DECRBY` nguyên tử (atomic) trên Redis.
3. Nếu Redis trả về `< 0` -> trả lỗi hết hàng ngay lập tức mà không chạm vào PostgreSQL.
4. Nếu thành công -> tạo `orders` + `order_items` trong transaction PostgreSQL và cập nhật `sold_count`. Nếu transaction DB lỗi -> `INCRBY` hoàn lại tồn kho trên Redis.
