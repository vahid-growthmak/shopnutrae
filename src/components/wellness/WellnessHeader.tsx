"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { useCart } from "./CartProvider";
import { NutraeWellnessLogo, CartIcon } from "./icons";
import { wellnessNav, wellnessAnnounce } from "@/content/wellness";

export function WellnessHeader() {
  const { count, openCart } = useCart();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Announcement */}
      <div className="bg-forest-deep text-oat text-center text-[12px] tracking-wide py-2 px-4">
        {wellnessAnnounce}
      </div>

      {/* Nav */}
      <header
        className={cn(
          "sticky top-0 z-50 transition-all duration-300",
          scrolled
            ? "bg-oat/85 backdrop-blur-md border-b border-taupe/10"
            : "bg-transparent"
        )}
      >
        <div className="container-x flex h-16 items-center justify-between text-taupe">
          <a href="/" aria-label="Nutrae Wellness home">
            <NutraeWellnessLogo />
          </a>

          <nav className="hidden md:flex items-center gap-9" aria-label="Main">
            {wellnessNav.links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                className="text-[14px] hover:opacity-60 transition-opacity"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <button
            onClick={openCart}
            className="relative flex items-center gap-2 rounded-full border border-taupe/25 px-4 h-10 hover:border-taupe/60 transition-colors"
            aria-label={`Cart, ${count} items`}
          >
            <CartIcon className="h-4 w-4" />
            <span className="text-[13px] font-medium">Cart</span>
            {count > 0 && (
              <span className="absolute -right-1.5 -top-1.5 grid h-5 min-w-[20px] place-items-center rounded-full bg-forest-deep px-1 text-[11px] font-medium text-oat">
                {count}
              </span>
            )}
          </button>
        </div>
      </header>
    </>
  );
}
