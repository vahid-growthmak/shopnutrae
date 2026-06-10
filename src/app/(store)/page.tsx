import WellnessHero from "@/components/wellness/sections/WellnessHero";
import { TrustBar } from "@/components/wellness/sections/TrustBar";
import BenefitsTrio from "@/components/wellness/sections/BenefitsTrio";
import PinnedCredibility from "@/components/wellness/sections/PinnedCredibility";
import ProductLaunch from "@/components/wellness/sections/ProductLaunch";
import Collections from "@/components/wellness/sections/Collections";
import IngredientsStory from "@/components/wellness/sections/IngredientsStory";
import BundleSave from "@/components/wellness/sections/BundleSave";
import WellnessReviews from "@/components/wellness/sections/WellnessReviews";
import FAQAccordion from "@/components/wellness/sections/FAQAccordion";
import FinalCTA from "@/components/wellness/sections/FinalCTA";
import {
  OrganizationJsonLd,
  WebSiteJsonLd,
  FaqJsonLd,
} from "@/components/wellness/JsonLd";
import { wellnessFaq } from "@/content/wellness";

export default function WellnessHome() {
  return (
    <>
      {/* AEO/GEO structured data */}
      <OrganizationJsonLd />
      <WebSiteJsonLd />
      <FaqJsonLd items={wellnessFaq.items} />

      <WellnessHero />
      <TrustBar />
      <BenefitsTrio />
      <PinnedCredibility />
      <ProductLaunch />
      <Collections />
      <IngredientsStory />
      <BundleSave />
      <WellnessReviews />
      <FAQAccordion />
      <FinalCTA />
    </>
  );
}
