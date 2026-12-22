import Link from "next/link";
import { ArrowRight, ArrowUpRight, Mail, Phone } from "lucide-react";
import {
  FOOTER_COLUMNS,
  FOOTER_LEGAL,
  FOOTER_STORES,
  FOOTER_TOP,
} from "./constants/footer";

export function Footer() {
  return (
    <footer className="w-full bg-black text-white">
      <div className="mx-auto w-full max-w-[1440px] px-4 py-10 sm:px-6 lg:px-10 lg:py-14">
        {/* Top bar */}
        <div className="flex flex-col justify-between gap-8 border-b border-white/15 pb-10 lg:flex-row lg:items-start">
          <div className="max-w-md space-y-4">
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              {FOOTER_TOP.heading}
            </h2>
            <p className="text-xs leading-relaxed text-neutral-300 sm:text-sm">
              {FOOTER_TOP.description}
            </p>
            <div className="pt-1">
              <Link
                href={FOOTER_TOP.ctaHref}
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-2.5 text-xs font-bold tracking-wide text-black uppercase transition-colors hover:bg-neutral-200"
              >
                {FOOTER_TOP.ctaLabel}
                <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>

          <div className="flex flex-col gap-6 sm:flex-row sm:items-center lg:gap-8">
            <div className="flex items-start gap-3">
              <Phone className="mt-0.5 size-5 shrink-0 text-neutral-300" />
              <div className="space-y-0.5">
                <p className="text-xs text-neutral-400">
                  {FOOTER_TOP.hotlineLabel}
                </p>
                <p className="text-base font-bold tracking-wide sm:text-lg">
                  {FOOTER_TOP.hotlineValue}
                </p>
                <p className="text-[11px] text-neutral-400">
                  {FOOTER_TOP.hotlineHours}
                </p>
              </div>
            </div>

            <span
              className="hidden h-12 w-px bg-white/15 sm:block"
              aria-hidden
            />

            <div className="flex items-start gap-3">
              <Mail className="mt-0.5 size-5 shrink-0 text-neutral-300" />
              <div className="space-y-0.5">
                <p className="text-xs text-neutral-400">
                  {FOOTER_TOP.emailLabel}
                </p>
                <a
                  href={`mailto:${FOOTER_TOP.emailValue}`}
                  className="block text-base font-bold hover:underline sm:text-lg"
                >
                  {FOOTER_TOP.emailValue}
                </a>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              {FOOTER_TOP.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="flex size-9 items-center justify-center rounded-md border border-white/25 text-[11px] font-bold text-white transition-colors hover:bg-white hover:text-black"
                >
                  {social.short}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Middle columns */}
        <div className="grid grid-cols-1 gap-8 py-10 sm:grid-cols-2 lg:grid-cols-5">
          {FOOTER_COLUMNS.map((column, colIdx) => (
            <div key={colIdx} className="space-y-7">
              {column.map((group) => (
                <div key={group.title} className="space-y-3">
                  <h3 className="text-xs font-bold tracking-wide text-white uppercase">
                    {group.title}
                  </h3>
                  <ul className="space-y-2 text-xs text-neutral-300">
                    {group.links.map((link) => (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          className="transition-colors hover:text-white"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          ))}

          {/* Column 5: Stores & Offices */}
          <div className="space-y-6">
            <div className="space-y-3">
              <h3 className="text-xs font-bold tracking-wide text-white uppercase">
                {FOOTER_STORES.title}
              </h3>
              <div className="space-y-4 text-xs text-neutral-300">
                {FOOTER_STORES.stores.map((store) => (
                  <div key={store.name} className="space-y-1">
                    <p className="font-semibold text-white">{store.name}</p>
                    <p className="leading-relaxed">{store.address}</p>
                    <p className="text-neutral-400">{store.hours}</p>
                    <a
                      href={store.directionHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-0.5 font-semibold text-white underline underline-offset-4 hover:opacity-80"
                    >
                      {FOOTER_STORES.directionLabel}
                      <ArrowUpRight className="size-3.5" />
                    </a>
                  </div>
                ))}

                <Link
                  href={FOOTER_STORES.viewAllHref}
                  className="inline-flex items-center gap-1 pt-1 font-semibold text-white underline underline-offset-4 hover:opacity-80"
                >
                  {FOOTER_STORES.viewAllLabel}
                  <ArrowRight className="size-3.5" />
                </Link>
              </div>
            </div>

            <div className="space-y-3 pt-2">
              <h3 className="text-xs font-semibold text-neutral-300">
                {FOOTER_STORES.officesTitle}
              </h3>
              <div className="space-y-3 text-xs leading-relaxed text-neutral-400">
                {FOOTER_STORES.offices.map((office) => (
                  <p key={office.name}>
                    <span className="font-semibold text-neutral-200">
                      {office.name}{" "}
                    </span>
                    {office.address}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom legal & badges */}
        <div className="flex flex-col justify-between gap-6 border-t border-white/15 pt-8 lg:flex-row lg:items-center">
          <div className="max-w-xl space-y-1 text-xs text-neutral-400">
            <p className="font-semibold text-white">{FOOTER_LEGAL.company}</p>
            <p>{FOOTER_LEGAL.registration}</p>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-2 lg:flex-nowrap">
            {FOOTER_LEGAL.badges.map((badge) => (
              <span
                key={badge.id}
                className="rounded border border-white/25 bg-white/10 px-2.5 py-1.5 text-[10px] font-bold tracking-wide whitespace-nowrap text-white uppercase"
              >
                {badge.label}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
