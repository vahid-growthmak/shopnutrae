/* ============================================================
   Nutrae — Wellness Products & Global Sourcing (D2C store)
   Original Nutrae content. Theme inspired by ashwagandhi.
   ============================================================ */

export const wellnessBrand = {
  name: "NUTRAE",
  subtitle: "Wellness Products & Global Sourcing",
};

export const wellnessNav = {
  links: [
    { label: "Home", href: "/" },
    { label: "Shop", href: "/#collections" },
    { label: "Science", href: "/#science" },
    { label: "Journal", href: "/#journal" },
  ],
  product: { label: "Shop", href: "/products/essentials-one" },
};

export const wellnessAnnounce = "Free UAE delivery over AED 250 · Third-party tested · Ships today";

export const wellnessHero = {
  badge: "Cellular nutrition, made clean",
  headlinePre: "Say hello to",
  headlineItalic: "longevity",
  headlinePost: "you can feel.",
  sub: "Geroprotect pairs 26 high-purity geroprotectors — dosed to the max advisable level. No blends. No fillers. Just clean, clinically-guided nutrition for energy, focus and healthy aging.",
  ctaPrimary: { label: "Shop Essentials", href: "/products/essentials-one" },
  ctaSecondary: { label: "Explore the science", href: "/#science" },
  rating: "4.8",
  ratingLabel: "1,200+ five-star reviews",
  image: "/products/essentials-one.webp",
  imageAlt: "Geroprotect Essentials One longevity supplement",
};

export const wellnessBenefits = {
  heading: ["Balance within,", "vitality without"],
  sub: "A daily ritual that supports energy, clarity and healthy aging — rooted in science, refined for life.",
  items: [
    {
      icon: "calm",
      title: "Sustained energy",
      body: "NAD+ pathway support (NMN, Ca-AKG) for steady, all-day cellular energy — not a crash.",
    },
    {
      icon: "sleep",
      title: "Deeper recovery",
      body: "Crafted to support repair and resilience, so each day starts sharper than the last.",
    },
    {
      icon: "focus",
      title: "Clearer focus",
      body: "Pathway-targeted actives for cognitive clarity and calm, with every clean-dosed capsule.",
    },
  ],
};

/* The pinned/sticky-scroll credibility section */
export const wellnessCredibility = {
  eyebrow: "Clinically guided formula",
  heading: ["See the difference", "purity makes."],
  image: "/science/dna-large.png",
  points: [
    {
      tag: "Maximum dosing",
      title: "Dosed to work, not to fill.",
      body: "Every active is dosed to its maximum advisable level — 450 mg of NMN daily — never hidden behind a proprietary blend.",
      image: "/science/dna-large.png",
    },
    {
      tag: "100% actives",
      title: "No blends. No extracts. No fillers.",
      body: "Each tablet is pure active ingredient — slow-release, smooth-coated, with no artificial colors or preservatives.",
      image: "/products/pills.png",
    },
    {
      tag: "Third-party tested",
      title: "Verified, batch by batch.",
      body: "GMP-made and independently tested, with a certificate of analysis available for every batch we ship.",
      image: "/products/essentials-one.webp",
    },
    {
      tag: "Pathway-targeted",
      title: "Built on the science of aging.",
      body: "Formulated around the hallmarks of aging to support SIRT, AMPK, mTOR, NRF2 and NF-κB pathways.",
      image: "/science/metabolism.png",
    },
  ],
};

export const wellnessLaunch = {
  badge: "New drop",
  heading: ["Meet", "Essentials Two"],
  sub: "Our second 13-in-1 system — C15, L-Ergothioneine, Nattokinase and more — built to work alongside Essentials One across every hallmark of aging.",
  cta: { label: "Shop Essentials Two", href: "/products/essentials-two" },
  image: "/products/essentials-two.webp",
};

export const wellnessCollections = {
  heading: ["Find your", "ritual."],
  sub: "Clean, clinically-guided formulas for every part of your day.",
  items: [
    { name: "Daily Longevity", count: "2 products", image: "/products/essentials-one.webp", href: "/products/essentials-one" },
    { name: "Energy & Focus", count: "3 products", image: "/science/metabolism.png", href: "/products/essentials-one" },
    { name: "Recovery & Sleep", count: "2 products", image: "/science/cellular.png", href: "/products/essentials-two" },
    { name: "The Complete System", count: "Bundle", image: "/products/pills.png", href: "/products/complete-system" },
  ],
};

export const wellnessIngredients = {
  eyebrow: "Globally sourced, UAE standards",
  heading: ["From the best", "sources on earth."],
  body: "We source each compound individually from vetted European and Shanghai suppliers, then formulate to UAE quality standards. Traceable, transparent, and tested — from raw material to finished tablet.",
  cta: { label: "Our sourcing story", href: "/#science" },
  image: "/science/dna.png",
  stats: [
    { value: "26", label: "geroprotectors" },
    { value: "59+", label: "countries served" },
    { value: "100%", label: "active ingredients" },
  ],
};

export const wellnessBundle = {
  badge: "Save 20%",
  heading: ["The Complete", "System."],
  body: "Essentials One + Essentials Two — 26 actives working across every hallmark of aging. One subscription, the whole longevity routine.",
  price: "AED 1,190",
  compareAt: "AED 1,480",
  cta: { label: "Add the bundle", href: "/products/complete-system" },
  image: "/products/pills.png",
};

export const wellnessReviews = {
  heading: ["Loved by health", "optimizers."],
  sub: "Real routines, real results — across 59+ countries.",
  items: [
    { quote: "Six weeks in and my morning energy is the steadiest it's been in years.", name: "Dr. Amira K.", role: "Dubai", rating: 5 },
    { quote: "Finally a formula that lists every active and its exact dose. No blends to hide behind.", name: "Marcus L.", role: "London", rating: 5 },
    { quote: "I replaced eight bottles with two. Recovery after training is the biggest change.", name: "Sana R.", role: "Abu Dhabi", rating: 5 },
    { quote: "Clean, transparent, and it actually feels like it's working. The COA sealed it for me.", name: "Yusuf A.", role: "Riyadh", rating: 5 },
  ],
};

export const wellnessFaq = {
  heading: ["Questions,", "thoughtfully answered."],
  items: [
    { q: "How long until I feel results?", a: "Most members notice steadier energy and focus within 4–6 weeks of daily use, as cellular pathways are supported consistently." },
    { q: "What makes Geroprotect different?", a: "No proprietary blends, no fillers — 100% active ingredients dosed to the maximum advisable level, GMP-made and third-party tested with a COA per batch." },
    { q: "Can I take Essentials One and Two together?", a: "Yes — they're designed as a complementary system covering different hallmarks of aging. The Complete System bundles both." },
    { q: "Where do you ship?", a: "Across the UAE and GCC with free delivery over AED 250, and to 59+ countries worldwide." },
    { q: "Is it third-party tested?", a: "Every batch is independently tested in a GMP-certified facility, and a certificate of analysis is available on request." },
  ],
};

export const wellnessFinalCta = {
  heading: ["It's time to age", "boldly."],
  sub: "Start your cellular nutrition ritual today.",
  cta: { label: "Shop Essentials", href: "/products/essentials-one" },
};

export const wellnessFooter = {
  mission: "Clean, science-led wellness — globally sourced, made to UAE standards.",
  columns: [
    { title: "Shop", links: ["Essentials One", "Essentials Two", "The Complete System", "All products"] },
    { title: "Company", links: ["Our science", "Sourcing", "Quality & testing", "Journal"] },
    { title: "Support", links: ["Shipping", "Returns", "Contact", "FAQ"] },
  ],
  social: ["Instagram", "LinkedIn", "YouTube"],
  legal: "© 2026 Nutrae · Wellness Products & Global Sourcing",
  newsletter: { label: "Join the ritual — 10% off your first order.", placeholder: "Your email", cta: "Subscribe" },
};

/* ---------- Product catalog ---------- */
export type WellnessProduct = {
  slug: string;
  name: string;
  tagline: string;
  collection: string;
  price: number;
  compareAt?: number;
  currency: string;
  rating: number;
  reviewCount: number;
  badges: string[];
  shortDesc: string;
  images: string[];
  benefits: string[];
  ingredients: string;
  howToUse: string;
  sizes: { label: string; sublabel: string }[];
};

export const products: WellnessProduct[] = [
  {
    slug: "essentials-one",
    name: "Essentials One",
    tagline: "13-in-1 daily longevity formula",
    collection: "Daily Longevity",
    price: 690,
    compareAt: 790,
    currency: "AED",
    rating: 4.8,
    reviewCount: 1240,
    badges: ["Bestseller", "Third-party tested"],
    shortDesc:
      "A clinically-guided 13-in-1 system delivering 450 mg NMN daily alongside Ca-AKG, Urolithin A, Spermidine, Resveratrol and more — to support energy, focus and healthy aging.",
    images: ["/products/essentials-one.webp", "/science/dna.png", "/products/pills.png", "/science/metabolism.png"],
    benefits: [
      "450 mg NMN daily for NAD+ support",
      "Sustained cellular energy & focus",
      "100% actives — no blends, no fillers",
      "GMP-made & third-party tested",
    ],
    ingredients:
      "NMN, Calcium Alpha-Ketoglutarate (Ca-AKG), Urolithin A, Spermidine, Resveratrol, Apigenin, Quercetin, Fisetin, Berberine, Curcumin, CoQ10, PQQ, Pterostilbene. 180 tablets · 30-day supply.",
    howToUse: "Take 6 smooth-coated tablets daily with water, ideally in the morning with food.",
    sizes: [
      { label: "One-time", sublabel: "30-day supply" },
      { label: "Subscribe & save 10%", sublabel: "Delivered monthly" },
    ],
  },
  {
    slug: "essentials-two",
    name: "Essentials Two",
    tagline: "13-in-1 complementary system",
    collection: "Daily Longevity",
    price: 690,
    compareAt: 790,
    currency: "AED",
    rating: 4.7,
    reviewCount: 612,
    badges: ["New", "Third-party tested"],
    shortDesc:
      "The second 13-in-1 system — C15, L-Ergothioneine, Nattokinase, Cycloastragenol and more — built to work alongside Essentials One across every hallmark of aging.",
    images: ["/products/essentials-two.webp", "/science/cellular.png", "/products/pills.png"],
    benefits: [
      "Complements Essentials One",
      "Targets additional aging hallmarks",
      "100% actives — clean dosing",
      "GMP-made & third-party tested",
    ],
    ingredients:
      "Pentadecanoic Acid (C15), L-Ergothioneine, Nattokinase, Cycloastragenol, Withaferin and complementary geroprotectors. 180 tablets · 30-day supply.",
    howToUse: "Take 6 tablets daily with water, alongside or apart from Essentials One.",
    sizes: [
      { label: "One-time", sublabel: "30-day supply" },
      { label: "Subscribe & save 10%", sublabel: "Delivered monthly" },
    ],
  },
  {
    slug: "complete-system",
    name: "The Complete System",
    tagline: "Essentials One + Two · 26 actives",
    collection: "The Complete System",
    price: 1190,
    compareAt: 1480,
    currency: "AED",
    rating: 4.9,
    reviewCount: 388,
    badges: ["Save 20%", "Best value"],
    shortDesc:
      "The full longevity routine — both Essentials formulas working across every hallmark of aging, in one subscription.",
    images: ["/products/pills.png", "/products/essentials-one.webp", "/products/essentials-two.webp"],
    benefits: [
      "26 geroprotectors, full coverage",
      "Best value — save 20%",
      "One simple monthly routine",
      "GMP-made & third-party tested",
    ],
    ingredients: "All 26 actives from Essentials One & Two. 360 tablets · 30-day supply.",
    howToUse: "Take 6 tablets of each formula daily with water.",
    sizes: [
      { label: "Subscribe & save 20%", sublabel: "Delivered monthly" },
      { label: "One-time", sublabel: "30-day supply" },
    ],
  },
];

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}
