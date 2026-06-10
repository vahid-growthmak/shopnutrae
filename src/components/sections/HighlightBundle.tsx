"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";
import { Button, Chip, Reveal } from "@/components/ui";
import { CheckIcon } from "@/components/icons";
import { highlight } from "@/content/site";

export default function HighlightBundle() {
  return (
    <section
      id="why"
      className={cn(
        "relative bg-cream text-ink py-24 rounded-t-[40px] -mt-10 z-10"
      )}
      aria-labelledby="highlight-heading"
    >
      <div className="container-x">
        <div className="grid md:grid-cols-12 gap-10 items-center">

          {/* ── LEFT: copy ────────────────────────────────────── */}
          <Reveal className="md:col-span-5 flex flex-col items-start">
            <Chip tone="amber">{highlight.badge}</Chip>

            <h2
              id="highlight-heading"
              className="display font-light text-ink text-4xl md:text-5xl mt-5"
            >
              {highlight.heading.map((line, i) => (
                <span key={i} className="block">
                  {line}
                </span>
              ))}
            </h2>

            <p className="mt-5 text-ink-soft text-[16px] leading-relaxed max-w-md">
              {highlight.body}
            </p>

            <ul className="mt-7 grid sm:grid-cols-2 gap-x-6 gap-y-3 w-full max-w-lg">
              {highlight.checklist.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald/10 text-emerald">
                    <CheckIcon className="h-3 w-3" />
                  </span>
                  <span className="text-[14px] leading-snug text-ink-soft">
                    {point}
                  </span>
                </li>
              ))}
            </ul>

            <Button
              variant="primary"
              size="lg"
              href={highlight.cta.href}
              className="mt-8"
            >
              {highlight.cta.label}
            </Button>
          </Reveal>

          {/* ── RIGHT: images ─────────────────────────────────── */}
          <Reveal delay={120} className="md:col-span-7">
            {/* Main duo image card */}
            <div className="relative rounded-[24px] bg-cream-200 overflow-hidden h-[360px] w-full">
              <Image
                src={highlight.mainImage}
                alt="Nutrae Essentials Duo"
                fill
                sizes="(max-width: 768px) 100vw, 58vw"
                className="object-contain p-8"
                priority
              />
            </div>

            {/* Gallery row */}
            <div className="grid grid-cols-3 gap-3 mt-3">
              {highlight.gallery.map(({ image, alt }, i) => (
                <div
                  key={i}
                  className={cn(
                    "relative rounded-[16px] bg-cream-200 overflow-hidden aspect-square",
                    "transition-transform duration-300 ease-out hover:scale-105"
                  )}
                >
                  <Image
                    src={image}
                    alt={alt}
                    fill
                    sizes="(max-width: 768px) 33vw, 18vw"
                    className="object-contain p-4"
                  />
                </div>
              ))}
            </div>
          </Reveal>

        </div>
      </div>
    </section>
  );
}
