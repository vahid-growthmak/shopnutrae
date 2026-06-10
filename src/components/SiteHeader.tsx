"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui";
import { NutraeWordmark } from "@/components/icons";
import { nav } from "@/content/site";

export default function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on scroll
  useEffect(() => {
    if (scrolled && mobileOpen) setMobileOpen(false);
  }, [scrolled, mobileOpen]);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 w-full pointer-events-none">
      <div
        className={cn(
          "pointer-events-auto transition-all duration-300 ease-out",
          scrolled
            ? "mx-auto mt-2 max-w-[1080px] px-3 rounded-full bg-cream/85 backdrop-blur-md shadow-[0_6px_30px_rgba(0,0,0,0.12)]"
            : "mx-0 mt-11 px-0 rounded-none bg-transparent"
        )}
      >
        <div
          className={cn(
            "flex items-center justify-between h-16 transition-all duration-300",
            scrolled ? "px-5" : "container-x"
          )}
        >
          {/* LEFT — Wordmark */}
          <a
            href="/"
            className={cn(
              "text-[22px] font-semibold tracking-tight transition-colors duration-300 shrink-0",
              scrolled ? "text-ink" : "text-cream"
            )}
            aria-label="Nutrae home"
          >
            <NutraeWordmark />
          </a>

          {/* CENTER — Nav links (desktop) */}
          <nav
            className="hidden md:flex items-center gap-8"
            aria-label="Main navigation"
          >
            {nav.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={cn(
                  "text-[15px] font-light transition-opacity duration-200 hover:opacity-60",
                  scrolled ? "text-ink" : "text-cream"
                )}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* RIGHT — Actions (desktop) */}
          <div className="hidden sm:flex items-center gap-3 shrink-0">
            <a
              href={nav.signIn.href}
              className={cn(
                "text-[14px] font-medium transition-opacity duration-200 hover:opacity-60",
                scrolled ? "text-ink" : "text-cream"
              )}
            >
              {nav.signIn.label}
            </a>
            <Button
              href={nav.cta.href}
              variant={scrolled ? "primary" : "lime"}
              size="sm"
            >
              {nav.cta.label}
            </Button>
          </div>

          {/* MOBILE — Hamburger */}
          <button
            className={cn(
              "sm:hidden flex flex-col items-center justify-center gap-[5px] w-10 h-10 rounded-full transition-colors duration-200",
              scrolled
                ? "text-ink hover:bg-ink/5"
                : "text-cream hover:bg-cream/10"
            )}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
          >
            <span
              className={cn(
                "block w-5 h-px bg-current rounded-full transition-all duration-200",
                mobileOpen && "translate-y-[6px] rotate-45"
              )}
            />
            <span
              className={cn(
                "block w-5 h-px bg-current rounded-full transition-all duration-200",
                mobileOpen && "opacity-0"
              )}
            />
            <span
              className={cn(
                "block w-5 h-px bg-current rounded-full transition-all duration-200",
                mobileOpen && "-translate-y-[6px] -rotate-45"
              )}
            />
          </button>
        </div>

        {/* MOBILE — Dropdown panel */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              key="mobile-menu"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
              className={cn(
                "sm:hidden absolute left-3 right-3 top-[calc(100%+6px)] rounded-2xl bg-cream text-ink shadow-[0_8px_32px_rgba(0,0,0,0.14)] p-4 overflow-hidden",
                scrolled ? "" : "left-3 right-3"
              )}
            >
              <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
                {nav.links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="text-[15px] font-light text-ink px-3 py-2.5 rounded-xl hover:bg-ink/5 transition-colors duration-150"
                    onClick={() => setMobileOpen(false)}
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
              <div className="mt-3 pt-3 border-t border-ink/10 flex flex-col gap-2">
                <a
                  href={nav.signIn.href}
                  className="text-[14px] font-medium text-ink/70 px-3 py-2 rounded-xl hover:bg-ink/5 transition-colors duration-150"
                  onClick={() => setMobileOpen(false)}
                >
                  {nav.signIn.label}
                </a>
                <Button
                  href={nav.cta.href}
                  variant="primary"
                  size="sm"
                  className="w-full"
                >
                  {nav.cta.label}
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
