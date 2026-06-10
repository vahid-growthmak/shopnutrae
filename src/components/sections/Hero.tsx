"use client";

import { useEffect, useState } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { Button, Reveal } from "@/components/ui";
import { ArrowRightIcon, StarIcon } from "@/components/icons";
import { hero } from "@/content/site";

/* Rotating accent word in the headline */
function RotatingWord({ words }: { words: string[] }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((v) => (v + 1) % words.length), 2200);
    return () => clearInterval(id);
  }, [words.length]);

  return (
    <span className="block relative h-[1.05em] overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.span
          key={i}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "-110%", opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="block text-lime"
        >
          {words[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export default function Hero() {
  // Pointer-driven parallax tilt for the product image.
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [10, -10]), {
    stiffness: 120,
    damping: 16,
  });
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [-10, 10]), {
    stiffness: 120,
    damping: 16,
  });
  const tx = useSpring(useTransform(mx, [-0.5, 0.5], [-16, 16]), {
    stiffness: 120,
    damping: 18,
  });

  const handlePointer = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const resetPointer = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <section
      id="top"
      onPointerMove={handlePointer}
      onPointerLeave={resetPointer}
      className={cn(
        "relative overflow-hidden bg-forest text-cream",
        "min-h-[88vh] flex items-center",
        "pt-32 md:pt-36 pb-20 md:pb-24"
      )}
      aria-labelledby="hero-heading"
    >
      {/* Ambient background glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-32 top-1/2 -translate-y-1/2 h-[640px] w-[640px] rounded-full bg-emerald opacity-20 blur-[120px]"
      />

      <div className="container-x relative z-10 w-full">
        <div className="grid md:grid-cols-2 gap-12 items-center">

          {/* ── LEFT — Copy ─────────────────────────────────────────── */}
          <Reveal className="flex flex-col">
            <h1
              id="hero-heading"
              className="display font-light text-cream text-[40px] leading-[1.05] sm:text-6xl md:text-[68px]"
              style={{ fontWeight: 350 }}
            >
              <span className="block">{hero.headline[0]}</span>
              <RotatingWord words={hero.rotating} />
              <span className="block">{hero.headline[2]}</span>
            </h1>

            <p className="mt-6 max-w-md text-[16px] leading-relaxed text-onforest-soft">
              {hero.sub}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              {hero.ctas.map((c) => (
                <Button
                  key={c.label}
                  href={c.href}
                  variant={c.variant}
                  size="lg"
                  icon={<ArrowRightIcon className="h-4 w-4" />}
                >
                  {c.label}
                </Button>
              ))}
            </div>

            <div className="mt-8 flex items-center gap-2 text-[13px] text-onforest-soft">
              <span className="flex items-center gap-0.5" aria-label="5 stars">
                {Array.from({ length: 5 }).map((_, i) => (
                  <StarIcon key={i} className="h-3.5 w-3.5 text-lime" />
                ))}
              </span>
              <span>{hero.trust}</span>
            </div>
          </Reveal>

          {/* ── RIGHT — Product image (parallax tilt + float) ────────── */}
          <div
            className="relative flex items-center justify-center"
            style={{ perspective: 900 }}
          >
            <div
              aria-hidden
              className="pointer-events-none absolute inset-[15%] rounded-full bg-emerald opacity-40 blur-3xl"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute bottom-[10%] left-1/2 -translate-x-1/2 h-40 w-40 rounded-full bg-lime opacity-15 blur-3xl"
            />

            <motion.div
              className="relative w-full h-[420px] md:h-[520px]"
              style={{ rotateX, rotateY, x: tx, transformStyle: "preserve-3d" }}
            >
              <motion.div
                className="relative h-full w-full"
                animate={{ y: [0, -14, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              >
                <Image
                  src={hero.image}
                  alt={hero.imageAlt}
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-contain drop-shadow-2xl"
                />
              </motion.div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
