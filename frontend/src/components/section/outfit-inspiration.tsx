"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  OUTFIT_INSPIRATION_CONFIG,
  OUTFIT_INSPIRATION_ITEMS,
} from "./constants/outfit-inspiration";

export function OutfitInspiration() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollByAmount = (direction: "left" | "right") => {
    if (!scrollRef.current) return;
    const amount = direction === "left" ? -320 : 320;
    scrollRef.current.scrollBy({ left: amount, behavior: "smooth" });
  };

  return (
    <section className="w-full">
      <div className="flex w-full flex-col gap-3 overflow-hidden pt-5 lg:flex-row lg:items-center lg:gap-12 lg:px-10 lg:pt-9">
        <h2 className="shrink-0 whitespace-nowrap px-4 text-2xl font-semibold leading-[35px] text-[#020817] lg:px-0 lg:text-[40px] lg:font-medium lg:leading-[54px]">
          {OUTFIT_INSPIRATION_CONFIG.title}
        </h2>

        <div className="relative h-full min-w-0 flex-1 lg:ml-auto lg:max-w-[780px]">
          <div className="pointer-events-none absolute top-0 bottom-0 left-0 z-10 w-12 bg-gradient-to-r from-white to-transparent" />
          <div className="pointer-events-none absolute top-0 right-0 bottom-0 z-10 w-12 bg-gradient-to-l from-white to-transparent" />

          <button
            type="button"
            onClick={() => scrollByAmount("left")}
            aria-label={OUTFIT_INSPIRATION_CONFIG.prevAriaLabel}
            className="absolute top-1/2 left-2 z-20 flex size-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white text-zinc-800 shadow-md ring-1 ring-zinc-200 transition-transform hover:scale-105"
          >
            <ChevronLeft className="h-4 w-4" strokeWidth={2.5} />
          </button>

          <button
            type="button"
            onClick={() => scrollByAmount("right")}
            aria-label={OUTFIT_INSPIRATION_CONFIG.nextAriaLabel}
            className="absolute top-1/2 right-2 z-20 flex size-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white text-zinc-800 shadow-md ring-1 ring-zinc-200 transition-transform hover:scale-105"
          >
            <ChevronRight className="h-4 w-4" strokeWidth={2.5} />
          </button>

          <div
            ref={scrollRef}
            role="region"
            aria-roledescription="carousel"
            className="flex items-center gap-3 overflow-x-auto scroll-smooth px-4 py-1 [scrollbar-width:none] lg:gap-7 lg:px-0 [&::-webkit-scrollbar]:hidden"
          >
            {OUTFIT_INSPIRATION_ITEMS.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                aria-label={item.alt}
                className="group flex shrink-0 cursor-pointer flex-col items-center gap-1.5"
              >
                <div
                  className="size-story shrink-0 rounded-full p-[2px] transition-transform duration-200 lg:size-story-lg lg:p-[3px] lg:hover:scale-105"
                  style={{
                    background:
                      "linear-gradient(135deg, #2563eb 0%, #a855f7 100%)",
                  }}
                >
                  <div className="relative h-full w-full overflow-hidden rounded-full bg-white p-[2px] lg:p-[3px]">
                    <div className="absolute inset-[2px] animate-pulse rounded-full bg-gray-200 lg:inset-[3px]" />
                    <Image
                      src={item.image}
                      alt={item.alt}
                      width={92}
                      height={92}
                      className="relative z-[1] block h-full w-full rounded-full object-cover transition-transform duration-200 group-hover:scale-105"
                    />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
