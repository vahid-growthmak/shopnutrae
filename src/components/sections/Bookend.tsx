"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { Button, Eyebrow, Reveal } from "@/components/ui";
import { bookend } from "@/content/site";

/* ─────────────────────────────────────────────────────────
   Shared card frame — two variants share the same shell
───────────────────────────────────────────────────────── */
function CardShell({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "group relative overflow-hidden rounded-[28px] h-[460px]",
        className
      )}
    >
      {children}
    </div>
  );
}

/* ─────────────────────────────────────────────────────────
   Card A — Nutrae Labs (dark forest, B2B)
───────────────────────────────────────────────────────── */
function LabsCard() {
  return (
    <CardShell>
      {/* Background image + overlay */}
      <motion.div
        className="absolute inset-0"
        whileHover={{ scale: 1.05 }}
        transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
      >
        <Image
          src={bookend.labs.image}
          alt="Nutrae Labs — manufacturing facility"
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover"
          priority={false}
        />
      </motion.div>

      {/* Dark forest overlay */}
      <div
        aria-hidden
        className="absolute inset-0 bg-forest/70 z-10 pointer-events-none"
      />

      {/* Gradient lift at bottom for legibility */}
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-forest/80 to-transparent z-10 pointer-events-none"
      />

      {/* Content */}
      <div className="relative z-20 p-9 h-full flex flex-col">
        {/* Location eyebrow — top */}
        <Eyebrow className="text-cream/70 text-[11px]" dot>
          {bookend.labs.location}
        </Eyebrow>

        {/* Headline + body — pushed to bottom */}
        <div className="mt-auto">
          <h3
            className={cn(
              "display font-light text-4xl md:text-5xl leading-[1.05]"
            )}
          >
            <span className="block text-cream">{bookend.labs.title[0]}</span>
            <span className="block text-lime">{bookend.labs.title[1]}</span>
          </h3>

          <p className="mt-4 text-onforest-soft text-sm leading-relaxed max-w-sm">
            {bookend.labs.body}
          </p>

          <Button
            variant="light"
            size="md"
            href={bookend.labs.cta.href}
            className="mt-6 self-start"
          >
            {bookend.labs.cta.label}
          </Button>
        </div>
      </div>
    </CardShell>
  );
}

/* ─────────────────────────────────────────────────────────
   Card B — Shop / Consumer (emerald, centred)
───────────────────────────────────────────────────────── */
function ShopCard() {
  return (
    <CardShell className="bg-emerald">
      {/* Background image — semi-transparent */}
      <motion.div
        className="absolute inset-0"
        whileHover={{ scale: 1.05 }}
        transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
      >
        <Image
          src={bookend.shop.image}
          alt="Geroprotect Essentials — cellular nutrition"
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover opacity-50"
          priority={false}
        />
      </motion.div>

      {/* Emerald overlay for brand wash */}
      <div
        aria-hidden
        className="absolute inset-0 bg-emerald/60 z-10 pointer-events-none"
      />

      {/* Content — centred */}
      <div className="relative z-20 p-9 h-full flex flex-col items-center justify-center text-center">
        <h3
          className={cn(
            "display font-light text-cream text-4xl md:text-5xl max-w-md leading-[1.05]"
          )}
        >
          {bookend.shop.heading}
        </h3>

        <p className="mt-3 text-cream/80 text-sm leading-relaxed max-w-xs">
          {bookend.shop.sub}
        </p>

        <Button
          variant="light"
          size="lg"
          href={bookend.shop.cta.href}
          className="mt-6"
        >
          {bookend.shop.cta.label}
        </Button>
      </div>
    </CardShell>
  );
}

/* ─────────────────────────────────────────────────────────
   Section export
───────────────────────────────────────────────────────── */
export default function Bookend() {
  return (
    <section
      id="partners"
      aria-label="Nutrae Labs partnership and shop"
      className="bg-cream py-16"
    >
      <div className="container-x">
        <div className="grid md:grid-cols-2 gap-5">
          <Reveal>
            <LabsCard />
          </Reveal>

          <Reveal delay={120}>
            <ShopCard />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
