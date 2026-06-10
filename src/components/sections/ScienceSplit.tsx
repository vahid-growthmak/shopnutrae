"use client";

import { cn } from "@/lib/utils";
import { Button, Reveal } from "@/components/ui";
import { ArrowRightIcon } from "@/components/icons";
import Image from "next/image";
import { science } from "@/content/site";

export default function ScienceSplit() {
  return (
    <section
      id="company"
      className={cn("bg-cream text-ink py-24")}
    >
      <div className="container-x">
        <div className="grid md:grid-cols-2 gap-12 items-center">

          {/* ── LEFT ── */}
          <Reveal>
            {/* Heading */}
            <h2 className="display font-light text-ink text-4xl md:text-6xl">
              {science.heading.map((line, i) => (
                <span key={i} className="block">
                  {line}
                </span>
              ))}
            </h2>

            {/* Body */}
            <p className="mt-6 text-ink-soft text-[16px] leading-relaxed max-w-md">
              {science.body}
            </p>

            {/* CTA */}
            <Button
              variant="primary"
              size="lg"
              href={science.cta.href}
              icon={<ArrowRightIcon className="h-4 w-4" />}
              className="mt-8"
            >
              {science.cta.label}
            </Button>

            {/* Mono label */}
            <p className="mt-12 font-mono uppercase tracking-[0.14em] text-[12px] text-ink-soft">
              {science.label}
            </p>
          </Reveal>

          {/* ── RIGHT ── */}
          <Reveal delay={120}>
            <div className="relative rounded-[24px] bg-cream-200 overflow-hidden h-[440px] md:h-[520px]">
              {/* Subtle green tint overlay */}
              <div
                aria-hidden
                className="absolute inset-0 bg-emerald/5 z-10 pointer-events-none"
              />
              <Image
                src={science.image}
                alt={science.imageAlt}
                fill
                className="object-contain p-6"
                sizes="(max-width: 768px) 90vw, 45vw"
                priority={false}
              />
            </div>
          </Reveal>

        </div>
      </div>
    </section>
  );
}
