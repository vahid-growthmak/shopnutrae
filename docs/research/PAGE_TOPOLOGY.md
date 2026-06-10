# Page Topology — Nutrae homepage (seed.com structural template, Nutrae content)

Page height ~7200px desktop. Single scroll container, Lenis smooth scroll. Alternating dark-emerald / cream sections.

| # | Section | Component | BG | Interaction |
|---|---------|-----------|----|-------------|
| 0 | Announcement bar | `AnnouncementBar` | lime/light | static, scrolls away |
| 1 | Top nav | `SiteHeader` | transparent → floating pill | scroll-driven transform at ~80px |
| 2 | Hero | `Hero` | dark emerald | fade-up entrance, product image right |
| 3 | Product carousel | `ProductCarousel` | dark emerald | 4 cards, hover lift |
| 4 | Highlight / Bundle | `HighlightBundle` | cream | image grid right, scroll reveal |
| 5 | Technology (ViaCap→Purity) | `PurityTech` | dark emerald photo | stat counter, capsule render |
| 6 | Microbiome / Hallmarks | `ScienceSplit` | cream | anatomical/DNA image card |
| 7 | Reviews | `ReviewCarousel` | cream | horizontal media carousel |
| 8 | Headline + UGC grid | `UgcGrid` | cream | masonry photo grid |
| 9 | Bookend (Labs + Shop) | `Bookend` | cream → 2 photo cards | hover zoom |
| 10 | Footer | `SiteFooter` | dark emerald | newsletter, giant wordmark |

## Page-level behaviors
- **Lenis** smooth scroll mounted at root.
- Scroll-reveal (fade + translateY 16px) on section entrances via IntersectionObserver / motion `whileInView`.
- Header transparent over hero, condenses into a centered floating rounded pill (translucent cream, blur) after ~80px scroll.
- Rounded 24px cards for all imagery.
