"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { cn } from "@/lib/utils";
import { Chip, Reveal } from "@/components/ui";
import { ArrowRightIcon } from "@/components/icons";
import { reviews } from "@/content/site";

export default function ReviewCarousel() {
  const autoplay = useRef(
    Autoplay({ delay: 3800, stopOnInteraction: false, stopOnMouseEnter: true })
  );

  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: "center" },
    [autoplay.current]
  );

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    setScrollSnaps(emblaApi.scrollSnapList());
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi, onSelect]);

  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="bg-cream text-ink py-24 overflow-hidden"
    >
      {/* ── Centered header ── */}
      <div className="container-x">
        <Reveal>
          <div className="flex flex-col items-center text-center">
            <h2
              id="reviews-heading"
              className="display font-light text-ink text-3xl md:text-5xl text-center max-w-2xl"
            >
              {reviews.heading.map((line, i) => (
                <span key={i} className="block">
                  {line}
                </span>
              ))}
            </h2>
            <p className="mt-4 text-ink-soft text-center text-[15px] max-w-md leading-relaxed">
              {reviews.sub}
            </p>
          </div>
        </Reveal>
      </div>

      {/* ── Embla viewport ── */}
      <div className="mt-12 -mx-2.5">
        <div
          className="overflow-hidden cursor-grab active:cursor-grabbing"
          ref={emblaRef}
        >
          <div className="flex">
            {reviews.items.map((item, i) => (
              <div
                key={i}
                className="min-w-0 flex-[0_0_90%] sm:flex-[0_0_580px] px-2.5"
              >
                <article
                  aria-label={`Review by ${item.name}`}
                  className={cn(
                    "relative h-[400px] rounded-[24px] overflow-hidden",
                    "bg-forest text-cream"
                  )}
                >
                  {/* Background image */}
                  <Image
                    src={item.image}
                    alt=""
                    fill
                    className="object-cover opacity-70"
                    sizes="(min-width: 640px) 580px, 90vw"
                  />

                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-forest/90 via-forest/30 to-transparent" />

                  {/* Tag pill — top right */}
                  <Chip tone="lime" className="absolute top-4 right-4 z-10">
                    {item.tag}
                  </Chip>

                  {/* Quote + attribution — bottom left */}
                  <div className="absolute bottom-0 left-0 right-0 p-7 z-10">
                    <blockquote>
                      <p className="text-cream text-lg md:text-xl font-light leading-snug">
                        &ldquo;{item.quote}&rdquo;
                      </p>
                    </blockquote>
                    <footer className="mt-4">
                      <p className="text-cream font-medium text-[15px]">
                        {item.name}
                      </p>
                      <p className="text-onforest-soft text-sm mt-0.5">
                        {item.role}
                      </p>
                    </footer>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Controls: prev · dots · next ── */}
      <div className="mt-8 flex items-center justify-center gap-4">
        {/* Prev */}
        <button
          onClick={() => emblaApi?.scrollPrev()}
          aria-label="Previous review"
          className={cn(
            "h-11 w-11 rounded-full border border-ink/20",
            "flex items-center justify-center",
            "text-ink hover:bg-ink hover:text-cream",
            "transition-all duration-150 ease-out"
          )}
        >
          <ArrowRightIcon className="h-4 w-4 rotate-180" />
        </button>

        {/* Dot pagination */}
        <div className="flex items-center gap-2" role="tablist" aria-label="Review slides">
          {scrollSnaps.map((_, i) => (
            <button
              key={i}
              role="tab"
              aria-selected={i === selectedIndex}
              aria-label={`Go to review ${i + 1}`}
              onClick={() => emblaApi?.scrollTo(i)}
              className={cn(
                "h-2 rounded-full transition-all duration-300 ease-out",
                i === selectedIndex
                  ? "w-6 bg-emerald"
                  : "w-2 bg-ink/20"
              )}
            />
          ))}
        </div>

        {/* Next */}
        <button
          onClick={() => emblaApi?.scrollNext()}
          aria-label="Next review"
          className={cn(
            "h-11 w-11 rounded-full border border-ink/20",
            "flex items-center justify-center",
            "text-ink hover:bg-ink hover:text-cream",
            "transition-all duration-150 ease-out"
          )}
        >
          <ArrowRightIcon className="h-4 w-4" />
        </button>
      </div>
    </section>
  );
}
