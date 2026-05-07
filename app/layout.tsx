import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import TopBar from "@/components/site/TopBar";
import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import CursorSpotlight from "@/components/ui/CursorSpotlight";
import ScrollProgress from "@/components/ui/ScrollProgress";
import PageCurtain from "@/components/ui/PageCurtain";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.creativerd.com"),
  title: {
    default: "Creative Remodeling and Design. Design-Build in Cherry Hill, NJ",
    template: "%s · Creative Remodeling and Design",
  },
  description:
    "A third-generation design-build firm in Cherry Hill, NJ. Kitchen renovations, first-floor remodels, home additions and roofing, drawn, planned and built by one team.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Creative Remodeling and Design. Design-Build in Cherry Hill, NJ",
    description:
      "Three generations of craftsmen. One team, from concept to completion.",
    url: "https://www.creativerd.com",
    siteName: "Creative Remodeling and Design",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Creative Remodeling and Design",
    description:
      "Three generations of craftsmen. One team, from concept to completion.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#FAF7F1",
  width: "device-width",
  initialScale: 1,
};

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "GeneralContractor",
  name: "Creative Remodeling and Design",
  description:
    "Family-owned design-build firm in Cherry Hill, NJ. Concept-to-completion kitchen renovations, first-floor remodels, home additions and roofing.",
  url: "https://www.creativerd.com",
  telephone: "+1-856-234-7789",
  email: "creative_remodeling@yahoo.com",
  image: "https://www.creativerd.com/opengraph-image",
  priceRange: "$$$",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Cherry Hill",
    addressRegion: "NJ",
    postalCode: "08003",
    addressCountry: "US",
  },
  areaServed: [
    { "@type": "City", name: "Cherry Hill" },
    { "@type": "City", name: "Voorhees" },
    { "@type": "City", name: "Moorestown" },
    { "@type": "City", name: "Marlton" },
    { "@type": "City", name: "Mt Laurel" },
    { "@type": "City", name: "Evesham" },
  ],
  sameAs: [
    "https://www.instagram.com/luxurydesignbuild1/",
    "https://www.facebook.com/creative.remodeling",
    "https://www.youtube.com/user/Creativerd1",
    "https://www.houzz.com/professionals/design-build-firms/creative-remodeling-and-design-pfvwus-pf~402676355",
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable}`}>
      <body className="bg-ivory text-charcoal-500">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-charcoal-500 focus:px-4 focus:py-2 focus:text-ivory"
        >
          Skip to main content
        </a>
        <PageCurtain />
        <ScrollProgress />
        <CursorSpotlight />
        <TopBar />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <RevealOnScroll />
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
        />
      </body>
    </html>
  );
}
