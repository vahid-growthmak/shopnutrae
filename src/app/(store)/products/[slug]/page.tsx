import { notFound } from "next/navigation";
import { getProduct, products } from "@/content/wellness";
import ProductDetail from "@/components/wellness/ProductDetail";
import { ProductJsonLd, BreadcrumbJsonLd } from "@/components/wellness/JsonLd";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  return {
    title: `${product.name} — Nutrae | ${product.tagline}`,
    description: product.shortDesc,
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: {
      title: `Geroprotect ${product.name} — Nutrae`,
      description: product.shortDesc,
      images: [product.images[0]],
      type: "website",
    },
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();
  return (
    <>
      <ProductJsonLd product={product} />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Shop", path: "/#collections" },
          { name: product.name, path: `/products/${product.slug}` },
        ]}
      />
      <ProductDetail product={product} />
    </>
  );
}
