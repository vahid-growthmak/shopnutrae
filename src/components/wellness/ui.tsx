"use client";

import { cn } from "@/lib/utils";
import { useEffect, useRef, useState, type ReactNode } from "react";

/* Scroll reveal with Framer-style variants */
export function WReveal({
  children,
  className,
  variant = "blur",
  delay = 0,
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  variant?: "blur" | "scale" | "fade";
  delay?: number;
  as?: "div" | "section" | "li" | "span" | "h2" | "h3";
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
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const base =
    variant === "blur" ? "reveal-blur" : variant === "scale" ? "reveal-scale" : "reveal";
  const Comp = Tag as "div";
  return (
    <Comp
      ref={ref}
      className={cn(base, inView && "in-view", className)}
      style={{ animationDelay: `${delay}ms` }}
    >
      {children}
    </Comp>
  );
}

/* Wellness pill button */
export function WButton({
  children,
  href = "#",
  variant = "forest",
  size = "md",
  className,
  onClick,
  type,
}: {
  children: ReactNode;
  href?: string;
  variant?: "forest" | "outline" | "cream" | "sage";
  size?: "sm" | "md" | "lg";
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit";
}) {
  const sizes = {
    sm: "h-9 px-4 text-[13px]",
    md: "h-11 px-6 text-[14px]",
    lg: "h-[54px] px-8 text-[15px]",
  };
  const variants = {
    forest: "bg-forest-deep text-oat hover:bg-taupe",
    outline: "bg-transparent border border-taupe/30 text-taupe hover:border-taupe/70",
    cream: "bg-oat text-forest-deep hover:bg-oat-200",
    sage: "bg-sage text-forest-deep hover:brightness-95",
  };
  const cls = cn(
    "inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-200 ease-out whitespace-nowrap",
    sizes[size],
    variants[variant],
    className
  );

  if (onClick || type) {
    return (
      <button type={type ?? "button"} onClick={onClick} className={cls}>
        {children}
      </button>
    );
  }
  return (
    <a href={href} className={cls}>
      {children}
    </a>
  );
}

/* Star rating row */
export function Stars({ rating = 5, className }: { rating?: number; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-0.5", className)} aria-label={`${rating} stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} viewBox="0 0 24 24" className="h-3.5 w-3.5" fill={i < Math.round(rating) ? "currentColor" : "none"} stroke="currentColor" strokeWidth={1.2}>
          <path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.5 1.3 6.6L12 18.9 6.1 21l1.3-6.6-4.9-4.5 6.6-.8z" />
        </svg>
      ))}
    </span>
  );
}
