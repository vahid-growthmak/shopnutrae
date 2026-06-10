"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { cn } from "@/lib/utils";
import { useCart } from "./CartProvider";
import { NutraeWellnessLogo, CartIcon } from "./icons";
import { wellnessNav, wellnessAnnounce } from "@/content/wellness";

export function WellnessHeader() {
  const { count, openCart } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Announcement */}
      <div className="bg-forest-deep text-oat text-center text-[11px] sm:text-[12px] tracking-wide py-2 px-4">
        {wellnessAnnounce}
      </div>

      {/* Nav */}
      <header
        className={cn(
          "sticky top-0 z-50 transition-all duration-300",
          scrolled || menuOpen
            ? "bg-oat/90 backdrop-blur-md border-b border-taupe/10"
            : "bg-transparent"
        )}
      >
        <div className="container-x flex h-16 items-center justify-between text-taupe">
          <a href="/" aria-label="Nutrae Wellness home" className="shrink-0">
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

          <div className="flex items-center gap-2">
            <button
              onClick={openCart}
              className="relative flex items-center gap-2 rounded-full border border-taupe/25 px-3.5 sm:px-4 h-10 hover:border-taupe/60 transition-colors"
              aria-label={`Cart, ${count} items`}
            >
              <CartIcon className="h-4 w-4" />
              <span className="hidden sm:inline text-[13px] font-medium">Cart</span>
              {count > 0 && (
                <span className="absolute -right-1.5 -top-1.5 grid h-5 min-w-[20px] place-items-center rounded-full bg-forest-deep px-1 text-[11px] font-medium text-oat">
                  {count}
                </span>
              )}
            </button>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMenuOpen((v) => !v)}
              className="md:hidden grid h-10 w-10 place-items-center rounded-full border border-taupe/25"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
            >
              <span className="relative block h-4 w-5">
                <span
                  className={cn(
                    "absolute left-0 top-1 block h-[1.5px] w-5 bg-taupe transition-all duration-300",
                    menuOpen && "top-1/2 -translate-y-1/2 rotate-45"
                  )}
                />
                <span
                  className={cn(
                    "absolute left-0 top-1/2 block h-[1.5px] w-5 -translate-y-1/2 bg-taupe transition-all duration-200",
                    menuOpen && "opacity-0"
                  )}
                />
                <span
                  className={cn(
                    "absolute bottom-1 left-0 block h-[1.5px] w-5 bg-taupe transition-all duration-300",
                    menuOpen && "bottom-auto top-1/2 -translate-y-1/2 -rotate-45"
                  )}
                />
              </span>
            </button>
          </div>
        </div>

        {/* Mobile menu panel */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              key="mobile-menu"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="md:hidden overflow-hidden border-t border-taupe/10 bg-oat/95 backdrop-blur-md"
            >
              <nav className="container-x flex flex-col py-3" aria-label="Mobile">
                {wellnessNav.links.map((l) => (
                  <a
                    key={l.label}
                    href={l.href}
                    onClick={() => setMenuOpen(false)}
                    className="serif-display text-2xl text-forest-deep py-3 border-b border-taupe/10"
                  >
                    {l.label}
                  </a>
                ))}
                <a
                  href="/partners"
                  onClick={() => setMenuOpen(false)}
                  className="text-[13px] text-taupe-soft py-4"
                >
                  For brands →
                </a>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
