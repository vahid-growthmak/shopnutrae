"use client";

import { useCallback, useEffect, useState } from "react";
import { motion } from "motion/react";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import { cn } from "@/lib/utils";
import { Chip, Reveal } from "@/components/ui";
import { ArrowRightIcon } from "@/components/icons";
import { services } from "@/content/site";

export default function ProductCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    loop: false,
    dragFree: false,
  });

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
    setCanScrollPrev(emblaApi.canScrollPrev());
    setCanScrollNext(emblaApi.canScrollNext());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    setScrollSnaps(emblaApi.scrollSnapList());
    emblaApi.on("select", onSelect);
    onSelect();
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi, onSelect]);

  return (
    <section id="products" className="bg-forest text-cream py-24">
      <div className="container-x">
        {/* ── Header row ── */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          {/* Left: heading */}
          <Reveal>
            <h2 className="display font-light text-cream text-4xl md:text-5xl max-w-xl">
              {services.heading.map((line, i) => (
                <span key={i} className="block">
                  {line}
                </span>
              ))}
            </h2>
          </Reveal>

          {/* Right: intro + view-all */}
          <Reveal delay={80}>
            <div className="max-w-sm">
              <p className="text-onforest-soft text-[15px] leading-relaxed">
                {services.intro}
              </p>
              <a
                href={services.shopAll.href}
                className="mt-4 inline-flex items-center gap-1 text-lime text-sm font-medium transition-opacity duration-150 hover:opacity-70"
              >
                {services.shopAll.label}
                <ArrowRightIcon className="h-3.5 w-3.5 shrink-0" />
              </a>
            </div>
          </Reveal>
        </div>

        {/* ── Embla carousel viewport ── */}
        <div
          className="overflow-hidden cursor-grab active:cursor-grabbing"
          ref={emblaRef}
        >
          <div className="flex -ml-5">
            {services.items.map((item) => (
              <div
                key={item.code}
                className="pl-5 min-w-0 flex-[0_0_85%] sm:flex-[0_0_50%] lg:flex-[0_0_25%]"
              >
                <motion.div
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  className={cn(
                    "group relative flex flex-col rounded-[24px] bg-forest-600 p-6 h-full"
                  )}
                >
                  {/* Code chip */}
                  <div className="flex items-center">
                    <Chip tone="outline">
                      <span className="font-mono">{item.code}</span>
                    </Chip>
                  </div>

                  {/* Service icon image */}
                  <div className="relative h-28 my-4">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-contain group-hover:scale-105 transition-transform duration-300 ease-out"
                      sizes="(min-width: 1200px) 25vw, (min-width: 640px) 50vw, 85vw"
                    />
                  </div>

                  {/* Title + blurb */}
                  <p className="text-xl font-light text-cream">{item.title}</p>
                  <p className="text-[13px] text-onforest-soft mt-2 leading-relaxed">
                    {item.blurb}
                  </p>

                  {/* Text link CTA */}
                  <div className="mt-auto pt-5">
                    <a
                      href={item.href}
                      className="inline-flex items-center gap-1.5 text-lime text-sm font-medium hover:gap-2.5 transition-all duration-150"
                    >
                      {item.cta}
                      <ArrowRightIcon className="h-4 w-4 shrink-0" />
                    </a>
                  </div>
                </motion.div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Controls row: dots (left) + arrows (right) ── */}
        <div className="mt-10 flex items-center justify-between">
          {/* Dot pagination */}
          <div className="flex items-center gap-2">
            {scrollSnaps.map((_, i) => (
              <button
                key={i}
                onClick={() => emblaApi?.scrollTo(i)}
                aria-label={`Go to slide ${i + 1}`}
                className={cn(
                  "h-2 rounded-full transition-all duration-200",
                  i === selectedIndex
                    ? "w-6 bg-lime"
                    : "w-2 bg-cream/30 hover:bg-cream/50"
                )}
              />
            ))}
          </div>

          {/* Arrow buttons */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => emblaApi?.scrollPrev()}
              disabled={!canScrollPrev}
              aria-label="Previous slide"
              className="h-11 w-11 rounded-full border border-cream/20 text-cream flex items-center justify-center hover:bg-cream hover:text-forest transition-colors duration-150 disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <ArrowRightIcon className="h-4 w-4 rotate-180" />
            </button>
            <button
              onClick={() => emblaApi?.scrollNext()}
              disabled={!canScrollNext}
              aria-label="Next slide"
              className="h-11 w-11 rounded-full border border-cream/20 text-cream flex items-center justify-center hover:bg-cream hover:text-forest transition-colors duration-150 disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <ArrowRightIcon className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
