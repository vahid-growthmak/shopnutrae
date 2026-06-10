/* JSON-LD structured data for AEO/GEO — helps AI answer engines
   (ChatGPT, Perplexity, Google AI Overviews) understand & cite the store. */
import type { WellnessProduct } from "@/content/wellness";

const SITE_URL = "https://nutrae.ae";

function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function OrganizationJsonLd() {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "Organization",
        name: "Nutrae",
        legalName: "Nutrae Nutritional",
        url: SITE_URL,
        logo: `${SITE_URL}/brand/geroprotect-logo-mark.png`,
        description:
          "Nutrae — Wellness Products & Global Sourcing. Clean, science-led longevity nutrition (Geroprotect): 26 high-purity geroprotectors, no blends, no fillers. Third-party tested, made to UAE standards.",
        foundingDate: "2023",
        areaServed: "Worldwide",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Dubai",
          addressCountry: "AE",
        },
        contactPoint: {
          "@type": "ContactPoint",
          telephone: "+971-54-541-1994",
          contactType: "customer service",
          areaServed: ["AE", "GCC", "Worldwide"],
        },
        sameAs: [
          "https://www.instagram.com/",
          "https://www.linkedin.com/",
          "https://www.youtube.com/",
        ],
      }}
    />
  );
}

export function WebSiteJsonLd() {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "WebSite",
        name: "Nutrae — Wellness Products & Global Sourcing",
        url: SITE_URL,
        potentialAction: {
          "@type": "SearchAction",
          target: `${SITE_URL}/products/{search_term_string}`,
          "query-input": "required name=search_term_string",
        },
      }}
    />
  );
}

export function FaqJsonLd({ items }: { items: { q: string; a: string }[] }) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: items.map((it) => ({
          "@type": "Question",
          name: it.q,
          acceptedAnswer: { "@type": "Answer", text: it.a },
        })),
      }}
    />
  );
}

export function ProductJsonLd({ product }: { product: WellnessProduct }) {
  const url = `${SITE_URL}/products/${product.slug}`;
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "Product",
        name: `Geroprotect ${product.name}`,
        image: product.images.map((i) => `${SITE_URL}${i}`),
        description: product.shortDesc,
        sku: product.slug.toUpperCase(),
        brand: { "@type": "Brand", name: "Geroprotect by Nutrae" },
        category: product.collection,
        offers: {
          "@type": "Offer",
          url,
          priceCurrency: product.currency,
          price: product.price,
          availability: "https://schema.org/InStock",
          itemCondition: "https://schema.org/NewCondition",
          shippingDetails: {
            "@type": "OfferShippingDetails",
            shippingDestination: { "@type": "DefinedRegion", addressCountry: "AE" },
          },
        },
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: product.rating,
          reviewCount: product.reviewCount,
          bestRating: 5,
        },
      }}
    />
  );
}

export function BreadcrumbJsonLd({
  items,
}: {
  items: { name: string; path: string }[];
}) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: items.map((it, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: it.name,
          item: `${SITE_URL}${it.path}`,
        })),
      }}
    />
  );
}
