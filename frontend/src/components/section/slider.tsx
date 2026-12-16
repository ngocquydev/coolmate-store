"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { HERO_SLIDER_CONFIG, HERO_SLIDES } from "./constants/slider";

export function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const total = HERO_SLIDES.length;

  useEffect(() => {
    if (isPaused || total <= 1) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % total);
    }, HERO_SLIDER_CONFIG.autoPlayMs);
    return () => clearInterval(timer);
  }, [isPaused, total]);

  const prevSlide = () => setCurrent((prev) => (prev - 1 + total) % total);
  const nextSlide = () => setCurrent((prev) => (prev + 1) % total);

  return (
    <section
      className="relative w-full"
      aria-label={HERO_SLIDER_CONFIG.ariaLabel}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="relative" role="region" aria-roledescription="carousel">
        <div className="overflow-hidden">
          <div
            className="ml-0 flex transition-transform duration-500 ease-out"
            style={{ transform: `translate3d(-${current * 100}%, 0px, 0px)` }}
          >
            {HERO_SLIDES.map((slide, idx) => (
              <div
                key={slide.id}
                role="group"
                aria-roledescription="slide"
                aria-label={`${idx + 1} / ${total}`}
                className="relative min-w-0 shrink-0 grow-0 basis-full p-0"
              >
                <div className="relative w-full overflow-hidden">
                  <Link
                    href={slide.href}
                    aria-label={slide.alt}
                    className="relative block"
                  >
                    <picture>
                      <source
                        media={HERO_SLIDER_CONFIG.desktopMediaQuery}
                        srcSet={slide.desktopImage}
                        width={HERO_SLIDER_CONFIG.desktopWidth}
                        height={HERO_SLIDER_CONFIG.desktopHeight}
                      />
                      <img
                        src={slide.mobileImage}
                        alt={slide.alt}
                        width={HERO_SLIDER_CONFIG.mobileWidth}
                        height={HERO_SLIDER_CONFIG.mobileHeight}
                        className="block h-auto w-full object-cover"
                        loading={idx === 0 ? "eager" : "lazy"}
                        fetchPriority={idx === 0 ? "high" : "auto"}
                        decoding="async"
                      />
                    </picture>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {total > 1 && (
        <div className="pointer-events-none absolute inset-x-4 bottom-6 flex items-center gap-6 md:inset-x-auto md:right-15 md:bottom-[86px]">
          <div className="pointer-events-auto flex flex-1 gap-1.5">
            {HERO_SLIDES.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => setCurrent(idx)}
                aria-label={`${HERO_SLIDER_CONFIG.slideAriaPrefix} ${idx + 1}`}
                className={cn(
                  "h-0.5 flex-1 bg-white transition-opacity md:w-10 md:flex-none",
                  current === idx
                    ? "opacity-100"
                    : "opacity-40 hover:opacity-75"
                )}
              />
            ))}
          </div>

          <div className="pointer-events-auto flex gap-2 max-md:hidden">
            <button
              type="button"
              onClick={prevSlide}
              aria-label={HERO_SLIDER_CONFIG.prevAriaLabel}
              className="relative inline-flex size-10 cursor-pointer items-center justify-center rounded-none border border-white bg-transparent text-white transition-all hover:bg-white hover:text-zinc-900 focus-visible:outline-none [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0"
            >
              <ChevronLeft />
            </button>
            <button
              type="button"
              onClick={nextSlide}
              aria-label={HERO_SLIDER_CONFIG.nextAriaLabel}
              className="relative inline-flex size-10 cursor-pointer items-center justify-center rounded-none border border-white bg-transparent text-white transition-all hover:bg-white hover:text-zinc-900 focus-visible:outline-none [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0"
            >
              <ChevronRight />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
