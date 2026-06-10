# Behaviors implemented (seed.com → Nutrae)

- **Lenis smooth scroll** mounted at root (`SmoothScroll.tsx`), respects `prefers-reduced-motion`.
- **Header** (`SiteHeader.tsx`): transparent + cream text over the dark hero at top; after `scrollY > 80` it condenses into a centered floating pill (`bg-cream/85 backdrop-blur`, shadow), text → ink, CTA flips lime→emerald. Mobile hamburger with animated dropdown.
- **Announcement bar**: lime strip, scrolls away.
- **Hero**: scroll-reveal entrance; product bottle gentle infinite float; emerald/lime radial glows.
- **Product cards**: hover lift (`whileHover y:-6`) + image scale; staggered reveal.
- **PurityTech stat**: count-up 0→26 via IntersectionObserver + rAF, fires once.
- **Section reveals**: `Reveal` wrapper (IntersectionObserver, fade + 18px rise) across all sections.
- **Review carousel**: native snap scroll + prev/next buttons (`scrollBy ±580`).
- **Bookend / UGC / gallery**: hover image zoom.
- **Footer**: giant `Age Boldly` wordmark, newsletter pill input.

## Brand mapping
seed dark-green system → Nutrae emerald: `forest #0a3320` (dark bg), `emerald #006341` (brand/buttons), `lime #cdf57f` (accent), `cream #fbfbf4` (light), `ink #12331e` (text), `amber #ff8f00` (secondary). Fonts: Hanken Grotesk (Seed Sans substitute, light weights) + Space Mono (labels). Assets: real Geroprotect logo, bottle renders, science/hallmark icons from gero.ae.
