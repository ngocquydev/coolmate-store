import { ArrowRight } from "lucide-react";
import Link from "next/link";

export function HomePage() {
  return (
    <section className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-4 py-16 sm:px-6 lg:px-8">
      <div className="max-w-2xl space-y-6">
        <h1 className="text-4xl font-bold tracking-tight text-zinc-900 sm:text-5xl">
          Khám phá bộ sưu tập mới nhất
        </h1>
        <p className="text-lg text-zinc-600">
          Sản phẩm chất lượng, giao hàng nhanh chóng và trải nghiệm mua sắm hiện đại.
        </p>
        <div className="flex items-center gap-4">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 rounded-full bg-zinc-900 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-zinc-800"
          >
            Mua sắm ngay
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

