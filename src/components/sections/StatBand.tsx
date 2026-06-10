"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/ui";
import { stats } from "@/content/site";

export default function StatBand() {
  const sectionRef = useRef<HTMLElement>(null);
  const startedRef = useRef(false);
  const rafRef = useRef<number | null>(null);

  // Initialise display values to zero for every stat
  const [counts, setCounts] = useState<number[]>(() => stats.map(() => 0));

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const DURATION = 1400; // ms

    // ease-out cubic: t goes 0→1, output goes 0→1 decelerating
    function easeOut(t: number): number {
      return 1 - Math.pow(1 - t, 3);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || startedRef.current) return;
        startedRef.current = true;
        observer.disconnect();

        const startTime = performance.now();

        function tick(now: number) {
          const elapsed = now - startTime;
          const progress = Math.min(elapsed / DURATION, 1);
          const eased = easeOut(progress);

          setCounts(stats.map((s) => Math.round(s.value * eased)));

          if (progress < 1) {
            rafRef.current = requestAnimationFrame(tick);
          } else {
            // Guarantee exact final values
            setCounts(stats.map((s) => s.value));
          }
        }

        rafRef.current = requestAnimationFrame(tick);
      },
      { threshold: 0.2 }
    );

    observer.observe(section);

    return () => {
      observer.disconnect();
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-forest text-cream pb-20 pt-4 md:pb-24"
      aria-label="Key statistics"
    >
      <div className="container-x">
        <Reveal>
          <dl
            className={cn(
              "grid grid-cols-2 md:grid-cols-4",
              "gap-y-10 gap-x-6",
              "border-t border-cream/10 pt-14"
            )}
          >
            {stats.map((stat, i) => (
              <div
                key={stat.label}
                className="text-center md:text-left"
              >
                <dt className="sr-only">{stat.label}</dt>
                <dd
                  aria-live="polite"
                  aria-atomic="true"
                  className={cn(
                    "display font-light text-lime",
                    "text-5xl md:text-6xl",
                    "font-mono tabular-nums leading-none"
                  )}
                >
                  {counts[i]}
                  {stat.suffix}
                </dd>
                <p className="mt-2 text-sm text-onforest-soft">
                  {stat.label}
                </p>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
