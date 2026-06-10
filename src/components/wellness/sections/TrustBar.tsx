"use client";

import { ChevronIcon } from "@/components/wellness/icons";

const ITEMS = [
  { label: "Free UAE delivery over AED 250" },
  { label: "Third-party tested · COA per batch" },
  { label: "60-day money-back guarantee" },
  { label: "Trusted in 59+ countries" },
];

export function TrustBar() {
  return (
    <section className="bg-forest-deep text-oat">
      <div className="container-x">
        <ul className="grid grid-cols-2 gap-y-3 py-4 md:flex md:items-center md:justify-between">
          {ITEMS.map((it) => (
            <li
              key={it.label}
              className="flex items-center gap-2 text-[12px] md:text-[13px] text-onforest-warm"
            >
              <ChevronIcon
                className="h-3.5 w-3.5 -rotate-90 text-sage shrink-0"
                aria-hidden
              />
              {it.label}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
