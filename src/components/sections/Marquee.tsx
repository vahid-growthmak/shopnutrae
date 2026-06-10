"use client";

import { marquee } from "@/content/site";

export default function Marquee() {
  // Duplicate the list so the -50% translate loops seamlessly.
  const items = [...marquee, ...marquee];

  return (
    <section className="bg-forest text-cream border-y border-cream/10 py-6 overflow-hidden">
      <div className="group relative flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <div className="flex shrink-0 items-center gap-10 pr-10 animate-[marquee_38s_linear_infinite] group-hover:[animation-play-state:paused]">
          {items.map((label, i) => (
            <div key={i} className="flex shrink-0 items-center gap-10">
              <span className="text-[15px] font-light tracking-wide text-onforest-soft whitespace-nowrap">
                {label}
              </span>
              <span aria-hidden className="h-1.5 w-1.5 shrink-0 rounded-full bg-lime/70" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
