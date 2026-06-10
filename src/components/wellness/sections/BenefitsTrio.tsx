"use client";

import { cn } from "@/lib/utils";
import { WReveal } from "@/components/wellness/ui";
import { CalmIcon, SleepIcon, FocusIcon } from "@/components/wellness/icons";
import { wellnessBenefits } from "@/content/wellness";

/* Map icon string → component */
const ICON_MAP = {
  calm: CalmIcon,
  sleep: SleepIcon,
  focus: FocusIcon,
} as const;

type IconKey = keyof typeof ICON_MAP;

export default function BenefitsTrio() {
  const { heading, sub, items } = wellnessBenefits;

  return (
    <section className="bg-oat text-taupe py-24">
      <div className="container-x">

        {/* ── Centered header ── */}
        <WReveal variant="blur" className="flex flex-col items-center text-center">
          <h2 className={cn(
            "serif-display text-forest-deep text-4xl md:text-5xl",
          )}>
            <span className="block">{heading[0]}</span>
            <em className="italic font-normal">{heading[1]}</em>
          </h2>
          <p className="mt-4 max-w-xl mx-auto text-center text-taupe-soft text-[16px] leading-relaxed">
            {sub}
          </p>
        </WReveal>

        {/* ── Three-column benefit grid ── */}
        <div className="mt-16 grid md:grid-cols-3 gap-10 md:divide-x divide-taupe/10">
          {items.map((item, i) => {
            const Icon = ICON_MAP[item.icon as IconKey] ?? CalmIcon;
            return (
              <WReveal
                key={item.title}
                variant="blur"
                delay={i * 100}
                className="px-4 flex flex-col items-center text-center"
              >
                {/* Icon halo */}
                <span className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-oat-200">
                  <Icon className="h-8 w-8 text-forest-deep" />
                </span>

                {/* Title */}
                <h3 className="mt-5 serif-display text-xl text-forest-deep">
                  {item.title}
                </h3>

                {/* Body */}
                <p className="mt-3 text-[14px] leading-relaxed text-taupe-soft max-w-[260px]">
                  {item.body}
                </p>
              </WReveal>
            );
          })}
        </div>

        {/* Subtle bottom rule */}
        <div className="mt-16 h-px bg-taupe/10" aria-hidden />
      </div>
    </section>
  );
}
