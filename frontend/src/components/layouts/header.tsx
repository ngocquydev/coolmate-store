import Link from "next/link";
import { ChevronDown, Search, ShoppingBag, User } from "lucide-react";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import {
  HEADER_ACTIONS,
  HEADER_BRAND,
  HEADER_LANGUAGE,
  HEADER_NAV_ITEMS,
  HEADER_PROMO,
  HEADER_SALE_ITEM,
  HEADER_SEARCH,
  HEADER_TOP_LEFT_LINKS,
  HEADER_TOP_RIGHT_LINKS,
} from "./constants/header";

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full bg-white">
      {/* Top utility bar */}
      <div className="bg-top-bar text-[11px] font-medium text-white">
        <div className="mx-auto flex h-8 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="hidden items-center sm:flex">
            {HEADER_TOP_LEFT_LINKS.map((item, idx) => (
              <div key={item.href} className="flex items-center">
                {idx > 0 && (
                  <span className="mx-2.5 h-3 w-px bg-white/30" aria-hidden />
                )}
                <Link
                  href={item.href}
                  className="tracking-wide transition-opacity hover:opacity-80"
                >
                  {item.label}
                </Link>
              </div>
            ))}
          </div>

          <div className="ml-auto flex items-center">
            {HEADER_TOP_RIGHT_LINKS.map((item, idx) => (
              <div key={item.href} className="flex items-center">
                {idx > 0 && (
                  <span className="mx-2.5 h-3 w-px bg-white/30" aria-hidden />
                )}
                <Link
                  href={item.href}
                  className="transition-opacity hover:opacity-80"
                >
                  {item.label}
                </Link>
              </div>
            ))}
            <span className="mx-2.5 h-3 w-px bg-white/30" aria-hidden />
            <button
              type="button"
              className="flex items-center gap-1.5 transition-opacity hover:opacity-80"
              aria-label={HEADER_LANGUAGE.ariaLabel}
            >
              <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-red-600 text-[9px] text-yellow-300">
                ★
              </span>
              <span>{HEADER_LANGUAGE.label}</span>
              <ChevronDown className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Main header */}
      <div className="border-b border-zinc-200 bg-white">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          {/* Logo */}
          <Link
            href={HEADER_BRAND.href}
            className="flex shrink-0 flex-col items-center leading-none"
            aria-label={HEADER_BRAND.ariaLabel}
          >
            <svg
              viewBox="0 0 36 24"
              className="mb-1 h-5 w-8 text-black"
              fill="currentColor"
              aria-hidden
            >
              <path d="M12 2h12l-3 5H9l3-5Zm-6 7h12l-3 5H3l3-5Zm12 7h12l-3 5H15l3-5Z" />
            </svg>
            <span className="flex items-center gap-0.5 text-[11px] font-extrabold tracking-tight text-black">
              {HEADER_BRAND.prefix}
              <span className="rounded bg-black px-1 py-0.5 text-white">
                {HEADER_BRAND.suffix}
              </span>
            </span>
          </Link>

          {/* Navigation */}
          <nav className="hidden items-center gap-6 text-xs font-bold tracking-wide text-zinc-900 lg:flex">
            {HEADER_NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="whitespace-nowrap transition-colors hover:text-blue-700"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href={HEADER_SALE_ITEM.href}
              className="relative whitespace-nowrap text-red-600 transition-opacity hover:opacity-80"
            >
              <span className="absolute -top-3 -right-3 text-[10px] font-bold text-red-600">
                {HEADER_SALE_ITEM.badge}
              </span>
              {HEADER_SALE_ITEM.label}
            </Link>
          </nav>

          {/* Search & Actions */}
          <div className="flex items-center gap-3">
            <form
              action={HEADER_SEARCH.action}
              className="relative hidden w-48 items-center sm:flex md:w-56"
            >
              <input
                type="search"
                name="q"
                placeholder={HEADER_SEARCH.placeholder}
                className="h-9 w-full rounded-full border border-zinc-300 bg-white pr-9 pl-4 text-sm text-zinc-900 placeholder:text-zinc-500 focus:border-zinc-500 focus:outline-none"
              />
              <button
                type="submit"
                aria-label={HEADER_SEARCH.ariaLabel}
                className="absolute right-3 text-zinc-500 transition-colors hover:text-zinc-900"
              >
                <Search className="h-4 w-4" />
              </button>
            </form>

            <button
              type="button"
              aria-label={HEADER_SEARCH.ariaLabel}
              className="rounded-full p-2 text-zinc-800 transition-colors hover:bg-zinc-100 sm:hidden"
            >
              <Search className="h-5 w-5" />
            </button>

            <ThemeToggle />

            <Link
              href={HEADER_ACTIONS.account.href}
              aria-label={HEADER_ACTIONS.account.ariaLabel}
              className="rounded-full p-2 text-zinc-900 transition-colors hover:bg-zinc-100"
            >
              <User className="h-5 w-5 fill-current" />
            </Link>

            <Link
              href={HEADER_ACTIONS.cart.href}
              aria-label={HEADER_ACTIONS.cart.ariaLabel}
              className="rounded-full p-2 text-zinc-900 transition-colors hover:bg-zinc-100"
            >
              <ShoppingBag className="h-5 w-5 fill-current" />
            </Link>
          </div>
        </div>
      </div>

      {/* Promo bar */}
      <div className="bg-promo-bar px-4 py-2 text-center text-xs font-semibold text-white">
        <span>{HEADER_PROMO.text} </span>
        <Link
          href={HEADER_PROMO.href}
          className="ml-2 underline underline-offset-2 transition-opacity hover:opacity-85"
        >
          {HEADER_PROMO.ctaLabel}
        </Link>
      </div>
    </header>
  );
}
