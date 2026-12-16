import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { GENDER_TILES } from "./constants/gender-tiles";

export function GenderTiles() {
  return (
    <section className="mx-auto w-full max-w-[1440px] px-4 py-6 sm:px-6 lg:px-10">
      <div className="flex flex-col gap-3 lg:flex-row lg:gap-5">
        {GENDER_TILES.map((tile) => (
          <div
            key={tile.id}
            className="group relative flex aspect-[343/448] flex-col justify-end overflow-hidden rounded-sm bg-neutral-200 p-5 lg:aspect-auto lg:h-[720px] lg:flex-1 lg:p-12"
          >
            <picture>
              <source media="(min-width: 1024px)" srcSet={tile.desktopImage} />
              <img
                src={tile.mobileImage}
                alt={tile.title}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 size-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </picture>

            <span
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-[280px] bg-gradient-to-b from-transparent to-black/70 lg:h-[400px]"
            />

            <Link
              href={tile.href}
              aria-label={tile.title}
              className="absolute inset-0"
            />

            <div className="pointer-events-none relative flex flex-col items-start gap-4 text-white lg:gap-6">
              <h3 className="text-[32px] font-semibold leading-10 lg:text-5xl lg:leading-[56px]">
                {tile.title}
              </h3>

              <div className="flex flex-wrap gap-2">
                {tile.chips.map((chip) => (
                  <Link
                    key={chip.href}
                    href={chip.href}
                    className="pointer-events-auto rounded-full bg-white px-3.5 py-2 text-[15px] leading-5 text-[#111] transition-colors duration-150 ease-out hover:bg-blue-600 hover:text-white active:bg-blue-600 active:text-white lg:px-[18px] lg:py-2.5 lg:text-lg lg:leading-6"
                  >
                    {chip.label}
                  </Link>
                ))}
              </div>

              <Link
                href={tile.href}
                className="pointer-events-auto flex items-center gap-2 border-b border-white py-2 text-base uppercase"
              >
                {tile.ctaLabel}
                <ArrowRight className="size-5" strokeWidth={1.5} />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

