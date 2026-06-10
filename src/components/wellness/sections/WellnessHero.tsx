"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { WReveal, WButton, Stars } from "@/components/wellness/ui";
import { NutraeLeaf, ArrowIcon } from "@/components/wellness/icons";
import { wellnessHero } from "@/content/wellness";

export default function WellnessHero() {
  const {
    badge,
    headlinePre,
    headlineItalic,
    headlinePost,
    sub,
    ctaPrimary,
    ctaSecondary,
    rating,
    ratingLabel,
    image,
    imageAlt,
  } = wellnessHero;

  return (
    <section
      className={cn(
        "relative overflow-hidden",
        "bg-sage-soft",
        "pt-16 md:pt-24 pb-20 md:pb-28",
        "min-h-[86vh] flex items-center"
      )}
      aria-label="Hero"
    >
      {/* Organic blob backgrounds */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        {/* Large sage blob — top-left */}
        <div className="absolute -top-32 -left-40 h-[640px] w-[640px] rounded-full bg-sage opacity-60 blur-[100px]" />
        {/* Forest-deep blob — bottom-right */}
        <div className="absolute bottom-0 right-[-10%] h-[520px] w-[520px] rounded-full bg-forest-deep/30 opacity-60 blur-[100px]" />
        {/* Oat blob — center-right */}
        <div className="absolute top-[20%] right-[30%] h-[380px] w-[380px] rounded-full bg-oat opacity-60 blur-[100px]" />
      </div>

      <div className="container-x relative z-10 w-full">
        <div className="grid md:grid-cols-2 gap-12 items-center">

          {/* ── LEFT COLUMN ── */}
          <WReveal variant="blur">
            {/* Trust pill */}
            <div className="inline-flex items-center gap-2 rounded-full bg-forest-deep/8 border border-forest-deep/15 px-3.5 py-1.5">
              <NutraeLeaf className="h-4 w-3.5 text-forest-deep" />
              <span className="eyebrow-warm text-forest-deep">{badge}</span>
            </div>

            {/* Headline */}
            <h1 className="mt-6 serif-display text-forest-deep text-[44px] leading-[1.04] sm:text-6xl md:text-[68px]">
              {headlinePre}{" "}
              <em className="italic font-normal text-forest-deep/80">
                {headlineItalic}
              </em>{" "}
              {headlinePost}
            </h1>

            {/* Sub */}
            <p className="mt-6 max-w-md text-[16px] leading-relaxed text-taupe">
              {sub}
            </p>

            {/* CTA row */}
            <div className="mt-8 flex flex-wrap gap-3">
              <WButton variant="forest" size="lg" href={ctaPrimary.href}>
                {ctaPrimary.label}
                <ArrowIcon className="h-4 w-4" />
              </WButton>
              <WButton variant="outline" size="lg" href={ctaSecondary.href}>
                {ctaSecondary.label}
              </WButton>
            </div>

            {/* Rating row */}
            <div className="mt-8 flex items-center gap-3">
              <Stars rating={5} className="text-forest-deep" />
              <span className="text-sm text-taupe">
                <strong>{rating}</strong> · {ratingLabel}
              </span>
            </div>
          </WReveal>

          {/* ── RIGHT COLUMN ── */}
          <WReveal variant="scale" delay={120}>
            <div
              className={cn(
                "relative rounded-[28px] overflow-hidden",
                "bg-oat-200",
                "h-[440px] md:h-[560px]",
                "shadow-[0_30px_80px_-30px_rgba(64,78,59,0.4)]"
              )}
            >
              <motion.div
                className="absolute inset-0 flex items-center justify-center"
                animate={{ y: [0, -12, 0] }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <Image
                  src={image}
                  alt={imageAlt}
                  fill
                  className="object-contain p-10"
                  priority
                />
              </motion.div>
            </div>
          </WReveal>

        </div>
      </div>
    </section>
  );
}
