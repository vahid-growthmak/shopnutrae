"use client";

import { cn } from "@/lib/utils";
import { WReveal } from "@/components/wellness/ui";
import { AddToCartButton } from "@/components/wellness/AddToCartButton";
import { ArrowIcon } from "@/components/wellness/icons";
import Image from "next/image";
import { wellnessBundle } from "@/content/wellness";

export default function BundleSave() {
  const { badge, heading, body, price, compareAt, cta, image } = wellnessBundle;

  return (
    <section className="bg-oat py-16 md:py-24">
      <div className="container-x">
        {/* ── Main bundle card ── */}
        <div
          className={cn(
            "relative overflow-hidden rounded-[32px]",
            "bg-forest-deep text-oat",
            "px-7 py-12 md:px-14 md:py-16"
          )}
        >
          {/* Sage radial depth blob */}
          <div
            aria-hidden
            className="pointer-events-none absolute -top-24 -right-24 h-[480px] w-[480px] rounded-full bg-sage blur-3xl opacity-40"
          />
          {/* Secondary warmth blob */}
          <div
            aria-hidden
            className="pointer-events-none absolute bottom-0 left-1/4 h-[300px] w-[300px] rounded-full bg-sage blur-3xl opacity-20"
          />

          {/* Content grid */}
          <div className="grid md:grid-cols-2 gap-10 items-center relative z-10">

            {/* ── LEFT — copy + pricing + CTA ── */}
            <WReveal variant="blur" className="flex flex-col">

              {/* Badge */}
              <span className="inline-flex self-start rounded-full bg-sage text-forest-deep px-3 py-1 eyebrow-warm">
                {badge}
              </span>

              {/* Headline */}
              <h2 className="mt-5 serif-display text-oat text-4xl md:text-5xl">
                <span className="block">{heading[0]}</span>
                <em className="italic font-normal text-sage">{heading[1]}</em>
              </h2>

              {/* Body copy */}
              <p className="mt-4 text-onforest-warm max-w-md leading-relaxed text-[16px]">
                {body}
              </p>

              {/* Price row */}
              <div className="mt-6 flex items-baseline gap-3">
                <span className="serif-display text-3xl text-oat">{price}</span>
                <span className="text-onforest-warm line-through text-lg">{compareAt}</span>
              </div>

              {/* Add to cart */}
              <AddToCartButton
                item={{
                  slug: "complete-system",
                  name: "The Complete System",
                  price: 1190,
                  currency: "AED",
                  image: image,
                  size: "Subscribe & save 20%",
                }}
                variant="sage"
                size="lg"
                className="mt-7 self-start"
              >
                {cta.label}
                <ArrowIcon className="h-4 w-4" />
              </AddToCartButton>

              {/* Reassurance */}
              <p className="mt-4 eyebrow-warm text-onforest-warm/60 tracking-widest text-[10px]">
                Free UAE delivery · Cancel anytime
              </p>
            </WReveal>

            {/* ── RIGHT — product image ── */}
            <WReveal variant="scale">
              <div className="relative h-[320px] md:h-[400px]">
                <Image
                  src={image}
                  alt="The Complete System — Essentials One + Two bundle"
                  fill
                  className="object-contain"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
            </WReveal>

          </div>
        </div>
      </div>
    </section>
  );
}
