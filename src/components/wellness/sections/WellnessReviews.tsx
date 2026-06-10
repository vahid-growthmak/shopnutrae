"use client";

import { cn } from "@/lib/utils";
import { WReveal, Stars } from "@/components/wellness/ui";
import { wellnessReviews } from "@/content/wellness";

export default function WellnessReviews() {
  const { heading, sub, items } = wellnessReviews;

  return (
    <section className="bg-oat text-taupe py-24">
      <div className="container-x">

        {/* ── Centered header ── */}
        <WReveal variant="blur" className="flex flex-col items-center text-center">
          <h2 className={cn("serif-display text-forest-deep text-4xl md:text-5xl")}>
            <span className="block">{heading[0]}</span>
            <em className="italic font-normal">{heading[1]}</em>
          </h2>
          <p className="mt-3 text-taupe-soft text-center max-w-md">{sub}</p>
        </WReveal>

        {/* ── Cards grid ── */}
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, i) => (
            <WReveal key={i} variant="blur" delay={i * 80}>
              <div className="h-full rounded-[18px] bg-oat-100 border border-taupe/8 p-7 flex flex-col">
                <Stars rating={item.rating} className="text-forest-deep" />

                <p className="mt-4 serif-display text-[18px] leading-snug text-forest-deep flex-1">
                  &ldquo;{item.quote}&rdquo;
                </p>

                <footer className="mt-6">
                  <p className="font-medium text-taupe">{item.name}</p>
                  <p className="text-[13px] text-taupe-soft">{item.role}</p>
                </footer>
              </div>
            </WReveal>
          ))}
        </div>

      </div>
    </section>
  );
}
