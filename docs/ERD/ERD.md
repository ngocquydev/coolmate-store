# Coolmate Store — Entity Relationship Diagram (ERD)

Thiết kế cơ sở dữ liệu quan hệ (**PostgreSQL + TypeORM**) cho hệ thống thương mại điện tử **Coolmate Store**, bao phủ toàn bộ 5 nhóm nghiệp vụ chính:

1. **Identity & CoolClub** (`users`, `user_addresses`)
2. **Product Catalog** (`categories`, `collections`, `products`, `product_collections`, `product_variants`, `product_images`)
3. **Promotions & Flash Sale** (`flash_sales`, `flash_sale_items`, `vouchers`)
4. **Shopping Cart** (`carts`, `cart_items`)
5. **Orders, Payments & Reviews** (`orders`, `order_items`, `payments`, `reviews`)

---

## Hình ảnh thiết kế ERD

![Coolmate Store ERD](./coolmate-erd.png)

> File vector phóng to không vỡ nét: [coolmate-erd.svg](./coolmate-erd.svg)

---

## Sơ đồ Mermaid ERD

```mermaid
erDiagram
    users ||--o{ user_addresses : "has"
    users ||--o| carts : "owns"
    users ||--o{ orders : "places"
    users ||--o{ reviews : "writes"

    categories ||--o{ categories : "parent_of"
    categories ||--o{ products : "categorizes"

    products ||--o{ product_collections : "belongs_to"
    collections ||--o{ product_collections : "contains"
    products ||--|{ product_variants : "has_variants"
    products ||--o{ product_images : "has_images"
    product_variants ||--o{ product_images : "variant_images"

    flash_sales ||--o{ flash_sale_items : "includes"
    products ||--o{ flash_sale_items : "featured_in"

    carts ||--o{ cart_items : "contains"
    product_variants ||--o{ cart_items : "added_to"

    user_addresses ||--o{ orders : "shipping_to"
    vouchers ||--o{ orders : "applied_to"
    orders ||--|{ order_items : "contains"
    product_variants ||--o{ order_items : "purchased_as"
    orders ||--o{ payments : "paid_by"
    orders ||--o{ reviews : "verified_by"
    products ||--o{ reviews : "receives"

    users {
        uuid id PK
        varchar email UK
        varchar phone UK
        varchar password_hash
        varchar full_name
        text avatar_url
        enum gender
        enum role
        enum auth_provider
        enum coolclub_tier
        decimal coolcash_balance
        boolean is_active
        timestamptz created_at
        timestamptz updated_at
    }

    user_addresses {
        serial id PK
        uuid user_id FK
        varchar recipient_name
        varchar phone
        varchar province
        varchar district
        varchar ward
        text street_address
        boolean is_default
    }

    categories {
        serial id PK
        int parent_id FK
        varchar name
        varchar slug UK
        enum gender
        text image_url
        int sort_order
        boolean is_active
    }

    collections {
        serial id PK
        varchar name
        varchar slug UK
        text description
        text desktop_banner_url
        text mobile_banner_url
        boolean is_featured
        timestamptz start_at
        timestamptz end_at
    }

    products {
        serial id PK
        int category_id FK
        varchar name
        varchar slug UK
        text description
        varchar material_tech
        decimal base_price
        decimal sale_price
        enum badge
        varchar promo_tag
        decimal rating_avg
        int review_count
        boolean is_active
        timestamptz created_at
        timestamptz updated_at
    }

    product_collections {
        int product_id PK,FK
        int collection_id PK,FK
    }

    product_variants {
        serial id PK
        int product_id FK
        varchar sku UK
        varchar color_name
        varchar color_hex
        text color_swatch_url
        varchar size
        decimal price
        decimal original_price
        int stock_qty
        boolean is_active
    }

    product_images {
        serial id PK
        int product_id FK
        int variant_id FK
        text url
        boolean is_primary
        boolean is_hover
        int sort_order
    }

    flash_sales {
        serial id PK
        varchar title
        timestamptz start_at
        timestamptz end_at
        boolean is_active
    }

    flash_sale_items {
        serial id PK
        int flash_sale_id FK
        int product_id FK
        decimal flash_price
        int discount_percent
        int stock_limit
        int sold_count
    }

    vouchers {
        serial id PK
        varchar code UK
        text description
        enum discount_type
        decimal discount_value
        decimal min_order_amount
        decimal max_discount_amount
        int usage_limit
        int used_count
        timestamptz start_at
        timestamptz end_at
        boolean is_active
    }

    carts {
        uuid id PK
        uuid user_id FK,UK
        varchar session_id UK
        timestamptz created_at
        timestamptz updated_at
    }

    cart_items {
        serial id PK
        uuid cart_id FK
        int variant_id FK
        int quantity
        boolean is_selected
        timestamptz added_at
    }

    orders {
        uuid id PK
        varchar order_code UK
        uuid user_id FK
        int address_id FK
        int voucher_id FK
        decimal subtotal
        decimal discount_amount
        decimal shipping_fee
        decimal coolcash_used
        decimal total_amount
        enum status
        enum payment_method
        enum payment_status
        text note
        timestamptz created_at
        timestamptz updated_at
    }

    order_items {
        serial id PK
        uuid order_id FK
        int variant_id FK
        varchar product_name_snapshot
        varchar color_snapshot
        varchar size_snapshot
        decimal unit_price
        int quantity
        decimal line_total
    }

    payments {
        uuid id PK
        uuid order_id FK
        enum provider
        varchar transaction_id UK
        decimal amount
        enum status
        timestamptz paid_at
    }

    reviews {
        serial id PK
        uuid user_id FK
        int product_id FK
        uuid order_id FK
        smallint rating
        text comment
        jsonb images_json
        boolean is_verified_purchase
        timestamptz created_at
    }
```

---

## Chi tiết thiết kế & Ghi chú kỹ thuật

| Nhóm | Bảng | Ghi chú thiết kế |
| :--- | :--- | :--- |
| **Identity & CoolClub** | `users`, `user_addresses` | Hỗ trợ đăng nhập đa kênh (`local`, `google`, `facebook`, `zalo`), hạng thành viên `CoolClub` và ví điểm hoàn tiền `coolcash_balance`. |
| **Catalog** | `categories`, `collections`, `products`, `product_collections`, `product_variants`, `product_images` | Danh mục phân cấp (`parent_id`) theo giới tính & thể thao; bộ sưu tập (BST Thu Đông, Dark Light, Innovation Lab) liên kết N:M; biến thể theo màu + size với `stock_qty`; ảnh hỗ trợ `is_primary` & `is_hover` theo màu. |
| **Promotions** | `flash_sales`, `flash_sale_items`, `vouchers` | Hỗ trợ khung giờ Flash Sale (`12:00 - 14:00`, `20:00 - 22:00`), giới hạn tồn kho sale (`stock_limit`/`sold_count`), mã giảm giá cố định hoặc phần trăm (`COOLNEW40K`). |
| **Cart** | `carts`, `cart_items` | Hỗ trợ cả khách vãng lai (`session_id`) lẫn user đăng nhập (`user_id`), có cờ `is_selected` giống chức năng chọn từng món trên trang `/cart`. |
| **Orders & Reviews** | `orders`, `order_items`, `payments`, `reviews` | `order_items` lưu snapshot tên/màu/size/đơn giá tại thời điểm mua để không bị sai lệch khi sản phẩm đổi giá; `reviews` gắn `order_id` để xác thực đã mua hàng. |

### Chiến lược chọn `UUID` vs `SERIAL (int tự tăng)`

| Loại khóa chính | Bảng áp dụng | Lý do tối ưu |
| :--- | :--- | :--- |
| **`uuid`** | `users`, `orders`, `payments`, `carts` | Bảo mật cao, chống đoán ID qua URL/API, ẩn quy mô đơn hàng/user, dễ sinh ID trước khi gọi cổng thanh toán (VNPay/MoMo) hoặc lưu guest cart trên Redis. |
| **`serial` / `int`** | `categories`, `collections`, `products`, `product_variants`, `product_images`, `product_collections`, `flash_sales`, `flash_sale_items`, `vouchers`, `user_addresses`, `cart_items`, `order_items`, `reviews` | Kích thước nhỏ (4 bytes thay vì 16 bytes), B-tree index gọn, JOIN nhanh hơn rõ rệt cho các bảng danh mục, sản phẩm, biến thể và bảng trung gian. |

### Index & Ràng buộc đề xuất (PostgreSQL)

- `UNIQUE (product_id, color_name, size)` trên `product_variants`
- `UNIQUE (cart_id, variant_id)` trên `cart_items`
- `UNIQUE (flash_sale_id, product_id)` trên `flash_sale_items`
- `UNIQUE (user_id, product_id, order_id)` trên `reviews`
- Index trên `products(category_id, is_active)`, `orders(user_id, created_at DESC)`, `vouchers(code, is_active)`
- Dùng **Redis** để cache danh sách sản phẩm trang chủ, đếm tồn kho Flash Sale (tránh oversell) và lưu session/rate-limit — xem chi tiết tại [REDIS_CACHING.md](./REDIS_CACHING.md).
