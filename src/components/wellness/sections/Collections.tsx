"use client";

import { cn } from "@/lib/utils";
import { WReveal } from "@/components/wellness/ui";
import { ArrowIcon } from "@/components/wellness/icons";
import Image from "next/image";
import { wellnessCollections } from "@/content/wellness";

export default function Collections() {
  const { heading, sub, items } = wellnessCollections;

  return (
    <section id="collections" className="bg-oat text-taupe py-24">
      <div className="container-x">
        {/* Header */}
        <WReveal variant="blur">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-3">
            <h2 className={cn("serif-display text-forest-deep text-4xl md:text-5xl")}>
              {heading[0]}{" "}
              <em className="italic font-normal">{heading[1]}</em>
            </h2>
            <p className="mt-1 text-taupe-soft md:max-w-xs md:text-right">{sub}</p>
          </div>
        </WReveal>

        {/* Grid */}
        <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-5">
          {items.map((item, i) => (
            <WReveal key={item.name} variant="blur" delay={i * 80}>
              <a href={item.href} className="group block">
                {/* Image card */}
                <div className="relative aspect-[4/5] rounded-[20px] overflow-hidden bg-oat-200">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-contain p-6 transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                {/* Label row */}
                <div className="mt-4 flex items-center justify-between">
                  <div>
                    <p className="serif-display text-lg text-forest-deep">{item.name}</p>
                    <p className="text-[13px] text-taupe-soft">{item.count}</p>
                  </div>
                  <ArrowIcon className="h-5 w-5 text-forest-deep transition-transform group-hover:translate-x-1" />
                </div>
              </a>
            </WReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
