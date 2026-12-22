# Coolmate Store — Monitoring & Observability Architecture

Thiết kế hệ thống **Monitoring, Logging & Alerting** chuẩn Production cho **Coolmate Store** (**Next.js 16 + NestJS 12 + PostgreSQL 16 + Redis 7 + Docker**), xây dựng dựa trên **3 trụ cột Observability** (Metrics – Logs – Health/Traces) và **4 Golden Signals** (Latency, Traffic, Errors, Saturation).

---

## Sơ đồ kiến trúc Monitoring

![Coolmate Store Monitoring Architecture](./coolmate-monitoring.png)

> File vector phóng to không vỡ nét: [coolmate-monitoring.svg](./coolmate-monitoring.svg)

---

## 1. Ba trụ cột Observability

### 1.1 Metrics (Prometheus + Exporters)
| Nguồn thu thập | Cơ chế / Exporter | Chỉ số quan trọng (Key Metrics) |
| :--- | :--- | :--- |
| **NestJS API (`backend`)** | `prom-client` expose `GET /metrics` (scrape 15s) | RPS theo route, độ trễ **p50 / p95 / p99** (`http_request_duration_seconds`), tỉ lệ lỗi `4xx/5xx`, CPU/Heap/Event Loop lag, **Business Metrics** (`orders_created_total`, `flash_sale_rejected_total`, `redis_cache_hit_total`). |
| **PostgreSQL 16** | `postgres_exporter` (`:9187`) | Active connections / max connections, query latency, cache hit ratio, deadlocks, dung lượng bảng/index. |
| **Redis 7** | `redis_exporter` (`:9121`) | Memory used vs maxmemory, keyspace hit/miss ratio, evicted keys, blocked clients, command/sec (đặc biệt lúc Flash Sale). |
| **Container / Host** | `cAdvisor` (tùy chọn khi deploy) | CPU%, RAM%, Network I/O, Disk I/O từng container Docker. |

### 1.2 Logs (Structured JSON → Promtail → Grafana Loki)
- **Format chuẩn JSON** trên NestJS (`nestjs-pino` hoặc `winston` + `winston-daily-rotate-file`):
  ```json
  {
    "level": "info",
    "timestamp": "2026-12-22T15:30:00.123Z",
    "requestId": "req_9f8a2c1e",
    "userId": "uuid-...",
    "method": "POST",
    "path": "/v1/orders",
    "statusCode": 201,
    "durationMs": 42
  }
  ```
- **Bảo mật dữ liệu (PII Masking):** Tự động ẩn `password`, `authorization`, `cookie`, `otp`, `cardNumber` trước khi ghi log.
- **Lưu trữ 2 tầng:**
  - **Loki (14–30 ngày):** Promtail đọc log từ Docker stdout / file `backend/logs/*.log` và đẩy lên Grafana Loki để lọc nhanh theo `requestId`, `level="error"`, `path`.
  - **PostgreSQL `audit_logs` (lâu dài):** Lưu lịch sử thao tác nghiệp vụ (sửa giá, đổi trạng thái đơn hàng, hoàn tiền, chỉnh sửa voucher).

### 1.3 Health Check & Error Tracking
- **Deep Health Check (`GET /healthy`):** Kiểm tra trực tiếp PostgreSQL (`SELECT 1`), Redis (`PING`), và trạng thái bộ nhớ Heap → trả `200 OK` hoặc `503 Service Unavailable`.
- **Exception Tracking (`Sentry` / `OpenTelemetry`):** Gom nhóm stack trace lỗi chưa xử lý (`500 Internal Server Error`), gắn `requestId` để đối chiếu thẳng sang log trên Loki.

---

## 2. Quy hoạch Cổng dịch vụ (Docker Compose)

| Service | Cổng (Port) | Vai trò |
| :--- | :---: | :--- |
| `backend` (NestJS) | `3000` | API chính + `/healthy` + `/metrics` |
| `frontend` (Next.js) | `3001` | Giao diện Storefront |
| `postgres` | `5432` | Cơ sở dữ liệu chính |
| `redis` | `6379` | Cache, Flash Sale lock, Rate limit |
| `grafana` | `3002` | Dashboard tổng hợp (Metrics + Logs) |
| `prometheus` | `9090` | Time-series database lưu Metrics |
| `loki` | `3100` | Log aggregation server |
| `alertmanager` | `9093` | Gom nhóm & gửi cảnh báo |
| `postgres-exporter` | `9187` | Xuất metrics PostgreSQL |
| `redis-exporter` | `9121` | Xuất metrics Redis |

---

## 3. Ngưỡng cảnh báo đề xuất (Alerting Rules)

| Cảnh báo | Điều kiện kích hoạt | Mức độ | Kênh thông báo |
| :--- | :--- | :---: | :--- |
| **API Down** | `up{job="nestjs-backend"} == 0` trong `30s` | Critical | Telegram + Email |
| **High 5xx Rate** | Tỉ lệ lỗi `5xx` > `2%` trong `5 phút` | Critical | Telegram |
| **High API Latency** | Độ trễ **p95** > `500ms` liên tục `5 phút` | Warning | Telegram / Slack |
| **DB Connection Saturation** | PostgreSQL connections > `85%` giới hạn | Critical | Telegram |
| **Redis Memory High** | Redis memory > `80%` hoặc `evicted_keys > 0` | Warning | Telegram / Slack |
| **Flash Sale Error Spike** | Lỗi rollback tồn kho Redis > `5 lần / phút` | Critical | Telegram |

---

## 4. Lộ trình triển khai đề xuất

1. **Phase 1 (Nền tảng):** Nâng cấp `GET /healthy` kiểm tra DB + Redis thật; thêm Structured JSON Logger + `requestId` Middleware + `GET /metrics` (`prom-client`) trong NestJS.
2. **Phase 2 (Monitoring Stack):** Thêm `prometheus`, `loki`, `promtail`, `grafana` (kèm auto-provision datasource & dashboard mẫu) vào `docker-compose.yml`.
3. **Phase 3 (Alerting & Audit):** Thêm `postgres-exporter`, `redis-exporter`, `alertmanager` (gửi cảnh báo về Telegram/Slack) và bảng `audit_logs` trong PostgreSQL.
