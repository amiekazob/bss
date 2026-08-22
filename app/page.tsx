import type { Metadata } from "next";
import { BecomePartCta } from "@/components/home/become-part-cta";
import { EducationSection } from "@/components/home/education-section";
import { EventsSection } from "@/components/home/events-section";
import { FellowshipCta } from "@/components/home/fellowship-cta";
import { FounderMessage } from "@/components/home/founder-message";
import { GlobalEngagementSection } from "@/components/home/global-engagement-section";
import { HeroSlider } from "@/components/home/hero-slider";
import { IndustrySection } from "@/components/home/industry-section";
import { NewsSection } from "@/components/home/news-section";
import { PublicationsSection } from "@/components/home/publications-section";
import { ResearchSection } from "@/components/home/research-section";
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

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(websiteJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <HeroSlider />
      <FounderMessage />
      <ResearchSection />
      <EducationSection />
      <IndustrySection />
      <NewsSection />
      <PublicationsSection />
      <EventsSection />
      <GlobalEngagementSection />
      <FellowshipCta />
      <BecomePartCta />
    </>
  );
}
