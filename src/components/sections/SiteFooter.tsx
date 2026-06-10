"use client";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui";
import { NutraeWordmark } from "@/components/icons";
import { footer } from "@/content/site";

export default function SiteFooter() {
  const [copyright, ...legalLinks] = footer.legal;

  return (
    <footer className="bg-forest text-cream pt-20 overflow-hidden">
      {/* ── Main content container ───────────────────────────────── */}
      <div className="container-x">

        {/* ── TOP GRID: Mission + Newsletter (left) | Nav columns (right) ── */}
        <div className="grid md:grid-cols-2 gap-12">

          {/* ── LEFT — Brand + Mission + Newsletter ─────────────────── */}
          <div>
            {/* Wordmark */}
            <NutraeWordmark className="text-2xl" />

            {/* Mission statement */}
            <p className="mt-6 display font-light text-2xl md:text-3xl text-cream max-w-md leading-[1.2]">
              {footer.mission}
            </p>

            {/* Newsletter block */}
            <div className="mt-8">
              <p className="text-onforest-soft text-sm">
                {footer.newsletter.label}
              </p>

              {/* Pill input row */}
              <div className="mt-3 flex max-w-md">
                <input
                  type="email"
                  placeholder={footer.newsletter.placeholder}
                  aria-label={footer.newsletter.label}
                  className={cn(
                    "flex-1 rounded-full bg-forest-600 px-5 h-12 text-cream",
                    "placeholder:text-onforest-soft outline-none",
                    "border border-transparent",
                    "focus:border-cream/20 transition-colors duration-200"
                  )}
                />
                <Button
                  variant="lime"
                  size="md"
                  className="ml-2 shrink-0"
                >
                  {footer.newsletter.cta}
                </Button>
              </div>

              {/* Disclaimer */}
              <p className="mt-4 text-[11px] text-onforest-soft/70 max-w-md leading-relaxed">
                {footer.newsletter.disclaimer}
              </p>
            </div>
          </div>

          {/* ── RIGHT — Navigation columns ───────────────────────────── */}
          <nav aria-label="Footer navigation">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
              {footer.columns.map((col) => (
                <div key={col.title}>
                  <p className="font-mono uppercase tracking-[0.14em] text-[12px] text-onforest-soft mb-4">
                    {col.title}
                  </p>
                  <ul className="space-y-2.5">
                    {col.links.map((link) => (
                      <li key={link}>
                        <a
                          href="#"
                          className="block text-sm text-cream/85 hover:text-lime transition-colors duration-150"
                        >
                          {link}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </nav>
        </div>

        {/* ── LEGAL ROW ────────────────────────────────────────────── */}
        <div
          className={cn(
            "mt-16 pt-6 border-t border-cream/10",
            "flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between"
          )}
        >
          {/* Left: copyright */}
          <span className="text-onforest-soft text-xs">{copyright}</span>

          {/* Right: legal links */}
          <div className="flex gap-5">
            {legalLinks.map((item) => (
              <a
                key={item}
                href="#"
                className="text-xs text-onforest-soft hover:text-cream/70 transition-colors duration-150"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* ── GIANT WORDMARK — full-bleed, outside container ───────── */}
      <div
        className="mt-12 text-center leading-[0.8] select-none pointer-events-none"
        aria-hidden="true"
      >
        <span className="display font-light text-[20vw] text-cream/95 whitespace-nowrap">
          {footer.wordmark}
        </span>
      </div>
    </footer>
  );
}
