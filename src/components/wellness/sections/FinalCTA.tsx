"use client";

import { cn } from "@/lib/utils";
import { WReveal, WButton } from "@/components/wellness/ui";
import { ArrowIcon } from "@/components/wellness/icons";
import { wellnessFinalCta } from "@/content/wellness";

export default function FinalCTA() {
  const { heading, sub, cta } = wellnessFinalCta;

  return (
    <section
      className={cn(
        "bg-sage text-forest-deep",
        "py-28 md:py-36",
        "text-center relative overflow-hidden"
      )}
    >
      {/* Faint oversized oat-tinted blob — left side warmth */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-48 top-1/2 -translate-y-1/2 h-[640px] w-[640px] rounded-full bg-oat blur-3xl opacity-25"
      />

      {/* Faint right-side depth blob */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-32 bottom-0 h-[440px] w-[440px] rounded-full bg-forest-deep blur-3xl opacity-10"
      />

      {/* Oversized leaf outline — editorial background mark */}
      <svg
        aria-hidden
        viewBox="0 0 240 320"
        fill="none"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[480px] h-auto opacity-[0.06]"
      >
        <path
          d="M120 310 C120 310 20 240 20 140 C20 60 80 10 120 10 C160 10 220 60 220 140 C220 240 120 310 120 310Z"
          fill="currentColor"
        />
        <line x1="120" y1="10" x2="120" y2="310" stroke="currentColor" strokeWidth="2" />
        <path d="M60 180 C90 170 120 165 150 170" stroke="currentColor" strokeWidth="2" fill="none" />
      </svg>

      {/* Content */}
      <div className="container-x relative z-10">
        <WReveal variant="blur" className="flex flex-col items-center">

          {/* Eyebrow micro-label */}
          <span className="eyebrow-warm text-forest-deep/60 mb-6 tracking-widest">
            The Complete Ritual
          </span>

          {/* Headline */}
          <h2 className="serif-display text-forest-deep text-5xl md:text-7xl max-w-3xl mx-auto">
            <span className="block">{heading[0]}</span>
            <em className="italic font-normal">{heading[1]}</em>
          </h2>

          {/* Sub-copy */}
          <p className="mt-5 text-forest-deep/70 text-lg max-w-md mx-auto leading-relaxed">
            {sub}
          </p>

          {/* CTA button */}
          <WButton
            variant="forest"
            size="lg"
            href={cta.href}
            className="mt-8"
          >
            {cta.label}
            <ArrowIcon className="h-4 w-4" />
          </WButton>

          {/* Reassurance */}
          <p className="mt-5 eyebrow-warm text-forest-deep/50 tracking-widest text-[10px]">
            Free UAE delivery · Third-party tested · Cancel anytime
          </p>

        </WReveal>
      </div>
    </section>
  );
}
