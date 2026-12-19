import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  INNOVATION_LAB_CONFIG,
  INNOVATION_TECH_ITEMS,
} from "./constants/innovation-lab";

export function InnovationLab() {
  const featured = INNOVATION_TECH_ITEMS[0];
  const gridItems = INNOVATION_TECH_ITEMS.slice(1);

  return (
    <section className="relative w-full overflow-hidden bg-dark-section py-10 text-white lg:py-14">
      {/* Subtle decorative wave lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "repeating-radial-gradient(circle at 15% 120%, transparent 0, transparent 22px, rgba(255,255,255,0.12) 23px, transparent 24px)",
        }}
      />

      <div className="relative mx-auto flex w-full max-w-[1440px] flex-col justify-between gap-8 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-10">
        {/* Left info */}
        <div className="max-w-md space-y-4">
          <h2 className="text-3xl font-bold leading-tight tracking-tight uppercase sm:text-4xl">
            {INNOVATION_LAB_CONFIG.titleLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h2>
          <p className="text-sm leading-relaxed text-neutral-300 sm:text-base">
            {INNOVATION_LAB_CONFIG.description}
          </p>
          <div className="pt-2">
            <Link
              href={INNOVATION_LAB_CONFIG.ctaHref}
              className="group inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-bold tracking-wide text-neutral-900 uppercase transition-colors hover:bg-neutral-200"
            >
              {INNOVATION_LAB_CONFIG.ctaLabel}
              <ArrowRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>

        {/* Right Bento Grid */}
        <div className="grid w-full grid-cols-2 gap-2 lg:max-w-[680px] lg:grid-cols-5">
          {/* Featured tall card */}
          {featured && (
            <Link
              href={featured.href}
              className="group relative col-span-2 row-span-2 aspect-[4/3] overflow-hidden rounded-lg bg-neutral-900 lg:aspect-auto lg:min-h-[340px]"
            >
              <Image
                src={featured.image}
                alt={featured.badge}
                fill
                sizes="(max-width: 1024px) 100vw, 280px"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
              <span className="absolute top-3 left-3 rounded-full bg-white px-2.5 py-0.5 text-[10px] font-bold text-neutral-900">
                {featured.badge}
              </span>
              <div className="absolute inset-x-4 bottom-4 space-y-2">
                <p className="text-sm font-semibold leading-snug text-white">
                  {featured.description}
                </p>
                {featured.ctaLabel && (
                  <span className="inline-flex items-center gap-1 border-b border-white/80 pb-0.5 text-xs font-medium text-white">
                    {featured.ctaLabel}
                    <ArrowRight className="size-3" />
                  </span>
                )}
              </div>
            </Link>
          )}

          {/* 6 smaller tech cards */}
          {gridItems.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className="group relative aspect-[3/4] overflow-hidden rounded-lg bg-neutral-900"
            >
              <Image
                src={item.image}
                alt={item.badge}
                fill
                sizes="(max-width: 1024px) 50vw, 150px"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <span className="absolute top-2.5 left-2.5 rounded-full bg-white px-2 py-0.5 text-[10px] font-bold text-neutral-900">
                {item.badge}
              </span>
              <p className="absolute inset-x-2.5 bottom-2.5 text-[11px] font-medium leading-tight text-white">
                {item.description}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

