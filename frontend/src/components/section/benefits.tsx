import Link from "next/link";
import { ArrowRight, CirclePercent, RotateCcw, Truck } from "lucide-react";
import { BENEFITS_ITEMS, type BenefitItem } from "./constants/benefits";

function BenefitIcon({ icon }: { icon: BenefitItem["icon"] }) {
  switch (icon) {
    case "percent":
      return <CirclePercent className="size-6" strokeWidth={1.75} />;
    case "truck":
      return <Truck className="size-6" strokeWidth={1.75} />;
    case "return":
      return <RotateCcw className="size-6" strokeWidth={1.75} />;
  }
}

export function Benefits() {
  return (
    <section className="w-full border-t border-neutral-100 bg-white py-10 lg:py-14">
      <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-8 px-4 sm:px-6 md:grid-cols-3 lg:px-10">
        {BENEFITS_ITEMS.map((item) => (
          <div key={item.id} className="flex items-start gap-4">
            <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-indigo-600 text-white shadow-sm">
              <BenefitIcon icon={item.icon} />
            </div>

            <div className="space-y-1.5">
              <h3 className="text-base leading-snug font-bold text-neutral-900 sm:text-lg">
                {item.title}
              </h3>
              <Link
                href={item.href}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-neutral-700 transition-colors hover:text-indigo-600"
              >
                {item.ctaLabel}
                <ArrowRight className="size-3.5" strokeWidth={1.75} />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
