"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Plus,
  ShoppingBag,
  Star,
  TrendingUp,
} from "lucide-react";
import { SnowflakeIcon } from "@/components/icons/snowflake";
import { cn } from "@/lib/utils";
import { formatTime } from "@/utils/format-time";
import {
  PRODUCT_ISLAND_LABELS,
  type ProductIslandConfig,
  type ProductIslandHeader,
} from "./constants/product-island";

function FlashSaleBanner({
  header,
}: {
  header: Extract<ProductIslandHeader, { type: "flash-sale" }>;
}) {
  const [secondsLeft, setSecondsLeft] = useState(header.initialSeconds);
  const [activeSlot, setActiveSlot] = useState(header.slots[0]?.id ?? "");

  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const [hours, minutes, seconds] = formatTime(secondsLeft);

  return (
    <div
      className="w-full text-white"
      style={{
        backgroundImage:
          "linear-gradient(to left, var(--flash-sale-gradient-from), var(--flash-sale-gradient-to))",
      }}
    >
      {/* Desktop header */}
      <div className="hidden items-center justify-between gap-6 px-12 py-7 lg:flex">
        <div className="flex min-w-0 items-center gap-8 xl:gap-12">
          <h2 className="text-[44px] leading-none font-semibold whitespace-nowrap">
            {header.title}
          </h2>
          <span className="h-16 w-px shrink-0 bg-white/30" aria-hidden />
          <div className="flex flex-col gap-2">
            <p className="text-sm font-medium opacity-85">
              {header.countdownLabel}
            </p>
            <div className="flex items-center gap-2 font-semibold">
              {[hours, minutes, seconds].map((unit, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  {idx > 0 && (
                    <span className="text-[26px]" aria-hidden>
                      :
                    </span>
                  )}
                  <span className="size-fs-box-lg text-flash-sale-accent flex items-center justify-center rounded-[10px] bg-white text-[26px] tabular-nums">
                    {unit}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-3">
          {header.slots.map((slot) => {
            const isActive = activeSlot === slot.id;
            return (
              <button
                key={slot.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveSlot(slot.id)}
                className={cn(
                  "flex min-w-0 cursor-pointer flex-col items-center justify-center gap-0.5 rounded-xl px-6 py-2.5 text-center transition-colors",
                  isActive
                    ? "bg-flash-sale-slot-active-bg text-flash-sale-slot-active-text"
                    : "bg-white/15 text-white hover:bg-white/25"
                )}
              >
                <span
                  className={cn(
                    "text-[13px] font-medium",
                    isActive ? "text-flash-sale-accent" : "opacity-85"
                  )}
                >
                  {slot.status}
                </span>
                <span className="text-[22px] leading-normal font-semibold">
                  {slot.time}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Mobile header */}
      <div className="flex flex-col gap-4 px-4 py-5 lg:hidden">
        <h2 className="text-[30px] leading-normal font-semibold whitespace-nowrap">
          {header.title}
        </h2>
        <div className="flex items-end justify-between gap-3">
          <div className="flex flex-col gap-1.5">
            <p className="text-xs font-medium opacity-85">
              {header.countdownLabel}
            </p>
            <div className="flex items-center gap-1.5 font-semibold">
              {[hours, minutes, seconds].map((unit, idx) => (
                <div key={idx} className="flex items-center gap-1.5">
                  {idx > 0 && (
                    <span className="text-base" aria-hidden>
                      :
                    </span>
                  )}
                  <span className="size-fs-box text-flash-sale-accent flex items-center justify-center rounded-lg bg-white text-base tabular-nums">
                    {unit}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <Link
            href={header.viewAllHref}
            className="flex shrink-0 items-center gap-1 rounded-full border border-current bg-white/10 px-4 pt-1.5 pb-2 text-sm whitespace-nowrap"
          >
            {header.viewAllLabel}
            <ArrowRight className="size-3" />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-2">
          {header.slots.map((slot) => {
            const isActive = activeSlot === slot.id;
            return (
              <button
                key={slot.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveSlot(slot.id)}
                className={cn(
                  "flex min-w-0 flex-col items-center justify-center gap-0.5 rounded-[10px] px-3 py-2 text-center transition-colors",
                  isActive
                    ? "bg-flash-sale-slot-active-bg text-flash-sale-slot-active-text"
                    : "bg-white/15 text-white"
                )}
              >
                <span
                  className={cn(
                    "text-[11px] font-medium",
                    isActive ? "text-flash-sale-accent" : "opacity-85"
                  )}
                >
                  {slot.status}
                </span>
                <span className="text-base leading-5 font-semibold">
                  {slot.time}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function SpecialDropBanner({
  header,
}: {
  header: Extract<ProductIslandHeader, { type: "special-drop" }>;
}) {
  return (
    <>
      {header.decorations.map((flake, idx) => (
        <span
          key={idx}
          aria-hidden
          className="text-special-drop-accent pointer-events-none absolute inline-block shrink-0 max-lg:hidden"
          style={{
            left: flake.left,
            top: flake.top,
            width: flake.size,
            height: flake.size,
            opacity: flake.opacity,
          }}
        >
          <SnowflakeIcon className="h-full w-full" />
        </span>
      ))}

      <div className="relative flex flex-col gap-2.5 px-4 pt-5 pb-1 lg:gap-3.5 lg:px-12 lg:pt-11 lg:pb-2">
        <span className="bg-special-drop-accent text-special-drop-badge-text flex w-fit items-center gap-1.5 rounded-full px-3 py-[5px] lg:gap-2 lg:px-4 lg:py-3">
          <SnowflakeIcon className="size-[11px] shrink-0 lg:size-3.5" />
          <span className="text-[10px] leading-normal font-bold tracking-[1.2px] uppercase lg:text-[13px] lg:tracking-[1.56px]">
            {header.badgeLabel}
          </span>
        </span>
        <h2 className="text-special-drop-accent text-2xl leading-[1.1] font-bold lg:text-[44px] lg:leading-[60px] lg:font-medium lg:tracking-[-1.1px]">
          {header.title}
        </h2>
      </div>
    </>
  );
}

function NewArrivalsBanner({
  header,
}: {
  header: Extract<ProductIslandHeader, { type: "new-arrivals" }>;
}) {
  return (
    <div className="flex justify-between gap-3 pr-5 max-lg:flex-col lg:items-center lg:pr-10">
      <h2 className="text-[28px] leading-[34px] font-semibold text-neutral-900 lg:text-[40px] lg:leading-[54px] lg:font-medium">
        {header.title}
      </h2>

      <div className="flex gap-2 lg:gap-3">
        {header.links.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="flex min-w-0 flex-1 items-center justify-center gap-1 rounded-full border border-neutral-900 px-3 pt-1.5 pb-2 text-[13px] whitespace-nowrap text-neutral-900 transition-colors hover:bg-neutral-900 hover:text-white lg:flex-none lg:gap-2 lg:px-6 lg:py-2 lg:text-sm lg:uppercase"
          >
            {item.label}
            <ArrowRight className="size-3 lg:size-4" strokeWidth={1.5} />
          </Link>
        ))}
      </div>
    </div>
  );
}

export function ProductIsland({ config }: { config: ProductIslandConfig }) {
  const [selectedColors, setSelectedColors] = useState<Record<string, number>>(
    {}
  );
  const [openQuickAddId, setOpenQuickAddId] = useState<string | null>(null);
  const [scrollState, setScrollState] = useState({
    progress: 0,
    canPrev: false,
    canNext: true,
  });
  const scrollRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handleScroll = () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      const el = scrollRef.current;
      if (!el) return;
      const maxScroll = el.scrollWidth - el.clientWidth;
      if (maxScroll <= 0) {
        setScrollState({ progress: 0, canPrev: false, canNext: false });
        return;
      }
      setScrollState({
        progress: (el.scrollLeft / maxScroll) * 100,
        canPrev: el.scrollLeft > 4,
        canNext: el.scrollLeft < maxScroll - 4,
      });
    });
  };

  const scrollProducts = (direction: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;
    const step = Math.max(320, el.clientWidth * 0.65);
    el.scrollBy({
      left: direction === "left" ? -step : step,
      behavior: "smooth",
    });
  };

  const isPlain = config.variant === "plain";

  return (
    <section className="mx-auto w-full max-w-[1440px] px-4 py-6 sm:px-6 lg:px-10">
      <div
        className={cn(
          "relative overflow-hidden",
          !isPlain && "bg-flash-sale-bg rounded-[20px] lg:rounded-[32px]"
        )}
      >
        {config.header.type === "flash-sale" && (
          <FlashSaleBanner header={config.header} />
        )}
        {config.header.type === "special-drop" && (
          <SpecialDropBanner header={config.header} />
        )}
        {config.header.type === "new-arrivals" && (
          <NewArrivalsBanner header={config.header} />
        )}

        {/* Shared product carousel */}
        <div
          className={cn(
            "flex flex-col gap-10",
            isPlain ? "pt-4 pb-5 lg:py-10" : "px-2 pt-4 pb-5 lg:px-12 lg:py-10"
          )}
        >
          <div
            ref={scrollRef}
            onScroll={handleScroll}
            role="region"
            aria-roledescription="carousel"
            className="flex snap-x snap-mandatory [scrollbar-width:none] gap-2 overflow-x-auto scroll-smooth md:gap-4 lg:gap-5 [&::-webkit-scrollbar]:hidden"
          >
            {config.products.map((product) => {
              const activeColorIdx = selectedColors[product.id] ?? 0;
              const activeColor = product.colors[activeColorIdx];
              const displayImage = activeColor?.image ?? product.image;
              const displayHoverImage =
                activeColor?.hoverImage ??
                activeColor?.image ??
                product.hoverImage;
              const isQuickAddOpen = openQuickAddId === product.id;

              return (
                <div
                  key={product.id}
                  className="flex w-[46%] shrink-0 snap-start flex-col gap-2 md:w-[30%] lg:w-[26.3%] lg:gap-3"
                  onMouseLeave={() => {
                    if (isQuickAddOpen) setOpenQuickAddId(null);
                  }}
                >
                  <figure className="space-y-2 lg:space-y-3">
                    <div className="group relative">
                      <Link
                        href={product.href}
                        aria-label={product.name}
                        className="relative block aspect-[3/4] w-full overflow-hidden rounded-lg bg-white"
                      >
                        <Image
                          src={displayImage}
                          alt={product.name}
                          fill
                          sizes="(max-width: 768px) 46vw, (max-width: 1024px) 30vw, 27vw"
                          className="object-cover object-center transition-opacity duration-300 group-hover:opacity-0"
                        />
                        <Image
                          src={displayHoverImage}
                          alt={product.name}
                          fill
                          sizes="(max-width: 768px) 46vw, (max-width: 1024px) 30vw, 27vw"
                          className="rounded-lg object-cover object-top opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                        />

                        {product.bottomBanner && (
                          <div className="absolute bottom-0 left-0 z-[1] w-full">
                            <Image
                              src={product.bottomBanner}
                              alt=""
                              width={433}
                              height={62}
                              className="block h-auto w-full rounded-b-lg object-cover"
                            />
                          </div>
                        )}
                      </Link>

                      {product.badge && (
                        <div className="pointer-events-none absolute top-[6px] right-[6px] flex flex-col items-end">
                          <span
                            className={cn(
                              "flex h-5 items-center gap-1 rounded-[2px] px-1.5 text-[10px] font-bold text-white uppercase lg:h-6 lg:px-2 lg:text-xs",
                              product.badge.variant === "primary"
                                ? "bg-blue-600"
                                : "bg-neutral-900"
                            )}
                          >
                            {product.badge.variant === "dark" && (
                              <TrendingUp className="size-3 shrink-0 lg:size-4" />
                            )}
                            {product.badge.label}
                          </span>
                        </div>
                      )}

                      {config.showQuickAdd && (
                        <>
                          <button
                            type="button"
                            aria-label={PRODUCT_ISLAND_LABELS.quickAddAriaLabel}
                            aria-expanded={isQuickAddOpen}
                            onClick={() =>
                              setOpenQuickAddId(
                                isQuickAddOpen ? null : product.id
                              )
                            }
                            className={cn(
                              "absolute right-2 z-10 flex size-9 cursor-pointer items-center justify-center rounded-full border border-neutral-300 bg-white/40 text-neutral-900 backdrop-blur-md transition-all duration-300 hover:bg-white/80 lg:size-12",
                              product.bottomBanner
                                ? "bottom-[calc(8.25%+8px)]"
                                : "bottom-2",
                              isQuickAddOpen && "pointer-events-none opacity-0"
                            )}
                          >
                            <ShoppingBag className="size-4 lg:size-5" />
                          </button>

                          {product.quickDetailOnly ? (
                            <Link
                              href={product.href}
                              className={cn(
                                "group/view absolute right-2 bottom-2 left-2 z-20 flex items-center justify-center gap-1 rounded-lg bg-white/90 px-4 py-3 text-sm font-medium text-neutral-800 backdrop-blur-md transition-all duration-300 lg:py-4 lg:text-base",
                                isQuickAddOpen
                                  ? "visible translate-y-0 opacity-100"
                                  : "pointer-events-none invisible translate-y-3 opacity-0"
                              )}
                            >
                              {PRODUCT_ISLAND_LABELS.viewDetailLabel}
                              <ArrowRight className="size-4 transition-transform duration-300 group-hover/view:translate-x-1" />
                            </Link>
                          ) : (
                            product.sizes && (
                              <div
                                className={cn(
                                  "absolute right-2 bottom-2 left-2 z-20 rounded-lg bg-white/85 px-3 pt-2 pb-3 backdrop-blur-md transition-all duration-300 lg:px-4",
                                  isQuickAddOpen
                                    ? "visible translate-y-0 opacity-100"
                                    : "pointer-events-none invisible translate-y-3 opacity-0"
                                )}
                              >
                                <div className="mb-2 flex items-center justify-center gap-1 text-xs font-medium whitespace-nowrap text-neutral-800 lg:text-sm">
                                  {PRODUCT_ISLAND_LABELS.quickAddTitle}
                                  <Plus className="size-3.5" />
                                </div>
                                <ul className="flex flex-wrap items-center justify-center gap-1">
                                  {product.sizes.map((size) => (
                                    <li key={size}>
                                      <button
                                        type="button"
                                        onClick={() => setOpenQuickAddId(null)}
                                        className="inline-flex h-8 min-w-[44px] cursor-pointer items-center justify-center rounded-full bg-neutral-100 px-2.5 text-xs font-medium text-neutral-900 uppercase transition-colors hover:bg-neutral-900 hover:text-white lg:h-9 lg:min-w-[48px] lg:text-sm"
                                      >
                                        {size}
                                      </button>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )
                          )}
                        </>
                      )}
                    </div>

                    <figcaption className="flex flex-col gap-1.5 lg:gap-2">
                      <div className="flex w-full items-center gap-1.5 lg:gap-2">
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-1.5 lg:gap-2">
                            {product.colors.map((color, idx) => (
                              <button
                                key={color.name}
                                type="button"
                                title={color.name}
                                aria-label={`${PRODUCT_ISLAND_LABELS.selectColorPrefix} ${color.name}`}
                                aria-pressed={activeColorIdx === idx}
                                onClick={() =>
                                  setSelectedColors((prev) => ({
                                    ...prev,
                                    [product.id]: idx,
                                  }))
                                }
                                className={cn(
                                  "h-swatch-h w-swatch-w block cursor-pointer rounded-full border-[1.5px] p-[1.5px] lg:h-7 lg:w-11 lg:border-2 lg:p-0.5",
                                  activeColorIdx === idx
                                    ? "border-blue-600 bg-white"
                                    : "border-transparent hover:border-blue-600/50"
                                )}
                              >
                                <span
                                  className={cn(
                                    "block h-full w-full rounded-full border bg-cover bg-center bg-no-repeat",
                                    color.borderDark
                                      ? "border-neutral-900"
                                      : "border-neutral-200"
                                  )}
                                  style={{
                                    backgroundImage: `url("${color.swatch}")`,
                                  }}
                                />
                              </button>
                            ))}
                            {product.extraColorCount && (
                              <span className="text-sm text-neutral-900 lg:text-[15px]">
                                +{product.extraColorCount}
                              </span>
                            )}
                          </div>
                        </div>

                        {product.rating !== undefined && (
                          <Link
                            href={`${product.href}#product-reviews`}
                            aria-label={`${PRODUCT_ISLAND_LABELS.viewReviewsPrefix} ${product.name}`}
                            className="flex shrink-0 items-center gap-0.5 lg:gap-1"
                          >
                            <Star className="size-3 fill-amber-400 text-amber-400 lg:size-4" />
                            <span className="text-xs leading-3.5 font-medium text-neutral-700 lg:text-sm lg:leading-4.5">
                              {product.rating}
                            </span>
                          </Link>
                        )}
                      </div>

                      <Link href={product.href} className="w-fit">
                        <h3 className="line-clamp-2 text-sm leading-4.5 text-neutral-800 hover:text-blue-600 lg:text-base lg:leading-5">
                          {product.name}
                        </h3>
                      </Link>

                      <div className="flex flex-wrap items-center gap-1.5">
                        <p
                          className={cn(
                            "text-xs leading-3.5 font-bold lg:text-base lg:leading-5",
                            config.priceAccent === "dark"
                              ? "text-neutral-900"
                              : "text-blue-600"
                          )}
                        >
                          {product.price}
                        </p>
                        <span className="bg-discount-badge rounded px-1 py-0.5 text-[10px] leading-3 font-semibold text-white lg:rounded-md lg:px-1.5 lg:text-sm lg:leading-[18px]">
                          {product.discountBadge}
                        </span>
                        <p className="text-xs leading-3.5 text-neutral-400 line-through opacity-70 lg:text-sm lg:leading-4.5">
                          {product.originalPrice}
                        </p>
                      </div>
                    </figcaption>
                  </figure>

                  {product.promoTag && (
                    <div className="bg-special-drop-accent text-flash-sale-bg mt-auto flex items-center justify-center gap-[5px] rounded-md px-1.5 py-[7px] lg:gap-2 lg:rounded-lg lg:px-3.5 lg:py-[11px]">
                      <SnowflakeIcon className="size-2.5 shrink-0 lg:size-[15px]" />
                      <span className="truncate text-[10px] font-semibold lg:text-[15px]">
                        {product.promoTag}
                      </span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Desktop bottom controls */}
          <div className="hidden items-center gap-8 lg:flex">
            <div className="relative h-0.5 flex-1 overflow-hidden rounded-sm bg-neutral-200">
              <span
                className="absolute inset-y-0 left-0 w-1/3 rounded-sm bg-neutral-700 will-change-transform"
                style={{
                  transform: `translate3d(${scrollState.progress * 2}%, 0px, 0px)`,
                }}
              />
            </div>

            {config.viewAll && (
              <Link
                href={config.viewAll.href}
                className="flex shrink-0 items-center gap-2 rounded-full border border-neutral-900 px-6 py-2 text-sm text-neutral-900 uppercase transition-colors hover:bg-neutral-900 hover:text-white"
              >
                {config.viewAll.label}
                <ArrowRight className="size-4" />
              </Link>
            )}

            <div className="flex gap-3">
              <button
                type="button"
                disabled={!scrollState.canPrev}
                onClick={() => scrollProducts("left")}
                aria-label={PRODUCT_ISLAND_LABELS.prevAriaLabel}
                className="flex size-12 cursor-pointer items-center justify-center rounded-full border border-neutral-800 text-neutral-900 transition-colors hover:bg-neutral-100 disabled:cursor-not-allowed disabled:border-neutral-200 disabled:text-neutral-300 disabled:hover:bg-transparent"
              >
                <ChevronLeft className="size-6" />
              </button>
              <button
                type="button"
                disabled={!scrollState.canNext}
                onClick={() => scrollProducts("right")}
                aria-label={PRODUCT_ISLAND_LABELS.nextAriaLabel}
                className="flex size-12 cursor-pointer items-center justify-center rounded-full border border-neutral-800 text-neutral-900 transition-colors hover:bg-neutral-100 disabled:cursor-not-allowed disabled:border-neutral-200 disabled:text-neutral-300 disabled:hover:bg-transparent"
              >
                <ChevronRight className="size-6" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
