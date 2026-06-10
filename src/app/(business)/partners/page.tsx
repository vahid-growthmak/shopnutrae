import AnnouncementBar from "@/components/sections/AnnouncementBar";
import SiteHeader from "@/components/SiteHeader";
import Hero from "@/components/sections/Hero";
import StatBand from "@/components/sections/StatBand";
import Marquee from "@/components/sections/Marquee";
import ProductCarousel from "@/components/sections/ProductCarousel";
import HighlightBundle from "@/components/sections/HighlightBundle";
import PurityTech from "@/components/sections/PurityTech";
import ScienceSplit from "@/components/sections/ScienceSplit";
import ReviewCarousel from "@/components/sections/ReviewCarousel";
import UgcGrid from "@/components/sections/UgcGrid";
import Bookend from "@/components/sections/Bookend";
import SiteFooter from "@/components/sections/SiteFooter";

export const metadata = {
  title: "Nutrae for Brands — The supply chain behind serious health brands",
  description:
    "Your UAE partner for premium health products, from factory to market: direct China sourcing, product development, UAE import & compliance, and marketplace distribution. Serving 59+ countries.",
  alternates: { canonical: "/partners" },
};

export default function Home() {
  return (
    <>
      <AnnouncementBar />
      <SiteHeader />
      <main>
        <Hero />
        <StatBand />
        <Marquee />
        <ProductCarousel />
        <HighlightBundle />
        <PurityTech />
        <ScienceSplit />
        <ReviewCarousel />
        <UgcGrid />
        <Bookend />
      </main>
      <SiteFooter />
    </>
  );
}
