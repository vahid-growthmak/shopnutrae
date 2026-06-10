"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/ui";
import { values } from "@/content/site";

export default function UgcGrid() {
  return (
    <section
      aria-labelledby="values-heading"
      className="bg-cream text-ink py-24"
    >
      <div className="container-x">

        {/* ── Headline ── */}
        <Reveal>
          <h2
            id="values-heading"
            className="display font-light text-ink text-3xl md:text-5xl text-center max-w-3xl mx-auto"
          >
            {values.heading.map((line, i) => (
              <span key={i} className="block">
                {line}
              </span>
            ))}
          </h2>
        </Reveal>

        {/* ── Values card grid ── */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {values.items.map((item, i) => (
            <Reveal key={item.no} delay={i * 60}>
              <motion.div
                className={cn(
                  "h-full rounded-[24px] bg-cream-200 p-8 flex flex-col",
                  "transition-colors duration-200 hover:bg-cream-300"
                )}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
              >
                {/* Number */}
                <span className="font-mono text-[13px] tracking-[0.14em] text-emerald">
                  {item.no}
                </span>

                {/* Title */}
                <h3 className="mt-4 text-xl md:text-2xl font-light text-ink">
                  {item.title}
                </h3>

                {/* Body */}
                <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">
                  {item.body}
                </p>
              </motion.div>
            </Reveal>
          ))}
        </div>

      </div>
    </section>
  );
}
