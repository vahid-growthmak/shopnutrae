"use client";

import { cn } from "@/lib/utils";
import { WReveal, WButton } from "@/components/wellness/ui";
import { ArrowIcon } from "@/components/wellness/icons";
import Image from "next/image";
import { wellnessIngredients } from "@/content/wellness";

export default function IngredientsStory() {
  const { eyebrow, heading, body, cta, image, stats } = wellnessIngredients;

  return (
    <section id="science" className="bg-oat text-taupe py-24">
      <div className="container-x grid md:grid-cols-2 gap-12 items-center">
        {/* LEFT — image */}
        <WReveal variant="scale">
          <div className="relative rounded-[24px] overflow-hidden bg-oat-200 h-[420px] md:h-[520px]">
            <Image
              src={image}
              alt={heading[0] + " " + heading[1]}
              fill
              className="object-contain p-10"
            />
          </div>
        </WReveal>

        {/* RIGHT — copy */}
        <WReveal variant="blur">
          <p className="eyebrow-warm text-forest-deep">{eyebrow}</p>

          <h2 className={cn("mt-4 serif-display text-forest-deep text-4xl md:text-5xl")}>
            {heading[0]}{" "}
            <em className="italic font-normal">{heading[1]}</em>
          </h2>

          <p className="mt-5 text-taupe-soft leading-relaxed max-w-md">{body}</p>

          <WButton variant="forest" size="lg" href={cta.href} className="mt-7">
            {cta.label}
            <ArrowIcon className="h-4 w-4" />
          </WButton>

          {/* Stats row */}
          <div className="mt-10 grid grid-cols-3 gap-6 border-t border-taupe/15 pt-8">
            {stats.map((stat) => (
              <div key={stat.label}>
                <p className="serif-display text-3xl md:text-4xl text-forest-deep">
                  {stat.value}
                </p>
                <p className="mt-1 text-[12px] uppercase tracking-wide text-taupe-soft">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </WReveal>
      </div>
    </section>
  );
}
