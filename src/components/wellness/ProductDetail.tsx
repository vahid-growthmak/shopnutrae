"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "@/lib/utils";
import { WReveal, WButton, Stars } from "@/components/wellness/ui";
import { AddToCartButton } from "@/components/wellness/AddToCartButton";
import { PlusIcon, MinusIcon, ChevronIcon } from "@/components/wellness/icons";
import { type WellnessProduct } from "@/content/wellness";

/* ── Accordion section types ─────────────────────────────── */
type AccordionKey = "Description" | "Benefits" | "Ingredients" | "How to use";

const ACCORDION_SECTIONS: AccordionKey[] = [
  "Description",
  "Benefits",
  "Ingredients",
  "How to use",
];

/* ── Static review data ──────────────────────────────────── */
const REVIEWS = [
  {
    quote:
      "Six weeks in and my morning energy is the steadiest it's been in years. The difference is real.",
    name: "Dr. Amira K.",
    location: "Dubai",
    rating: 5,
  },
  {
    quote:
      "Finally a supplement that lists every active with its exact dose — no proprietary blends to hide behind.",
    name: "Marcus L.",
    location: "London",
    rating: 5,
  },
  {
    quote:
      "Replaced eight bottles with two. Recovery after training is the biggest change I've noticed.",
    name: "Sana R.",
    location: "Abu Dhabi",
    rating: 5,
  },
];

/* ── Main component ──────────────────────────────────────── */
export default function ProductDetail({ product }: { product: WellnessProduct }) {
  const [activeImage, setActiveImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState(0);
  const [qty, setQty] = useState(1);
  const [openAccordion, setOpenAccordion] = useState<AccordionKey | null>("Description");
  const [showStickyBar, setShowStickyBar] = useState(false);

  /* Scroll listener for sticky mobile buy bar */
  useEffect(() => {
    const handleScroll = () => {
      setShowStickyBar(window.scrollY > 500);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleAccordion = useCallback(
    (key: AccordionKey) => {
      setOpenAccordion((prev) => (prev === key ? null : key));
    },
    []
  );

  const cartItem = {
    slug: product.slug,
    name: product.name,
    price: product.price,
    currency: product.currency,
    image: product.images[0],
    size: product.sizes[selectedSize]?.label ?? product.sizes[0].label,
  };

  const savePct =
    product.compareAt
      ? Math.round(((product.compareAt - product.price) / product.compareAt) * 100)
      : 0;

  return (
    <>
      {/* ── Page body ─────────────────────────────────────── */}
      <div className="pt-10 pb-24">
        <div className="container-x">

          {/* ── TOP GRID ────────────────────────────────── */}
          <div className="grid md:grid-cols-2 gap-10 lg:gap-16 items-start">

            {/* ── LEFT — GALLERY ──────────────────────── */}
            <div>
              {/* Main image */}
              <div className="relative aspect-square rounded-[24px] overflow-hidden bg-oat-200">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeImage}
                    className="absolute inset-0"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                  >
                    <Image
                      src={product.images[activeImage]}
                      alt={`${product.name} — view ${activeImage + 1}`}
                      fill
                      className="object-contain p-8"
                      priority={activeImage === 0}
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Thumbnail strip */}
              {product.images.length > 1 && (
                <div className="mt-4 flex gap-3 flex-wrap">
                  {product.images.map((src, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveImage(i)}
                      aria-label={`View image ${i + 1}`}
                      className={cn(
                        "relative h-20 w-20 rounded-xl overflow-hidden bg-oat-200 border-2 transition-all duration-150",
                        i === activeImage
                          ? "border-forest-deep"
                          : "border-transparent opacity-60 hover:opacity-100"
                      )}
                    >
                      <Image
                        src={src}
                        alt={`${product.name} thumbnail ${i + 1}`}
                        fill
                        className="object-contain p-2"
                        sizes="80px"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* ── RIGHT — BUY BOX ─────────────────────── */}
            <div className="md:sticky md:top-24">

              {/* Badges */}
              {product.badges.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {product.badges.map((badge) => (
                    <span
                      key={badge}
                      className="rounded-full bg-sage/40 text-forest-deep px-3 py-1 eyebrow-warm"
                    >
                      {badge}
                    </span>
                  ))}
                </div>
              )}

              {/* Name + tagline */}
              <h1 className="mt-4 serif-display text-3xl md:text-4xl text-forest-deep">
                {product.name}
              </h1>
              <p className="mt-1 text-taupe-soft text-[15px]">{product.tagline}</p>

              {/* Rating row */}
              <div className="mt-3 flex items-center gap-2">
                <Stars rating={product.rating} className="text-forest-deep" />
                <span className="text-sm text-taupe-soft">
                  {product.rating} · {product.reviewCount.toLocaleString()} reviews
                </span>
              </div>

              {/* Price */}
              <div className="mt-5 flex items-baseline flex-wrap gap-3">
                <span className="serif-display text-3xl text-forest-deep">
                  {product.currency} {product.price.toLocaleString()}
                </span>
                {product.compareAt && (
                  <>
                    <span className="text-taupe-soft line-through text-lg">
                      {product.currency} {product.compareAt.toLocaleString()}
                    </span>
                    <span className="rounded-full bg-forest-deep text-oat px-2 py-0.5 text-[11px] eyebrow-warm">
                      Save {savePct}%
                    </span>
                  </>
                )}
              </div>

              {/* Size / plan selector */}
              <div className="mt-6 flex flex-col gap-3">
                {product.sizes.map((s, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedSize(i)}
                    className={cn(
                      "w-full flex items-center justify-between rounded-2xl border p-4 text-left transition-all duration-150",
                      i === selectedSize
                        ? "border-forest-deep bg-oat-100"
                        : "border-taupe/20 hover:border-taupe/40"
                    )}
                    aria-pressed={i === selectedSize}
                  >
                    <div>
                      <p className="font-medium text-forest-deep text-[15px]">{s.label}</p>
                      <p className="text-taupe-soft text-sm mt-0.5">{s.sublabel}</p>
                    </div>
                    {/* Radio dot */}
                    <span
                      className={cn(
                        "h-5 w-5 rounded-full border-2 flex items-center justify-center shrink-0 transition-all duration-150",
                        i === selectedSize
                          ? "border-forest-deep"
                          : "border-taupe/30"
                      )}
                    >
                      {i === selectedSize && (
                        <span className="h-2.5 w-2.5 rounded-full bg-forest-deep" />
                      )}
                    </span>
                  </button>
                ))}
              </div>

              {/* Quantity stepper */}
              <div className="mt-5 flex items-center gap-4">
                <span className="text-sm text-taupe-soft font-medium">Qty</span>
                <div className="inline-flex items-center rounded-full border border-taupe/25 overflow-hidden">
                  <button
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="h-10 w-10 flex items-center justify-center text-taupe hover:bg-oat-200 transition-colors duration-150"
                    disabled={qty <= 1}
                  >
                    <MinusIcon className="h-4 w-4" />
                  </button>
                  <span className="min-w-[2.5rem] text-center text-[15px] font-medium text-forest-deep">
                    {qty}
                  </span>
                  <button
                    onClick={() => setQty((q) => q + 1)}
                    aria-label="Increase quantity"
                    className="h-10 w-10 flex items-center justify-center text-taupe hover:bg-oat-200 transition-colors duration-150"
                  >
                    <PlusIcon className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Add to cart */}
              <AddToCartButton
                item={cartItem}
                qty={qty}
                variant="forest"
                size="lg"
                className="mt-5 w-full"
              >
                Add to cart &middot; {product.currency}{" "}
                {(product.price * qty).toLocaleString()}
              </AddToCartButton>

              {/* Buy now — second AddToCartButton styled as sage */}
              <AddToCartButton
                item={cartItem}
                qty={qty}
                variant="sage"
                size="lg"
                className="mt-3 w-full"
              >
                Buy now
              </AddToCartButton>

              {/* Trust line */}
              <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-[12px] text-taupe-soft">
                <span>&#10003; Third-party tested</span>
                <span>&#10003; Free UAE delivery over AED&nbsp;250</span>
                <span>&#10003; Ships today</span>
              </div>

              {/* Accordion */}
              <div className="mt-8 border-t border-taupe/15">
                {ACCORDION_SECTIONS.map((section) => (
                  <div key={section} className="border-b border-taupe/15">
                    <button
                      onClick={() => toggleAccordion(section)}
                      className="w-full flex items-center justify-between py-4 text-left group"
                      aria-expanded={openAccordion === section}
                    >
                      <span className="text-[15px] font-medium text-forest-deep">
                        {section}
                      </span>
                      <ChevronIcon
                        className={cn(
                          "h-5 w-5 text-taupe-soft transition-transform duration-200",
                          openAccordion === section && "rotate-180"
                        )}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {openAccordion === section && (
                        <motion.div
                          key={section}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="pb-5 text-[14px] text-taupe leading-relaxed">
                            {section === "Description" && (
                              <p>{product.shortDesc}</p>
                            )}
                            {section === "Benefits" && (
                              <ul className="space-y-2">
                                {product.benefits.map((b) => (
                                  <li key={b} className="flex items-start gap-2.5">
                                    <span className="mt-1 h-3.5 w-3.5 shrink-0 rounded-full bg-sage/60 flex items-center justify-center">
                                      <svg
                                        viewBox="0 0 12 12"
                                        className="h-2 w-2 text-forest-deep"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth={2}
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                      >
                                        <path d="M2 6l3 3 5-5" />
                                      </svg>
                                    </span>
                                    {b}
                                  </li>
                                ))}
                              </ul>
                            )}
                            {section === "Ingredients" && (
                              <p>{product.ingredients}</p>
                            )}
                            {section === "How to use" && (
                              <p>{product.howToUse}</p>
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
              </div>
            </div>
            {/* end buy box */}
          </div>
          {/* end top grid */}
        </div>

        {/* ── BELOW THE FOLD ───────────────────────────────── */}

        {/* Science/lifestyle split */}
        <WReveal as="section" className="mt-24">
          <div className="container-x">
            <div className="grid md:grid-cols-2 gap-10 lg:gap-16 items-center">
              <div>
                <p className="eyebrow-warm text-taupe-soft mb-4">The science</p>
                <h2 className="serif-display text-3xl md:text-4xl text-forest-deep leading-snug">
                  Boosts energy &amp; supports{" "}
                  <em className="italic font-normal">healthy aging.</em>
                </h2>
                <p className="mt-5 text-[15px] text-taupe leading-relaxed max-w-prose">
                  Every active in {product.name} is pathway-targeted — supporting SIRT,
                  AMPK, mTOR, NRF2 and NF-κB, the five master regulators of cellular
                  aging. No proprietary blends, no extracts. Just clean, precisely
                  dosed ingredients at the maximum advisable level, verified by
                  independent COA per batch.
                </p>
                <p className="mt-4 text-[15px] text-taupe leading-relaxed max-w-prose">
                  The result: sustained cellular energy, sharper focus and measurable
                  resilience — not a short-lived boost, but a ritual that compounds
                  over time.
                </p>
                <div className="mt-8 flex gap-8">
                  {[
                    { value: "100%", label: "Active ingredients" },
                    { value: "GMP", label: "Certified facility" },
                    { value: "COA", label: "Per batch" },
                  ].map((s) => (
                    <div key={s.label}>
                      <p className="serif-display text-2xl text-forest-deep">{s.value}</p>
                      <p className="eyebrow-warm text-taupe-soft mt-1">{s.label}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="relative aspect-[4/5] rounded-[24px] overflow-hidden bg-oat-200">
                <Image
                  src="/science/metabolism.png"
                  alt="Cellular metabolism and longevity science"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
            </div>
          </div>
        </WReveal>

        {/* Reviews strip */}
        <WReveal as="section" className="mt-24">
          <div className="container-x">
            <div className="mb-10 text-center">
              <p className="eyebrow-warm text-taupe-soft mb-3">What members say</p>
              <h2 className="serif-display text-3xl md:text-4xl text-forest-deep">
                Real routines,{" "}
                <em className="italic font-normal">real results.</em>
              </h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {REVIEWS.map((r, i) => (
                <WReveal key={i} delay={i * 80}>
                  <article
                    className="bg-oat-100 rounded-[18px] p-6 flex flex-col gap-4"
                    aria-label="Customer testimonial"
                  >
                    <Stars rating={r.rating} className="text-forest-deep" />
                    <blockquote>
                      <p className="text-[15px] text-taupe leading-relaxed">
                        &ldquo;{r.quote}&rdquo;
                      </p>
                    </blockquote>
                    <footer className="mt-auto pt-2 border-t border-taupe/10">
                      <p className="text-[13px] font-medium text-forest-deep">{r.name}</p>
                      <p className="text-[12px] text-taupe-soft">{r.location}</p>
                    </footer>
                  </article>
                </WReveal>
              ))}
            </div>
          </div>
        </WReveal>

        {/* Closing CTA band */}
        <WReveal as="section" className="mt-24">
          <div className="container-x">
            <div className="bg-forest-deep rounded-[24px] px-8 py-14 md:px-16 text-center flex flex-col items-center gap-6">
              <p className="eyebrow-warm text-sage">Clarity before you commit</p>
              <h2 className="serif-display text-3xl md:text-4xl text-oat max-w-lg">
                Every ingredient listed.{" "}
                <em className="italic font-normal">Every dose justified.</em>
              </h2>
              <p className="text-[15px] text-onforest-warm max-w-md leading-relaxed">
                No blends, no fillers — 100% actives at the maximum advisable level.
                GMP-made and third-party tested, with a certificate of analysis for
                every batch.
              </p>
              <AddToCartButton
                item={cartItem}
                qty={1}
                variant="cream"
                size="lg"
              >
                Add {product.name} to cart &middot; {product.currency}{" "}
                {product.price.toLocaleString()}
              </AddToCartButton>
              <p className="text-[12px] text-onforest-warm/70">
                Free UAE delivery over AED 250 · Ships today
              </p>
            </div>
          </div>
        </WReveal>
      </div>

      {/* ── STICKY MOBILE BUY BAR ─────────────────────────── */}
      <AnimatePresence>
        {showStickyBar && (
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-oat/95 backdrop-blur border-t border-taupe/15 p-3 flex items-center gap-3"
            aria-label="Quick add to cart"
          >
            <div className="flex-1 min-w-0">
              <p className="text-[13px] font-medium text-forest-deep truncate">
                {product.name}
              </p>
              <p className="text-[12px] text-taupe-soft">
                {product.currency} {product.price.toLocaleString()}
              </p>
            </div>
            <AddToCartButton
              item={cartItem}
              qty={qty}
              variant="forest"
              size="sm"
              className="shrink-0"
            >
              Add to cart
            </AddToCartButton>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
