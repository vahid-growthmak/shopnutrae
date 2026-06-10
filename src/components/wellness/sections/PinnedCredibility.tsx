"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { wellnessCredibility } from "@/content/wellness";

export default function PinnedCredibility() {
  const { eyebrow, heading, points } = wellnessCredibility;
  const [activeIndex, setActiveIndex] = useState(0);

  // One ref per point block
  const pointRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const elements = pointRefs.current.filter(
      (el): el is HTMLDivElement => el !== null
    );
    if (elements.length === 0) return;

    // Fire when the block crosses the vertical center band of the viewport
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = elements.indexOf(entry.target as HTMLDivElement);
            if (idx !== -1) setActiveIndex(idx);
          }
        });
      },
      {
        // Only trigger when the element occupies the central 10% band of the viewport
        rootMargin: "-45% 0px -45% 0px",
        threshold: 0,
      }
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section
      className="bg-oat text-taupe py-20 md:py-28"
      aria-labelledby="credibility-heading"
    >
      {/* ── Section header ── */}
      <div className="container-x text-center">
        <p className="eyebrow-warm text-forest-deep">{eyebrow}</p>
        <h2
          id="credibility-heading"
          className="mt-4 serif-display text-forest-deep text-4xl md:text-5xl"
        >
          {heading[0]}{" "}
          <em className="italic font-normal">{heading[1]}</em>
        </h2>
      </div>

      {/* ── Body: sticky image + scrolling points ── */}
      <div className="container-x mt-14">
        <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-start">

          {/* ── LEFT: pinned image (sticky on mobile + desktop) ── */}
          <div className="sticky top-20 md:top-24 z-10 h-[34vh] md:h-[72vh]">
            <div
              className={cn(
                "relative h-full w-full rounded-[24px] overflow-hidden",
                "bg-oat-200"
              )}
            >
              {/* Soft sage radial glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "radial-gradient(ellipse 70% 60% at 50% 50%, rgba(186,200,177,0.45) 0%, transparent 70%)",
                }}
              />

              {/* Crossfading image — swaps to the active claim's image */}
              <AnimatePresence mode="popLayout">
                <motion.div
                  key={activeIndex}
                  className="absolute inset-0"
                  initial={{ opacity: 0, scale: 1.06 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Image
                    src={points[activeIndex].image}
                    alt={`Nutrae — ${points[activeIndex].tag}`}
                    fill
                    className="object-contain p-10"
                    sizes="(max-width: 768px) 100vw, 50vw"
                    priority={activeIndex === 0}
                  />
                </motion.div>
              </AnimatePresence>

              {/* Active point label overlay — bottom of image card */}
              <div className="absolute bottom-0 inset-x-0 p-5 bg-gradient-to-t from-oat-200/90 to-transparent pointer-events-none">
                <motion.p
                  key={activeIndex}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  className="eyebrow-warm text-forest-deep text-[10px]"
                >
                  {points[activeIndex].tag}
                </motion.p>
              </div>
            </div>
          </div>

          {/* ── RIGHT: scrolling points ── */}
          <div className="flex flex-col">
            {points.map((point, idx) => (
              <div
                key={idx}
                ref={(el) => {
                  pointRefs.current[idx] = el;
                }}
                className={cn(
                  "min-h-[46vh] md:min-h-[70vh] flex flex-col justify-center py-6",
                  "transition-opacity duration-500",
                  idx === activeIndex ? "opacity-100" : "opacity-40"
                )}
              >
                {/* Tag */}
                <p className="eyebrow-warm text-forest-deep flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className={cn(
                      "inline-block h-[6px] w-[6px] rounded-full bg-sage",
                      "transition-transform duration-500",
                      idx === activeIndex ? "scale-125" : "scale-100"
                    )}
                  />
                  {point.tag}
                </p>

                {/* Title */}
                <h3 className="mt-4 serif-display text-forest-deep text-3xl md:text-4xl">
                  {point.title}
                </h3>

                {/* Body */}
                <p className="mt-4 text-taupe-soft text-[16px] leading-relaxed max-w-md">
                  {point.body}
                </p>

                {/* Subtle divider — hidden on last item */}
                {idx < points.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="mt-12 h-px w-16 bg-oat-200 opacity-60"
                  />
                )}
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
