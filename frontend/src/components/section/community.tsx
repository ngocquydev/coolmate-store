"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import { COMMUNITY_CONFIG, COMMUNITY_ITEMS } from "./constants/community";

export function Community() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollNext = () => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({ left: 420, behavior: "smooth" });
  };

  return (
    <section className="mx-auto w-full max-w-[1440px] space-y-6 px-4 py-10 sm:px-6 lg:space-y-8 lg:px-10 lg:py-14">
      <div className="flex items-baseline justify-between gap-4">
        <h2 className="text-[28px] leading-[34px] font-semibold text-neutral-900 lg:text-[40px] lg:leading-[54px] lg:font-medium">
          {COMMUNITY_CONFIG.title}
        </h2>
        <Link
          href={COMMUNITY_CONFIG.ctaHref}
          className="flex shrink-0 items-center gap-1.5 border-b border-neutral-800 pb-0.5 text-sm font-medium text-neutral-900 transition-opacity hover:opacity-75"
        >
          {COMMUNITY_CONFIG.ctaLabel}
          <ArrowRight className="size-4" strokeWidth={1.5} />
        </Link>
      </div>

      <div className="relative">
        <div
          ref={scrollRef}
          className="grid [scrollbar-width:none] auto-cols-[85%] grid-flow-col gap-4 overflow-x-auto scroll-smooth sm:auto-cols-[48%] lg:auto-cols-[calc((100%-32px)/3)] [&::-webkit-scrollbar]:hidden"
        >
          {COMMUNITY_ITEMS.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className="group relative block aspect-[16/10] overflow-hidden rounded-xl bg-neutral-100"
            >
              {item.variant === "dark" ? (
                <>
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 768px) 85vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/15" />

                  <div className="absolute inset-0 flex flex-col justify-end p-5 text-white sm:p-6">
                    {item.badge && (
                      <span className="mb-2.5 w-fit rounded-full bg-white px-3 py-1 text-[11px] font-semibold text-neutral-900">
                        {item.badge}
                      </span>
                    )}
                    <h3 className="text-lg leading-snug font-bold sm:text-xl">
                      {item.title}
                    </h3>
                    {item.subtitle && (
                      <p className="mt-1.5 text-xs text-white/85 sm:text-sm">
                        {item.subtitle}
                      </p>
                    )}
                    {item.stats && (
                      <div className="mt-4 flex items-center gap-8">
                        {item.stats.map((stat) => (
                          <div key={stat.label}>
                            <p className="text-lg leading-none font-bold sm:text-xl">
                              {stat.value}
                            </p>
                            <p className="mt-1 text-[11px] text-white/80">
                              {stat.label}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </>
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-b from-sky-100 via-sky-50 to-white p-6 text-center">
                  <h3 className="text-xl font-extrabold text-sky-600 sm:text-2xl">
                    {item.title}
                  </h3>
                  {item.subtitle && (
                    <p className="mt-1.5 max-w-xs text-xs font-medium text-sky-700/85 sm:text-sm">
                      {item.subtitle}
                    </p>
                  )}
                </div>
              )}
            </Link>
          ))}
        </div>

        <button
          type="button"
          onClick={scrollNext}
          aria-label={COMMUNITY_CONFIG.nextAriaLabel}
          className="absolute top-6 right-4 z-10 flex size-9 cursor-pointer items-center justify-center rounded-full bg-white text-neutral-800 shadow-md ring-1 ring-neutral-200 transition-transform hover:scale-105 max-lg:hidden"
        >
          <ChevronRight className="size-4" />
        </button>
      </div>
    </section>
  );
}
