"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { Chip, Eyebrow, Reveal } from "@/components/ui";
import { tech } from "@/content/site";

/* ---------- Count-up hook ---------- */
function useCountUp(target: number, duration = 1200) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const rafRef = useRef<number | null>(null);

  const start = () => {
    if (started) return;
    setStarted(true);

    const startTime = performance.now();
    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        setCount(target);
      }
    };
    rafRef.current = requestAnimationFrame(tick);
  };

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return { count, start };
}

/* ---------- Component ---------- */
export default function PurityTech() {
  const statTarget = parseInt(tech.stat.value, 10) || 0;
  const { count, start } = useCountUp(statTarget, 1200);

  const triggerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = triggerRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          start();
          obs.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [start]);

  return (
    <section className="py-12 bg-cream">
      <div className="container-x">
        {/* Big dark card */}
        <div className="relative overflow-hidden rounded-[32px] bg-forest text-cream px-7 py-14 md:px-14">

          {/* Decorative glow blobs */}
          <div
            aria-hidden
            className="pointer-events-none absolute -right-32 -top-32 h-[480px] w-[480px] rounded-full bg-emerald opacity-40 blur-3xl"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute right-1/4 bottom-0 h-[300px] w-[300px] rounded-full bg-emerald opacity-20 blur-3xl"
          />

          {/* Grid */}
          <div className="grid md:grid-cols-2 gap-10 items-center relative z-10">

            {/* ── LEFT ── */}
            <Reveal>
              <Eyebrow
                dot
                className="text-lime font-mono text-[11px] uppercase tracking-[0.12em]"
              >
                {tech.eyebrow}
              </Eyebrow>

              <h2 className="display font-light text-cream text-3xl md:text-5xl mt-5 max-w-xl">
                {tech.heading.map((line, i) => (
                  <span key={i} className="block">
                    {line}
                  </span>
                ))}
              </h2>

              <p className="mt-5 text-onforest-soft max-w-md text-[15px] leading-relaxed">
                {tech.body}
              </p>

              {/* Stat block */}
              <div
                ref={triggerRef}
                className="mt-8 flex flex-wrap items-center gap-5"
              >
                {/* Number + label */}
                <div className="flex items-end gap-3">
                  <span
                    className={cn(
                      "display font-light text-lime leading-none",
                      "text-6xl md:text-7xl"
                    )}
                    aria-live="polite"
                  >
                    {count}
                    {tech.stat.suffix}
                  </span>
                  <span className="text-onforest-soft text-sm max-w-[120px] leading-snug mb-1">
                    {tech.stat.label}
                  </span>
                </div>

                {/* Pill chip */}
                <Chip tone="lime">{tech.pill}</Chip>
              </div>
            </Reveal>

            {/* ── RIGHT ── */}
            <Reveal delay={120}>
              <div className="relative h-[320px] md:h-[420px]">
                {/* Glowing radial behind image */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-x-1/4 inset-y-1/4 rounded-full bg-lime opacity-20 blur-2xl"
                />
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-x-1/3 inset-y-1/3 rounded-full bg-emerald opacity-30 blur-3xl"
                />

                {/* Floating image */}
                <motion.div
                  className="relative h-full w-full"
                  animate={{ y: [0, -12, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                >
                  <Image
                    src={tech.image}
                    alt={tech.imageAlt}
                    fill
                    className="object-contain drop-shadow-[0_0_60px_rgba(166,212,0,0.25)]"
                    sizes="(max-width: 768px) 90vw, 45vw"
                    priority={false}
                  />
                </motion.div>
              </div>
            </Reveal>

          </div>

          {/* ── Three product pillars ── */}
          <div className="relative z-10 mt-12 grid gap-6 border-t border-cream/10 pt-10 sm:grid-cols-3">
            {tech.pillars.map((pillar, i) => (
              <Reveal key={pillar.title} delay={i * 80}>
                <h3 className="text-lg font-light text-cream">{pillar.title}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-onforest-soft">
                  {pillar.desc}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
