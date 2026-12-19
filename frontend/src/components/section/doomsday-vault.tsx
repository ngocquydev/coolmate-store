import Image from "next/image";
import Link from "next/link";
import { DOOMSDAY_VAULT_CONFIG } from "./constants/dark-light";

export function DoomsdayVault() {
  return (
    <section className="w-full bg-black py-10 lg:py-14">
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="relative flex flex-col overflow-hidden rounded-2xl bg-doom-lime text-doom-lime-text lg:flex-row lg:items-center">
          {/* Left content */}
          <div className="flex flex-1 flex-col gap-6 p-6 sm:p-8 lg:flex-row lg:items-center lg:gap-10 lg:p-10">
            <div className="relative aspect-square w-full max-w-[280px] shrink-0 overflow-hidden rounded-xl bg-neutral-900 shadow-lg">
              <Image
                src={DOOMSDAY_VAULT_CONFIG.image}
                alt={DOOMSDAY_VAULT_CONFIG.imageAlt}
                fill
                sizes="280px"
                className="object-cover"
              />
            </div>

            <div className="max-w-lg space-y-4">
              <p className="text-xs font-semibold tracking-wider uppercase opacity-80">
                {DOOMSDAY_VAULT_CONFIG.eyebrow}
              </p>

              <h2 className="text-3xl font-extrabold leading-tight tracking-tight uppercase sm:text-4xl">
                {DOOMSDAY_VAULT_CONFIG.titleLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </h2>

              <p className="text-sm leading-relaxed opacity-85 sm:text-base">
                {DOOMSDAY_VAULT_CONFIG.description}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <span className="text-2xl font-extrabold sm:text-3xl">
                  {DOOMSDAY_VAULT_CONFIG.price}
                </span>
                <Link
                  href={DOOMSDAY_VAULT_CONFIG.href}
                  className="inline-flex items-center justify-center rounded-full bg-neutral-950 px-7 py-3 text-xs font-bold tracking-wider text-white uppercase transition-colors hover:bg-neutral-800"
                >
                  {DOOMSDAY_VAULT_CONFIG.ctaLabel}
                </Link>
              </div>
            </div>
          </div>

          {/* Right ticket stub */}
          <div className="hidden w-48 shrink-0 self-stretch border-l-2 border-dashed border-neutral-900/30 lg:block" />
        </div>
      </div>
    </section>
  );
}

