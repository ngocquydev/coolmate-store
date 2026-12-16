import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-zinc-200 bg-zinc-50">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-8 text-sm text-zinc-500 sm:flex-row sm:px-6 lg:px-8">
        <p>&copy; 2026 E-Store. All rights reserved.</p>
        <div className="flex items-center gap-6">
          <Link href="/about" className="transition-colors hover:text-zinc-900">
            Giới thiệu
          </Link>
          <Link href="/contact" className="transition-colors hover:text-zinc-900">
            Liên hệ
          </Link>
          <Link href="/policy" className="transition-colors hover:text-zinc-900">
            Chính sách
          </Link>
        </div>
      </div>
    </footer>
  );
}

