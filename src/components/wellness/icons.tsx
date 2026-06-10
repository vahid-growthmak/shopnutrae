import type { SVGProps } from "react";

/* Leaf sprout mark — recreated to echo the Nutrae wellness logo */
export function NutraeLeaf({ className, ...p }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 48 56" fill="none" className={className} {...p}>
      {/* stem */}
      <path d="M24 54V26" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
      {/* center leaf */}
      <path
        d="M24 30C24 18 24 8 24 4c-5 6-5 16 0 22 5-6 5-16 0-22"
        fill="currentColor"
      />
      {/* left leaf */}
      <path
        d="M23 32C16 30 8 28 5 26c2 7 9 11 16 9 1-1 1-2 2-3"
        fill="currentColor"
      />
      {/* right leaf */}
      <path
        d="M25 32c7-2 15-4 18-6-2 7-9 11-16 9-1-1-1-2-2-3"
        fill="currentColor"
      />
    </svg>
  );
}

/* Full lockup: leaf + NUTRAE + subtitle */
export function NutraeWellnessLogo({
  className,
  subtitle = true,
}: {
  className?: string;
  subtitle?: boolean;
}) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className ?? ""}`}>
      <NutraeLeaf className="h-7 w-6 shrink-0 text-[var(--color-sage)]" />
      <span className="flex flex-col leading-none">
        <span
          className="text-[19px] font-semibold tracking-[0.16em]"
          style={{ fontFamily: "var(--font-lora)" }}
        >
          NUTRAE
        </span>
        {subtitle && (
          <span className="mt-1 text-[8px] uppercase tracking-[0.18em] opacity-70">
            Wellness Products &amp; Global Sourcing
          </span>
        )}
      </span>
    </span>
  );
}

export function StarIcon(p: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...p}>
      <path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.5 1.3 6.6L12 18.9 6.1 21l1.3-6.6-4.9-4.5 6.6-.8z" />
    </svg>
  );
}

export function CartIcon(p: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} {...p}>
      <path d="M6 8h12l-1 12H7L6 8z" strokeLinejoin="round" />
      <path d="M9 8a3 3 0 1 1 6 0" strokeLinecap="round" />
    </svg>
  );
}

export function PlusIcon(p: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} {...p}>
      <path d="M12 5v14M5 12h14" strokeLinecap="round" />
    </svg>
  );
}

export function MinusIcon(p: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} {...p}>
      <path d="M5 12h14" strokeLinecap="round" />
    </svg>
  );
}

export function CloseIcon(p: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} {...p}>
      <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
    </svg>
  );
}

export function ChevronIcon(p: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} {...p}>
      <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ArrowIcon(p: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} {...p}>
      <path d="M4 12h15M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* benefit glyphs */
export function CalmIcon(p: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth={1.4} {...p}>
      <path d="M6 20c4-2 6-2 10 0s6 2 10 0M6 14c4-2 6-2 10 0s6 2 10 0" strokeLinecap="round" />
    </svg>
  );
}
export function SleepIcon(p: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth={1.4} {...p}>
      <path d="M24 19A9 9 0 1 1 13 8a7 7 0 0 0 11 11z" strokeLinejoin="round" />
    </svg>
  );
}
export function FocusIcon(p: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth={1.4} {...p}>
      <circle cx="16" cy="16" r="9" />
      <circle cx="16" cy="16" r="3" fill="currentColor" stroke="none" />
    </svg>
  );
}
