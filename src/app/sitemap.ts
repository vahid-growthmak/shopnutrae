import type { MetadataRoute } from "next";
import { products } from "@/content/wellness";

const SITE_URL = "https://nutrae.ae";

export default function sitemap(): MetadataRoute.Sitemap {
  const productUrls = products.map((p) => ({
    url: `${SITE_URL}/products/${p.slug}`,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  return [
    { url: SITE_URL, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/partners`, changeFrequency: "monthly", priority: 0.7 },
    ...productUrls,
  ];
}
