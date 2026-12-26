"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ChevronDown,
  Search,
  ShoppingBag,
  User,
} from "lucide-react";
import { useAuthStore } from "@/stores/auth.store";
import { AccountDrawer } from "@/components/modals/account-drawer";
import { AuthModal } from "@/components/modals/auth-modal";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { cn } from "@/lib/utils";
import {
  HEADER_ACTIONS,
  HEADER_BRAND,
  HEADER_LANGUAGE,
  HEADER_MEGA_MENUS,
  HEADER_NAV_ITEMS,
  HEADER_PROMO,
  HEADER_SALE_ITEM,
  HEADER_SEARCH,
  HEADER_TOP_LEFT_LINKS,
  HEADER_TOP_RIGHT_LINKS,
} from "./constants/header";

export function Header() {
  const [authOpen, setAuthOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { isAuthenticated, user } = useAuthStore();
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const megaMenu = activeMenu ? HEADER_MEGA_MENUS[activeMenu] : undefined;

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
              <span className="inline-flex size-4 items-center justify-center rounded-full bg-red-600 text-[9px] text-yellow-300">
                ★
              </span>
              <span>{HEADER_LANGUAGE.label}</span>
              <ChevronDown className="size-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Main header */}
      <div
        className="relative border-b border-zinc-200 bg-white"
        onMouseLeave={() => setActiveMenu(null)}
      >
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
          <nav className="hidden h-full items-center gap-6 text-xs font-bold tracking-wide text-zinc-900 lg:flex">
            {HEADER_NAV_ITEMS.map((item) => {
              const isActive = activeMenu === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onMouseEnter={() =>
                    setActiveMenu(
                      HEADER_MEGA_MENUS[item.href] ? item.href : null
                    )
                  }
                  className={cn(
                    "relative flex h-full items-center whitespace-nowrap transition-colors hover:text-blue-700",
                    isActive &&
                      "text-blue-700 after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-black"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href={HEADER_SALE_ITEM.href}
              onMouseEnter={() => setActiveMenu(null)}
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
                <Search className="size-4" />
              </button>
            </form>

            <button
              type="button"
              aria-label={HEADER_SEARCH.ariaLabel}
              className="rounded-full p-2 text-zinc-800 transition-colors hover:bg-zinc-100 sm:hidden"
            >
              <Search className="size-5" />
            </button>

            <ThemeToggle />

            {isAuthenticated && user ? (
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                aria-label={`${HEADER_ACTIONS.account.authenticatedAriaPrefix} ${user.fullName || user.username || HEADER_ACTIONS.account.authenticatedFallbackName}`}
                aria-haspopup="dialog"
                aria-expanded={drawerOpen}
                className="flex size-9 cursor-pointer items-center justify-center rounded-full border-2 border-[#2f5acf] bg-[#eef2ff] text-[#2f5acf] transition-colors hover:bg-[#dfe7ff]"
              >
                <User className="size-4.5 stroke-[2.25]" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setAuthOpen(true)}
                aria-label={HEADER_ACTIONS.account.ariaLabel}
                className="cursor-pointer rounded-full p-2 text-zinc-900 transition-colors hover:bg-zinc-100"
              >
                <User className="size-5 fill-current" />
              </button>
            )}

            <Link
              href={HEADER_ACTIONS.cart.href}
              aria-label={HEADER_ACTIONS.cart.ariaLabel}
              className="rounded-full p-2 text-zinc-900 transition-colors hover:bg-zinc-100"
            >
              <ShoppingBag className="size-5 fill-current" />
            </Link>
          </div>
        </div>

        {/* Mega Menu Dropdown */}
        {megaMenu && (
          <div className="absolute inset-x-0 top-full z-50 hidden border-t border-zinc-200 bg-white shadow-xl lg:block">
            <div className="mx-auto flex max-w-7xl">
              {/* Left Content */}
              <div className="flex flex-1 flex-col justify-between">
                {megaMenu.type === "columns" ? (
                  <div className="grid grid-cols-5 gap-6 px-8 py-7">
                    {megaMenu.columns.map((col) => (
                      <div key={col.title} className="space-y-3">
                        <Link
                          href={col.href}
                          onClick={() => setActiveMenu(null)}
                          className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wide text-zinc-900 uppercase hover:text-blue-700"
                        >
                          {col.title}
                          <ArrowRight className="size-3.5 text-blue-700" />
                        </Link>
                        {col.links.length > 0 && (
                          <ul className="space-y-2 text-xs text-zinc-600">
                            {col.links.map((link) => (
                              <li key={link.href}>
                                <Link
                                  href={link.href}
                                  onClick={() => setActiveMenu(null)}
                                  className={cn(
                                    "transition-colors hover:text-blue-700",
                                    link.highlight === "blue" &&
                                      "font-semibold text-blue-700",
                                    link.highlight === "bold" &&
                                      "font-semibold text-zinc-900"
                                  )}
                                >
                                  {link.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="grid grid-cols-2 divide-x divide-zinc-200 py-7">
                    {megaMenu.groups.map((group) => (
                      <div key={group.title} className="space-y-4 px-8">
                        <Link
                          href={group.href}
                          onClick={() => setActiveMenu(null)}
                          className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wide text-zinc-900 uppercase hover:text-blue-700"
                        >
                          {group.title}
                          <ArrowRight className="size-3.5 text-blue-700" />
                        </Link>
                        <div className="grid grid-cols-2 gap-x-4 gap-y-3">
                          {group.items.map((sport) => (
                            <Link
                              key={sport.href}
                              href={sport.href}
                              onClick={() => setActiveMenu(null)}
                              className="group flex items-center gap-2.5 text-xs text-zinc-700 hover:text-blue-700"
                            >
                              <div className="relative size-8 shrink-0 overflow-hidden rounded-full bg-zinc-100">
                                <Image
                                  src={sport.image}
                                  alt={sport.label}
                                  fill
                                  sizes="32px"
                                  className="object-cover"
                                />
                              </div>
                              <span className="leading-snug font-medium">
                                {sport.label}
                              </span>
                            </Link>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Bottom Bar */}
                <div className="flex items-center gap-6 border-t border-zinc-100 bg-zinc-50 px-8 py-3.5 text-xs">
                  <span className="font-medium text-zinc-500 uppercase">
                    {megaMenu.bottomLabel}
                  </span>
                  <div className="flex flex-wrap items-center gap-5 font-bold text-zinc-900 uppercase">
                    {megaMenu.bottomLinks.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={() => setActiveMenu(null)}
                        className="transition-colors hover:text-blue-700"
                      >
                        {link.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Promo Cards */}
              <div className="flex w-64 shrink-0 flex-col gap-3 border-l border-zinc-200 p-5">
                {megaMenu.promos.map((promo) => (
                  <Link
                    key={promo.href}
                    href={promo.href}
                    onClick={() => setActiveMenu(null)}
                    className="group relative aspect-16/10 overflow-hidden rounded-lg bg-zinc-100"
                  >
                    <Image
                      src={promo.image}
                      alt={promo.title}
                      fill
                      sizes="240px"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-black/75 via-transparent to-transparent" />
                    <span className="absolute inset-x-3 bottom-2.5 text-xs/tight font-bold text-white">
                      {promo.title}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}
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

      <AuthModal open={authOpen} onClose={() => setAuthOpen(false)} />
      <AccountDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
    </header>
  );
}
