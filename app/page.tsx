import type { Metadata } from "next";
import { AboutPreview } from "@/components/home/about-preview";
import { CtaBand } from "@/components/home/cta-band";
import { DomainsGrid } from "@/components/home/domains-grid";
import { EventsPreview } from "@/components/home/events-preview";
import { Hero } from "@/components/home/hero";
import { PublicationsPreview } from "@/components/home/publications-preview";
import { WingsGrid } from "@/components/home/wings-grid";
import { getAllWings } from "@/lib/content";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
  openGraph: {
    url: "/",
  },
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: siteConfig.name,
  alternateName: siteConfig.shortName,
  url: siteConfig.url,
  description: siteConfig.description,
  publisher: {
    "@type": "Organization",
    name: siteConfig.name,
    url: siteConfig.url,
  },
};

export default async function HomePage() {
  const wings = await getAllWings();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(websiteJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Hero wings={wings} />
      <AboutPreview />
      <WingsGrid wings={wings} />
      <DomainsGrid />
      <EventsPreview />
      <PublicationsPreview />
      <CtaBand />
    </>
  );
}
