import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { MIX_MATCH_CONFIG, MIX_MATCH_ITEMS } from "./constants/dark-light";

export function DarkLightMixMatch() {
  return (
    <section className="w-full bg-dark-section py-10 text-white lg:py-14">
      <div className="mx-auto w-full max-w-[1440px] space-y-6 px-4 sm:px-6 lg:space-y-8 lg:px-10">
        <div className="space-y-1.5">
          <p className="text-xs font-bold tracking-wider text-doom-lime uppercase">
            {MIX_MATCH_CONFIG.eyebrow}
          </p>
          <h2 className="text-3xl font-bold tracking-tight uppercase sm:text-4xl">
            {MIX_MATCH_CONFIG.title}
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5 lg:gap-4">
          {MIX_MATCH_ITEMS.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className="group relative block aspect-[3/4] overflow-hidden rounded-xl bg-neutral-900"
            >
              <Image
                src={item.image}
                alt={item.label}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/20" />

              <span className="absolute top-3 left-3 rounded-full bg-neutral-950/85 px-3 py-1 text-[11px] font-bold tracking-wide text-doom-lime uppercase backdrop-blur-sm">
                {item.label}
              </span>

              <div className="absolute inset-x-3 bottom-3 flex items-end justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/70 bg-white/15 px-3.5 py-1.5 text-xs font-medium text-white backdrop-blur-sm transition-colors group-hover:bg-white group-hover:text-neutral-900">
                  {MIX_MATCH_CONFIG.ctaLabel}
                  <ArrowRight className="size-3.5" />
                </span>
                <span className="text-[10px] font-medium text-white/80">
                  {item.copyright}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

