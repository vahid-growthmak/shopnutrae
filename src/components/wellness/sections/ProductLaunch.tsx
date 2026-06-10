"use client";

import { cn } from "@/lib/utils";
import { WReveal, WButton } from "@/components/wellness/ui";
import { ArrowIcon } from "@/components/wellness/icons";
import Image from "next/image";
import { wellnessLaunch } from "@/content/wellness";

export default function ProductLaunch() {
  const { badge, heading, sub, cta, image } = wellnessLaunch;

  return (
    <section className="bg-forest-deep text-oat py-24 md:py-28">
      <div className="container-x">
        <div className="grid md:grid-cols-2 gap-12 items-center">

          {/* ── LEFT — product image card ── */}
          <WReveal variant="scale">
            <div
              className={cn(
                "relative rounded-[28px] overflow-hidden",
                "bg-forest-deep-700",
                "h-[420px] md:h-[500px]",
              )}
            >
              <Image
                src={image}
                alt={`${heading[0]} ${heading[1]}`}
                fill
                className="object-contain p-10"
                sizes="(max-width: 768px) 100vw, 50vw"
              />

              {/* Soft inner vignette for depth */}
              <div
                className="pointer-events-none absolute inset-0 rounded-[28px]"
                style={{
                  background:
                    "radial-gradient(ellipse at 50% 110%, rgba(64,78,59,0.55) 0%, transparent 70%)",
                }}
                aria-hidden
              />
            </div>
          </WReveal>

          {/* ── RIGHT — copy + CTA ── */}
          <WReveal variant="blur" className="flex flex-col">

            {/* Badge chip */}
            <span className="inline-flex self-start rounded-full bg-sage text-forest-deep px-3 py-1 eyebrow-warm">
              {badge}
            </span>

            {/* Headline */}
            <h2 className="mt-5 serif-display text-oat text-4xl md:text-5xl">
              <span className="block">{heading[0]}</span>
              <em className="italic font-normal text-sage">{heading[1]}</em>
            </h2>

            {/* Sub-copy */}
            <p className="mt-5 text-onforest-warm max-w-md leading-relaxed text-[16px]">
              {sub}
            </p>

            {/* CTA */}
            <WButton
              variant="sage"
              size="lg"
              href={cta.href}
              className="mt-7 self-start"
            >
              {cta.label}
              <ArrowIcon className="h-4 w-4" />
            </WButton>

            {/* Reassurance micro-copy */}
            <p className="mt-4 eyebrow-warm text-onforest-warm/60 tracking-widest text-[10px]">
              Third-party tested · Free UAE delivery
            </p>
          </WReveal>

        </div>
      </div>
    </section>
  );
}
