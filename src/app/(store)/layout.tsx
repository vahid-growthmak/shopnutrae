import type { Metadata } from "next";
import { Lora } from "next/font/google";
import { CartProvider } from "@/components/wellness/CartProvider";
import { CartDrawer } from "@/components/wellness/CartDrawer";
import { WellnessHeader } from "@/components/wellness/WellnessHeader";
import { WellnessFooter } from "@/components/wellness/WellnessFooter";

const lora = Lora({
  variable: "--font-lora-src",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Nutrae — Wellness Products & Global Sourcing",
  description:
    "Clean, science-led longevity nutrition. Geroprotect: 26 high-purity geroprotectors, no blends, no fillers. Third-party tested, made to UAE standards.",
};

export default function WellnessLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      {/* Switzer from Fontshare (template body font) */}
      {/* eslint-disable-next-line @next/next/no-page-custom-font */}
      <link
        rel="stylesheet"
        href="https://api.fontshare.com/v2/css?f[]=switzer@400,500,600,700&display=swap"
      />
      <div className={`${lora.variable} wellness-theme min-h-screen`}>
        <CartProvider>
          <WellnessHeader />
          <main>{children}</main>
          <WellnessFooter />
          <CartDrawer />
        </CartProvider>
      </div>
    </>
  );
}
