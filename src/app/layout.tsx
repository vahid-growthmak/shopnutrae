import type { Metadata } from "next";
import { Hanken_Grotesk, Space_Mono } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/SmoothScroll";

const hanken = Hanken_Grotesk({
  variable: "--font-hanken",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const spaceMono = Space_Mono({
  variable: "--font-mono-space",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://nutrae.ae"),
  title: {
    default: "Nutrae — Wellness Products & Global Sourcing",
    template: "%s",
  },
  description:
    "Clean, science-led longevity nutrition. Geroprotect: 26 high-purity geroprotectors — no blends, no fillers — GMP-made and third-party tested, made to UAE standards.",
  applicationName: "Nutrae",
  keywords: [
    "Geroprotect",
    "longevity supplements",
    "NMN",
    "cellular nutrition",
    "UAE supplements",
    "third-party tested",
    "healthy aging",
  ],
  icons: {
    icon: "/seo/favicon-192.jpg",
    apple: "/seo/apple-touch-icon.jpg",
  },
  alternates: { canonical: "/" },
  openGraph: {
    title: "Nutrae — Wellness Products & Global Sourcing",
    description:
      "Clean, science-led longevity nutrition. Geroprotect: no blends, no fillers — third-party tested.",
    type: "website",
    locale: "en_AE",
    siteName: "Nutrae",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${hanken.variable} ${spaceMono.variable} h-full`}
    >
      <body className="min-h-full bg-cream text-ink antialiased">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
