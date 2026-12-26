"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/stores/auth.store";

export default function ProfilePage() {
  const router = useRouter();
  const { user, isAuthenticated, isHydrated, logout } = useAuthStore();

  const handleLogout = async () => {
    await logout();
    router.push("/");
  };

  if (!isHydrated) {
    return (
      <main className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-5 py-16 text-center">
        <p className="text-sm text-neutral-500">
          Đang khôi phục phiên đăng nhập...
        </p>
      </main>
    );
  }

  if (!isAuthenticated || !user) {
    return (
      <main className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center gap-4 px-5 py-16 text-center">
        <h1 className="text-2xl font-bold text-neutral-900">
          Bạn chưa đăng nhập
        </h1>
        <p className="text-sm text-neutral-600">
          Vui lòng đăng nhập để xem thông tin tài khoản CoolClub của bạn.
        </p>
        <Link
          href="/"
          className="rounded-full bg-neutral-900 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-neutral-800"
        >
          Về trang chủ
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-3xl px-5 py-12">
      <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-200 pb-5">
          <div>
            <p className="text-xs font-semibold tracking-wider text-blue-600 uppercase">
              CoolClub • {user.coolclubTier}
            </p>
            <h1 className="mt-1 text-2xl font-bold text-neutral-900">
              {user.fullName}
            </h1>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="cursor-pointer rounded-full border border-neutral-300 px-5 py-2 text-sm font-semibold text-neutral-800 transition-colors hover:bg-neutral-100"
          >
            Đăng xuất
          </button>
        </div>

        <dl className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="rounded-xl bg-neutral-50 p-4">
            <dt className="text-xs text-neutral-500">Tên đăng nhập</dt>
            <dd className="mt-1 font-medium text-neutral-900">
              {user.username || "—"}
            </dd>
          </div>
          <div className="rounded-xl bg-neutral-50 p-4">
            <dt className="text-xs text-neutral-500">Email</dt>
            <dd className="mt-1 font-medium text-neutral-900">
              {user.email || "—"}
            </dd>
          </div>
          <div className="rounded-xl bg-neutral-50 p-4">
            <dt className="text-xs text-neutral-500">Số điện thoại</dt>
            <dd className="mt-1 font-medium text-neutral-900">
              {user.phone || "—"}
            </dd>
          </div>
          <div className="rounded-xl bg-neutral-50 p-4">
            <dt className="text-xs text-neutral-500">Số dư CoolCash</dt>
            <dd className="mt-1 font-semibold text-blue-600">
              {Number(user.coolcashBalance ?? 0).toLocaleString("vi-VN")}đ
            </dd>
          </div>
        </dl>
      </div>
    </main>
  );
}
