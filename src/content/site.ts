/* ============================================================
   Nutrae — single source of truth for homepage content.
   B2B positioning, matching the live nutrae.ae:
   "The supply chain behind serious health brands."
   ============================================================ */

export const nav = {
  brand: "Nutrae",
  links: [
    { label: "Home", href: "#top" },
    { label: "Company", href: "#company" },
    { label: "Products", href: "#products" },
    { label: "Why Nutrae", href: "#why" },
  ],
  signIn: { label: "WhatsApp", href: "https://wa.me/971545411994" },
  cta: { label: "Partner with us", href: "#partner" },
};

export const announcement = {
  text: "Dubai Mainland & Free Zone · Serving 59+ countries — let's build your UAE launch",
  href: "#partner",
};

export const hero = {
  headline: ["The supply chain behind", "serious health", "brands."],
  rotating: ["serious health", "premium wellness", "ambitious nutrition", "next-gen supplement"],
  sub: "Your UAE partner for premium health products — from factory to market. European and UAE standards, direct factory access in China, fast execution, and global distribution.",
  ctas: [
    { label: "Partner with us", href: "#partner", variant: "lime" as const },
    { label: "What we do", href: "#products", variant: "outline" as const },
  ],
  trust: "European & UAE standards · 15+ years on the ground",
  image: "/products/essentials-one.webp",
  imageAlt: "Premium health product manufactured by Nutrae",
};

/* Stat counters — Products / Trademarks / Employees / Countries.
   NOTE: only "59+ countries" is confirmed; others are placeholders to verify. */
export const stats = [
  { value: 250, suffix: "+", label: "Products developed" },
  { value: 40, suffix: "+", label: "Trademarks managed" },
  { value: 30, suffix: "+", label: "Team members" },
  { value: 59, suffix: "+", label: "Countries served" },
];

/* "From idea to market" — the four service capabilities (replaces product cards). */
export const services = {
  heading: ["From idea to market.", "One accountable partner."],
  intro:
    "We cover the entire chain — sourcing, development, compliance and distribution — so your brand reaches the UAE and the world without the friction of juggling vendors.",
  shopAll: { label: "See our capabilities", href: "#services" },
  items: [
    {
      code: "01",
      title: "Sourcing & Production",
      blurb: "Direct factory access in China, built to European & UAE standards.",
      image: "/icons/icon-01.webp",
      cta: "Learn more",
      href: "#partner",
    },
    {
      code: "02",
      title: "Product Development",
      blurb: "Formulation, engineering and packaging — ready for retail.",
      image: "/icons/icon-02.webp",
      cta: "Learn more",
      href: "#partner",
    },
    {
      code: "03",
      title: "UAE Import & Compliance",
      blurb: "Registration, regulation and customs, handled end to end.",
      image: "/icons/icon-03.webp",
      cta: "Learn more",
      href: "#partner",
    },
    {
      code: "04",
      title: "Marketplace & Distribution",
      blurb: "Amazon, Noon, Desertcart, Shopify & D2C — plus global logistics.",
      image: "/icons/icon-04.webp",
      cta: "Learn more",
      href: "#partner",
    },
  ],
};

export const highlight = {
  badge: "Why brands choose Nutrae",
  heading: ["A premium health partner,", "from factory to market."],
  body: "We develop, source and produce high-quality health products through direct factory access in China — built to European and UAE standards. Rooted in the UAE, reaching the world.",
  cta: { label: "Partner with us", href: "#partner" },
  checklist: [
    "Built to European & UAE market standards",
    "Direct factory access in China",
    "Chinese team for local negotiation & coordination",
    "15+ years of experience on the ground",
    "Dubai Mainland & Free Zone operations",
    "High-end products, fast execution, global scale",
  ],
  mainImage: "/products/essentials-two.webp",
  gallery: [
    { image: "/science/dna.png", alt: "Science-backed development" },
    { image: "/products/pills.png", alt: "Premium formulation" },
    { image: "/science/metabolism.png", alt: "Quality tested" },
  ],
};

/* Quality + the three product pillars. */
export const tech = {
  eyebrow: "Committed to Quality",
  heading: ["Quality-driven.", "Third-party tested. Science-backed."],
  body: "Every product follows strict scientific evaluation and ongoing development standards — and we navigate the regulations so your brand clears the UAE and international markets cleanly.",
  stat: { value: "15", suffix: "+", label: "years on the ground" },
  pill: "GMP · COA · third-party tested",
  image: "/science/dna-large.png",
  imageAlt: "Scientific evaluation and development",
  pillars: [
    {
      title: "Clinical Development",
      desc: "Strict scientific evaluation and ongoing development standards.",
    },
    {
      title: "Regulatory & Access",
      desc: "We navigate regulations and streamline UAE & international access.",
    },
    {
      title: "Biotech",
      desc: "Advancing next-generation nutritional and health products.",
    },
  ],
};

export const science = {
  heading: ["Rooted in the UAE.", "Reaching the world."],
  body: "Nutrae was created from a real health journey — guided by intention, not profit. We bridge global innovation with UAE precision, delivering premium products and seamless market access for partners across 59+ countries.",
  cta: { label: "About the company", href: "#company" },
  label: "COMPANY / Our Story",
  image: "/science/cellular.png",
  imageAlt: "Nutrae — rooted in the UAE, reaching the world",
};

export const reviews = {
  heading: ["Trusted by brands", "in 59+ countries."],
  sub: "What partners say about building their health products with Nutrae.",
  items: [
    {
      quote:
        "They took us from concept to a compliant, Amazon-ready UAE product in months — one team, no vendor juggling.",
      name: "Founder",
      role: "Wellness brand, Europe",
      image: "/science/red-blood-cells.png",
      tag: "Factory to market",
    },
    {
      quote:
        "Direct factory access plus UAE registration done for us. The fast execution is the real differentiator.",
      name: "Operations Lead",
      role: "Supplement brand, UK",
      image: "/science/metabolism.png",
      tag: "Sourcing & Compliance",
    },
    {
      quote:
        "Built to European and UAE standards, and distributed across Noon and Desertcart. A genuine partner.",
      name: "Managing Director",
      role: "Nutrition brand, GCC",
      image: "/science/dna.png",
      tag: "Distribution",
    },
  ],
};

/* Values grid — "Driven by principles, grounded in UAE excellence." */
export const values = {
  heading: ["Driven by principles,", "grounded in UAE excellence."],
  items: [
    {
      no: "01",
      title: "Purpose-Driven",
      body: "Created from a real health journey — our work is guided by intention, not profit.",
    },
    {
      no: "02",
      title: "Community Commitment",
      body: "We support the UAE community that gave us opportunity, safety and a place to thrive.",
    },
    {
      no: "03",
      title: "UAE Excellence",
      body: "Inspired by the nation's vision and ambition, we uphold its quality standards.",
    },
    {
      no: "04",
      title: "Integrity",
      body: "Honesty, transparency and trust — in every shipment and every partnership.",
    },
    {
      no: "05",
      title: "Global Mindset",
      body: "Serving clients across 59+ countries with international expertise.",
    },
    {
      no: "06",
      title: "Global Health Ambition",
      body: "We believe the UAE can lead the future of global health — and we reinvest to get there.",
    },
  ],
};

export const bookend = {
  labs: {
    location: "Dubai · United Arab Emirates",
    title: ["Partner", "With Us"],
    body: "Tell us your product and target market — we'll map the path from factory to UAE shelf, and beyond. One partner, fully accountable.",
    cta: { label: "Start a conversation", href: "https://wa.me/971545411994" },
    image: "/science/dna-large.png",
  },
  shop: {
    heading: "Explore our products.",
    sub: "Shop Geroprotect and our growing range of premium wellness products.",
    cta: { label: "Visit the store", href: "/" },
    image: "/science/cellular.png",
  },
};

export const marquee = [
  "Amazon",
  "Noon",
  "Desertcart",
  "Shopify & D2C",
  "GMP Certified",
  "Third-Party Tested",
  "European Standards",
  "UAE Compliance",
  "Direct China Sourcing",
  "Global Logistics",
];

export const footer = {
  mission:
    "The supply chain behind serious health brands. Rooted in the UAE, reaching the world.",
  newsletter: {
    label: "Building a health product? Tell us where you want to launch.",
    placeholder: "Your work email",
    cta: "Get in touch",
    disclaimer:
      "Nutrae Nutritional — Dubai Mainland & Free Zone operations. We partner with brands; we do not provide medical advice.",
  },
  columns: [
    {
      title: "Company",
      links: ["Home", "Company", "Products", "Partner with us"],
    },
    {
      title: "Services",
      links: ["Sourcing & Production", "Product Development", "Import & Compliance", "Distribution"],
    },
    {
      title: "Markets",
      links: ["Amazon", "Noon", "Desertcart", "Shopify & D2C"],
    },
    {
      title: "Contact",
      links: ["WhatsApp +971 54 541 1994", "Dubai, UAE", "Contact@gero.ae", "LinkedIn"],
    },
  ],
  legal: ["© 2026 Nutrae Nutritional", "Privacy", "Terms"],
  wordmark: "Nutrae",
};
