"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "@/lib/utils";
import { WReveal } from "@/components/wellness/ui";
import { ChevronIcon } from "@/components/wellness/icons";
import { wellnessFaq } from "@/content/wellness";

export default function FAQAccordion() {
  const { heading, items } = wellnessFaq;
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="journal" className="bg-oat text-taupe py-24">
      <div className="container-x">
        <div className="grid md:grid-cols-[0.8fr_1.2fr] gap-12 items-start">

          {/* ── LEFT: sticky heading ── */}
          <WReveal variant="blur" className="md:sticky md:top-28">
            <h2 className={cn("serif-display text-forest-deep text-4xl md:text-5xl")}>
              <span className="block">{heading[0]}</span>
              <em className="italic font-normal">{heading[1]}</em>
            </h2>
          </WReveal>

          {/* ── RIGHT: accordion ── */}
          <WReveal variant="blur" delay={80}>
            <ul className="divide-y divide-transparent">
              {items.map((item, i) => (
                <li key={i} className="border-b border-taupe/15">
                  <button
                    type="button"
                    className="w-full flex items-center justify-between gap-4 py-5 text-left"
                    onClick={() => setOpen(open === i ? null : i)}
                    aria-expanded={open === i}
                  >
                    <span className="serif-display text-lg md:text-xl text-forest-deep">
                      {item.q}
                    </span>
                    <ChevronIcon
                      className={cn(
                        "h-5 w-5 shrink-0 text-forest-deep transition-transform duration-300",
                        open === i && "rotate-180"
                      )}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {open === i && (
                      <motion.div
                        key="answer"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: [0.4, 0, 0.2, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pb-5 text-taupe-soft leading-relaxed max-w-xl">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              ))}
            </ul>
          </WReveal>

        </div>
      </div>
    </section>
  );
}
