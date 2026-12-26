# Coolmate Store — E-Commerce Fullstack

Nền tảng thương mại điện tử **Coolmate Store** xây dựng theo kiến trúc **Next.js 16 + NestJS 12 + PostgreSQL 16 + Redis 7 + Docker**, tích hợp sẵn **Auth (JWT + Redis + Google OAuth2)**, **Swagger**, **Observability/Monitoring** và **CI/CD**.

---

## 1. Công nghệ sử dụng

- **Frontend (`frontend/`):** Next.js 16 (App Router), React 19, Tailwind CSS v4, Zustand, Axios, Lucide Icons, Zod, `next-themes`.
- **Backend (`backend/`):** NestJS 12, TypeORM, PostgreSQL (`pg`), Redis (`ioredis`), Passport (`local`, `jwt`, `google-oauth20`), `class-validator`, Swagger (`/api/docs`), Vitest, Oxlint.
- **Monitoring & Observability (`monitoring/`):** Prometheus, Grafana (auto-provisioned), Loki + Promtail, Alertmanager, Postgres/Redis Exporters *(chỉ bật ở `production`)*.
- **Infra & Quality:** Docker Compose, GitHub Actions CI (`.github/workflows/ci.yml`), Husky `pre-push` (chặn push thẳng lên `main`).

---

## 2. Cấu trúc thư mục

```text
E-commerce/
├── frontend/                     # Next.js 16 Storefront (:3001)
├── backend/                      # NestJS 12 REST API (:3000)
│   └── src/v1/
│       ├── common/               # Config (env, db, monitoring), middleware, utils
│       ├── modules/              # Auth (JWT, Refresh, Google OAuth2), Users, Redis
│       └── monitoring/           # JSON Logger, PII Masking, Prometheus Metrics, Health
├── monitoring/                   # Cấu hình Prometheus, Alertmanager, Loki, Promtail, Grafana
├── docs/
│   ├── ERD/                      # Thiết kế ERD & Redis Caching (SVG/PNG + MD)
│   └── monitoring/               # Kiến trúc Monitoring & Observability
├── docker-compose.yml            # PostgreSQL (:5432), Redis (:6379), Frontend
├── docker-compose.monitoring.yml # Stack Monitoring (profile: production)
└── .env.example                  # Mẫu biến môi trường
```

---

## 3. Tài liệu kiến trúc

- **Cơ sở dữ liệu (ERD):** [docs/ERD/ERD.md](./docs/ERD/ERD.md)
- **Chiến lược Redis Caching & Flash Sale:** [docs/ERD/REDIS_CACHING.md](./docs/ERD/REDIS_CACHING.md)
- **Hệ thống Monitoring & Observability:** [docs/monitoring/MONITORING.md](./docs/monitoring/MONITORING.md)

---

## 4. Hướng dẫn chạy Local

### Bước 1: Tạo file biến môi trường
```powershell
Copy-Item .env.example .env.local
```
Điền thông tin PostgreSQL, Redis, `JWT_SECRET`, `JWT_REFRESH_SECRET` (và `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` nếu dùng Google OAuth2) vào `.env.local`.

### Bước 2: Khởi động PostgreSQL & Redis bằng Docker
```powershell
docker compose --env-file .env.local up -d postgres redis
```

### Bước 3: Cài dependencies & chạy ứng dụng
```powershell
# Cài packages
pnpm --dir backend install
pnpm --dir frontend install

# Chạy Backend (http://localhost:3000 | Swagger: http://localhost:3000/api/docs)
pnpm --dir backend start:dev

# Chạy Frontend (http://localhost:3001)
pnpm --dir frontend dev
```

---

## 5. Chạy Monitoring Stack (Production)

```powershell
# Bật DB + Redis + Prometheus (:9090) + Loki (:3100) + Grafana (:3002) + Alertmanager (:9093)
docker compose -f docker-compose.yml -f docker-compose.monitoring.yml --profile production --env-file .env.local up -d

# Chạy Backend ở chế độ production để bật JSON Logger & /metrics
$env:NODE_ENV="production"; pnpm --dir backend run start:prod
```

---

## 6. Lệnh kiểm tra (CI Local)

```powershell
# Backend: Typecheck, Lint, Unit Test, Build
pnpm --dir backend exec tsc --noEmit; pnpm --dir backend run lint; pnpm --dir backend test; pnpm --dir backend run build

# Frontend: Typegen, Typecheck, Lint, Prettier
pnpm --dir frontend exec next typegen; pnpm --dir frontend exec tsc --noEmit; pnpm --dir frontend run lint; pnpm --dir frontend run format:check
```
