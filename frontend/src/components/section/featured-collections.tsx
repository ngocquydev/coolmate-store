import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  FEATURED_COLLECTIONS,
  FEATURED_COLLECTIONS_CONFIG,
} from "./constants/featured-collections";

export function FeaturedCollections() {
  return (
    <section className="mx-auto w-full max-w-[1440px] space-y-5 px-5 py-10 pr-0 lg:space-y-10 lg:py-15 lg:pl-10 lg:pr-0">
      <div className="flex items-baseline justify-between gap-3 pr-4 lg:items-center lg:pr-10">
        <h2 className="text-[28px] font-semibold leading-[34px] text-neutral-900 lg:text-[40px] lg:font-medium lg:leading-[54px]">
          {FEATURED_COLLECTIONS_CONFIG.title}
        </h2>
        <Link
          href={FEATURED_COLLECTIONS_CONFIG.viewAllHref}
          className="flex shrink-0 items-center gap-1 py-1 text-sm text-neutral-900 lg:gap-2 lg:border-b lg:border-neutral-700"
        >
          {FEATURED_COLLECTIONS_CONFIG.viewAllLabel}
          <ArrowRight className="size-4" strokeWidth={1.5} />
        </Link>
      </div>

      <div
        role="region"
        aria-roledescription="carousel"
        className="flex snap-x snap-mandatory gap-2 overflow-x-auto scroll-smooth pr-4 [scrollbar-width:none] lg:gap-5 lg:pr-10 [&::-webkit-scrollbar]:hidden"
      >
        {FEATURED_COLLECTIONS.map((item) => (
          <Link
            key={item.id}
            href={item.href}
            className="group relative block aspect-[435/577] w-[268px] shrink-0 snap-start overflow-hidden rounded-sm bg-neutral-100 lg:w-[24.35%]"
          >
            <Image
              src={item.image}
              alt={item.title}
              fill
              sizes="(max-width: 1024px) 268px, 25vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <span
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-b from-transparent from-55% to-black/55"
            />
            <div className="absolute inset-x-4 bottom-4 flex flex-col items-start gap-1 text-white lg:inset-x-5 lg:bottom-6">
              <h3 className="text-lg font-semibold leading-6 uppercase lg:text-2xl lg:normal-case lg:leading-[35px]">
                {item.title}
              </h3>
              <span className="flex items-center gap-1 border-b border-neutral-50 py-1 text-xs">
                {FEATURED_COLLECTIONS_CONFIG.ctaLabel}
                <ArrowRight className="size-4" strokeWidth={1.5} />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

