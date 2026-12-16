# E-Commerce Frontend

Frontend của dự án E-Commerce được xây dựng với **Next.js 16**, **React 19**, **TypeScript** và **Tailwind CSS v4**.

## Công nghệ sử dụng

- **Framework:** Next.js 16 (App Router, `src/` directory)
- **UI & Styling:** Tailwind CSS v4, `tailwind-merge`, `clsx`, `lucide-react`
- **Code Quality:** TypeScript, ESLint, Prettier (`prettier-plugin-tailwindcss`)
- **Package Manager:** `pnpm`

## Cấu trúc thư mục

```text
src/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── layouts/
│   │   ├── header.tsx
│   │   └── footer.tsx
│   └── pages/
│       └── home.tsx
└── lib/
    └── utils.ts
```

## Cài đặt & Chạy dự án

```bash
# Cài đặt dependencies
pnpm install

# Chạy môi trường development
pnpm dev
```

Mở [http://localhost:3000](http://localhost:3000) trên trình duyệt để xem kết quả.

## Scripts

- `pnpm dev` — Chạy server development
- `pnpm build` — Build production
- `pnpm start` — Chạy bản build production
- `pnpm lint` — Kiểm tra lỗi ESLint
- `pnpm format` — Format code với Prettier
- `pnpm format:check` — Kiểm tra format với Prettier
