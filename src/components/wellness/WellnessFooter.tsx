"use client";

import { NutraeWellnessLogo, ArrowIcon } from "./icons";
import { WButton } from "./ui";
import { wellnessFooter } from "@/content/wellness";

export function WellnessFooter() {
  return (
    <footer className="bg-forest-deep text-oat">
      <div className="container-x py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-2">
          {/* Left: brand + newsletter */}
          <div>
            <div className="text-oat">
              <NutraeWellnessLogo />
            </div>
            <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-onforest-warm">
              {wellnessFooter.mission}
            </p>

            <form
              className="mt-8 flex max-w-md gap-2"
              onSubmit={(e) => e.preventDefault()}
            >
              <input
                type="email"
                required
                placeholder={wellnessFooter.newsletter.placeholder}
                className="h-12 flex-1 rounded-full bg-forest-deep-700 px-5 text-[14px] text-oat placeholder:text-onforest-warm/60 outline-none border border-oat/15 focus:border-oat/40"
              />
              <WButton variant="sage" size="md" type="submit">
                {wellnessFooter.newsletter.cta}
                <ArrowIcon className="h-4 w-4" />
              </WButton>
            </form>
            <p className="mt-3 text-[12px] text-onforest-warm/70">
              {wellnessFooter.newsletter.label}
            </p>
          </div>

          {/* Right: link columns */}
          <div className="grid grid-cols-3 gap-8">
            {wellnessFooter.columns.map((col) => (
              <div key={col.title}>
                <h4 className="text-[12px] uppercase tracking-[0.16em] text-onforest-warm mb-4">
                  {col.title}
                </h4>
                <ul className="space-y-2.5">
                  {col.links.map((l) => (
                    <li key={l}>
                      <a href="#" className="text-[14px] text-oat/85 hover:text-sage transition-colors">
                        {l}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-oat/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[12px] text-onforest-warm">{wellnessFooter.legal}</p>
          <div className="flex items-center gap-5 text-[12px] text-onforest-warm">
            <a href="/partners" className="hover:text-sage transition-colors">
              For brands →
            </a>
            {wellnessFooter.social.map((s) => (
              <a key={s} href="#" className="hover:text-sage transition-colors">
                {s}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
