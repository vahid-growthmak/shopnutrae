"use client";

import { cn } from "@/lib/utils";
import { useEffect, useRef, useState, type ReactNode } from "react";

/* ---------- Button / Pill ---------- */
type ButtonProps = {
  children: ReactNode;
  href?: string;
  variant?: "primary" | "outline" | "light" | "lime" | "ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
  icon?: ReactNode;
};

export function Button({
  children,
  href = "#",
  variant = "primary",
  size = "md",
  className,
  icon,
}: ButtonProps) {
  const sizes = {
    sm: "text-[13px] px-4 h-9",
    md: "text-[14px] px-5 h-11",
    lg: "text-[15px] px-7 h-[52px]",
  };
  const variants = {
    primary: "bg-emerald text-cream hover:bg-forest",
    outline:
      "bg-transparent text-current border border-current/30 hover:border-current/70",
    light: "bg-cream text-ink hover:bg-cream-200",
    lime: "bg-lime text-forest hover:brightness-95",
    ghost: "bg-transparent text-current hover:opacity-70",
  };
  return (
    <a
      href={href}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full font-medium leading-none transition-all duration-200 ease-out whitespace-nowrap",
        sizes[size],
        variants[variant],
        className
      )}
    >
      {children}
      {icon}
    </a>
  );
}

/* ---------- Chip / Badge ---------- */
export function Chip({
  children,
  className,
  tone = "outline",
}: {
  children: ReactNode;
  className?: string;
  tone?: "outline" | "lime" | "amber" | "solid";
}) {
  const tones = {
    outline: "border border-current/25 text-current",
    lime: "bg-lime text-forest",
    amber: "bg-amber text-white",
    solid: "bg-forest-600 text-cream",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em]",
        tones[tone],
        className
      )}
    >
      {children}
    </span>
  );
}

/* ---------- Eyebrow label (mono, with dot) ---------- */
export function Eyebrow({
  children,
  className,
  dot = true,
}: {
  children: ReactNode;
  className?: string;
  dot?: boolean;
}) {
  return (
    <span className={cn("eyebrow inline-flex items-center gap-2", className)}>
      {dot && <span className="inline-block h-1.5 w-1.5 rounded-full bg-current" />}
      {children}
    </span>
  );
}

/* ---------- Scroll Reveal ---------- */
export function Reveal({
  children,
  className,
  delay = 0,
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "section" | "li" | "span";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const Comp = Tag as "div";
  return (
    <Comp
      ref={ref}
      className={cn("reveal", inView && "in-view", className)}
      style={{ animationDelay: `${delay}ms` }}
    >
      {children}
    </Comp>
  );
}
