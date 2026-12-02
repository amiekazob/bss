import type { Metadata } from "next";
import { FaqSection } from "@/components/home/faq-section";
import { FellowshipCta } from "@/components/home/fellowship-cta";
import { FounderMessage } from "@/components/home/founder-message";
import { HomeHero } from "@/components/home/home-hero";
import { EditorialHighlights } from "@/components/home/editorial-highlights";
import { InsightsPreview } from "@/components/home/insights-preview";
import { LatestSection } from "@/components/home/latest-section";
import { NewsEventsSection } from "@/components/home/news-events-section";
import { OpinionsPreview } from "@/components/home/opinions-preview";
import { siteConfig } from "@/lib/site";
import { withSeoMetadata } from "@/lib/seo";

export const metadata: Metadata = withSeoMetadata({
  title: { absolute: `${siteConfig.name} | ${siteConfig.tagline}` },
  description: siteConfig.description,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    url: "/",
  },
});

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <EditorialHighlights />
      <FounderMessage />
      <LatestSection />
      <InsightsPreview />
      <OpinionsPreview />
      <NewsEventsSection />
      <FellowshipCta />
      <FaqSection />
    </>
  );
}
