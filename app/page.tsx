import type { Metadata } from "next";
import { AchievementsSection } from "@/components/home/achievements-section";
import { FaqSection } from "@/components/home/faq-section";
import { FellowshipCta } from "@/components/home/fellowship-cta";
import { FounderMessage } from "@/components/home/founder-message";
import { HeroSlider } from "@/components/home/hero-slider";
import { JourneySection } from "@/components/home/journey-section";
import { LatestSection } from "@/components/home/latest-section";
import { NewsEventsSection } from "@/components/home/news-events-section";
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
      <AchievementsSection />
      <NewsEventsSection />
      <JourneySection />
      <LatestSection />
      <FellowshipCta />
      <FaqSection />
    </>
  );
}
