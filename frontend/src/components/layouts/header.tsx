import Link from "next/link";
import { ShoppingBag, Search, User } from "lucide-react";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="text-xl font-bold tracking-tight text-zinc-900">
          E-Store
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-medium text-zinc-600 md:flex">
          <Link href="/" className="transition-colors hover:text-zinc-900">
            Trang chủ
          </Link>
          <Link href="/products" className="transition-colors hover:text-zinc-900">
            Sản phẩm
          </Link>
          <Link href="/categories" className="transition-colors hover:text-zinc-900">
            Danh mục
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            aria-label="Tìm kiếm"
            className="rounded-full p-2 text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-900"
          >
            <Search className="h-5 w-5" />
          </button>
          <button
            type="button"
            aria-label="Tài khoản"
            className="rounded-full p-2 text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-900"
          >
            <User className="h-5 w-5" />
          </button>
          <button
            type="button"
            aria-label="Giỏ hàng"
            className="relative rounded-full p-2 text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-900"
          >
            <ShoppingBag className="h-5 w-5" />
          </button>
        </div>
      </div>
    </header>
  );
}

