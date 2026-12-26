"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { formatCurrency } from "@/utils/format-currency";
import {
  CART_CONFIG,
  INITIAL_CART_ITEMS,
  type CartItem,
} from "./constants/cart";

export function CartPage() {
  const [items, setItems] = useState<CartItem[]>(INITIAL_CART_ITEMS);
  const [selectedIds, setSelectedIds] = useState<string[]>(
    INITIAL_CART_ITEMS.map((item) => item.id)
  );
  const [appliedDiscount, setAppliedDiscount] = useState(0);
  const [voucherMessage, setVoucherMessage] = useState<{
    text: string;
    type: "success" | "error";
  } | null>(null);

  const { register: registerVoucher, handleSubmit: handleVoucherSubmit } =
    useForm<{ voucherCode: string }>({
      defaultValues: { voucherCode: "" },
    });

  const allSelected = items.length > 0 && selectedIds.length === items.length;

  const toggleSelectAll = () => {
    setSelectedIds(allSelected ? [] : items.map((item) => item.id));
  };

  const toggleSelectItem = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const updateQuantity = (id: string, delta: number) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity + delta) }
          : item
      )
    );
  };

  const removeItem = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
    setSelectedIds((prev) => prev.filter((item) => item !== id));
  };

  const removeSelected = () => {
    setItems((prev) => prev.filter((item) => !selectedIds.includes(item.id)));
    setSelectedIds([]);
  };

  const handleApplyVoucher = ({ voucherCode }: { voucherCode: string }) => {
    const code = voucherCode.trim().toUpperCase();
    if (code === CART_CONFIG.voucherCode) {
      setAppliedDiscount(CART_CONFIG.voucherDiscount);
      setVoucherMessage({ text: CART_CONFIG.voucherSuccess, type: "success" });
    } else {
      setAppliedDiscount(0);
      setVoucherMessage({ text: CART_CONFIG.voucherInvalid, type: "error" });
    }
  };

  const selectedItems = items.filter((item) => selectedIds.includes(item.id));
  const subtotal = selectedItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const shippingFee =
    subtotal === 0 || subtotal >= CART_CONFIG.freeShippingThreshold
      ? 0
      : CART_CONFIG.shippingFee;
  const total = Math.max(0, subtotal - appliedDiscount + shippingFee);

  if (items.length === 0) {
    return (
      <section className="mx-auto flex w-full max-w-360 flex-1 flex-col items-center justify-center px-4 py-20 text-center">
        <div className="mb-4 flex size-16 items-center justify-center rounded-full bg-neutral-100 text-neutral-500">
          <ShoppingBag className="size-7" />
        </div>
        <h1 className="text-2xl font-bold text-neutral-900">
          {CART_CONFIG.emptyTitle}
        </h1>
        <p className="mt-2 max-w-md text-sm text-neutral-600">
          {CART_CONFIG.emptyDescription}
        </p>
        <Link
          href={CART_CONFIG.continueShoppingHref}
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-neutral-950 px-6 py-3 text-xs font-bold tracking-wider text-white uppercase transition-colors hover:bg-neutral-800"
        >
          {CART_CONFIG.continueShoppingLabel}
          <ArrowRight className="size-4" />
        </Link>
      </section>
    );
  }

  return (
    <section className="mx-auto w-full max-w-360 px-4 py-8 sm:px-6 lg:px-10 lg:py-12">
      <h1 className="mb-6 text-2xl font-bold text-neutral-900 sm:text-3xl">
        {CART_CONFIG.title} ({items.length})
      </h1>

      <div className="flex flex-col gap-8 lg:flex-row lg:items-start">
        {/* Left: Cart Items */}
        <div className="flex-1 space-y-4">
          <div className="flex items-center justify-between rounded-xl border border-neutral-200 bg-white px-4 py-3">
            <label className="flex cursor-pointer items-center gap-2.5 text-sm font-medium text-neutral-800">
              <input
                type="checkbox"
                checked={allSelected}
                onChange={toggleSelectAll}
                className="size-4 rounded border-neutral-300 accent-blue-700"
              />
              <span>
                {CART_CONFIG.selectAllLabel} ({selectedIds.length}/
                {items.length})
              </span>
            </label>

            {selectedIds.length > 0 && (
              <button
                type="button"
                onClick={removeSelected}
                className="inline-flex cursor-pointer items-center gap-1 text-xs font-medium text-red-600 hover:underline"
              >
                <Trash2 className="size-3.5" />
                {CART_CONFIG.removeSelectedLabel}
              </button>
            )}
          </div>

          <div className="divide-y divide-neutral-200 rounded-xl border border-neutral-200 bg-white">
            {items.map((item) => {
              const isSelected = selectedIds.includes(item.id);
              return (
                <div
                  key={item.id}
                  className="flex gap-4 p-4 sm:items-center sm:p-5"
                >
                  <input
                    type="checkbox"
                    checked={isSelected}
                    onChange={() => toggleSelectItem(item.id)}
                    aria-label={item.name}
                    className="mt-1 size-4 shrink-0 cursor-pointer rounded border-neutral-300 accent-blue-700 sm:mt-0"
                  />

                  <Link
                    href={item.href}
                    className="relative aspect-3/4 w-20 shrink-0 overflow-hidden rounded-lg bg-neutral-100 sm:w-24"
                  >
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="96px"
                      className="object-cover"
                    />
                  </Link>

                  <div className="flex flex-1 flex-col justify-between gap-3 sm:flex-row sm:items-center">
                    <div className="space-y-1">
                      <Link
                        href={item.href}
                        className="line-clamp-2 text-sm font-semibold text-neutral-900 hover:text-blue-700 sm:text-base"
                      >
                        {item.name}
                      </Link>
                      <p className="text-xs text-neutral-500">
                        {item.color} / {item.size}
                      </p>
                      <div className="flex items-center gap-2 pt-0.5">
                        <span className="text-sm font-bold text-neutral-900">
                          {formatCurrency(item.price)}
                        </span>
                        {item.originalPrice && (
                          <span className="text-xs text-neutral-400 line-through">
                            {formatCurrency(item.originalPrice)}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-4 sm:justify-end">
                      <div className="inline-flex items-center rounded-full border border-neutral-300">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, -1)}
                          aria-label={CART_CONFIG.decreaseQuantityAriaLabel}
                          className="flex size-8 cursor-pointer items-center justify-center rounded-l-full text-neutral-700 hover:bg-neutral-100"
                        >
                          <Minus className="size-3.5" />
                        </button>
                        <span className="w-8 text-center text-xs font-semibold tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, 1)}
                          aria-label={CART_CONFIG.increaseQuantityAriaLabel}
                          className="flex size-8 cursor-pointer items-center justify-center rounded-r-full text-neutral-700 hover:bg-neutral-100"
                        >
                          <Plus className="size-3.5" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeItem(item.id)}
                        aria-label={`${CART_CONFIG.removeItemAriaPrefix} ${item.name}`}
                        className="cursor-pointer rounded-full p-2 text-neutral-400 transition-colors hover:bg-neutral-100 hover:text-red-600"
                      >
                        <Trash2 className="size-4" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Order Summary */}
        <aside className="w-full shrink-0 rounded-2xl border border-neutral-200 bg-neutral-50 p-5 sm:p-6 lg:sticky lg:top-24 lg:w-95">
          <h2 className="text-lg font-bold text-neutral-900">
            {CART_CONFIG.summaryTitle}
          </h2>

          <form
            onSubmit={handleVoucherSubmit(handleApplyVoucher)}
            noValidate
            className="mt-4 flex gap-2"
          >
            <input
              type="text"
              placeholder={CART_CONFIG.voucherPlaceholder}
              {...registerVoucher("voucherCode")}
              className="h-10 flex-1 rounded-full border border-neutral-300 bg-white px-4 text-xs text-neutral-900 placeholder:text-neutral-400 focus:border-neutral-900 focus:outline-none"
            />
            <button
              type="submit"
              className="h-10 shrink-0 cursor-pointer rounded-full bg-neutral-900 px-4 text-xs font-bold text-white transition-colors hover:bg-neutral-800"
            >
              {CART_CONFIG.applyVoucherLabel}
            </button>
          </form>

          {voucherMessage && (
            <p
              className={`mt-1.5 pl-2 text-xs ${
                voucherMessage.type === "success"
                  ? "text-emerald-600"
                  : "text-red-600"
              }`}
            >
              {voucherMessage.text}
            </p>
          )}

          <div className="mt-6 space-y-3 border-t border-neutral-200 pt-4 text-sm">
            <div className="flex justify-between text-neutral-600">
              <span>{CART_CONFIG.subtotalLabel}</span>
              <span className="font-medium text-neutral-900">
                {formatCurrency(subtotal)}
              </span>
            </div>
            {appliedDiscount > 0 && (
              <div className="flex justify-between text-emerald-600">
                <span>{CART_CONFIG.discountLabel}</span>
                <span className="font-medium">
                  -{formatCurrency(appliedDiscount)}
                </span>
              </div>
            )}
            <div className="flex justify-between text-neutral-600">
              <span>{CART_CONFIG.shippingLabel}</span>
              <span className="font-medium text-neutral-900">
                {shippingFee === 0
                  ? CART_CONFIG.freeShippingLabel
                  : formatCurrency(shippingFee)}
              </span>
            </div>
          </div>

          <div className="mt-4 flex items-baseline justify-between border-t border-neutral-200 pt-4">
            <span className="text-base font-bold text-neutral-900">
              {CART_CONFIG.totalLabel}
            </span>
            <div className="text-right">
              <p className="text-xl font-extrabold text-blue-700">
                {formatCurrency(total)}
              </p>
              <p className="text-[11px] text-neutral-500">
                {CART_CONFIG.vatNote}
              </p>
            </div>
          </div>

          <button
            type="button"
            disabled={selectedItems.length === 0}
            className="mt-5 h-12 w-full cursor-pointer rounded-full bg-neutral-950 text-xs font-bold tracking-wider text-white uppercase transition-colors hover:bg-neutral-800 disabled:cursor-not-allowed disabled:bg-neutral-300 disabled:text-neutral-500"
          >
            {CART_CONFIG.checkoutLabel}
          </button>
        </aside>
      </div>
    </section>
  );
}
