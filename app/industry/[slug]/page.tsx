import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EcosystemDevelopmentPage } from "@/components/industry/ecosystem-development-page";
import { IndustryEngagementPage } from "@/components/industry/industry-engagement-page";
import { InvestmentBusinessDevelopmentPage } from "@/components/industry/investment-business-development-page";
import { SemiconductorIndustryPage } from "@/components/industry/semiconductor-industry-page";
import { StartupsEntrepreneurshipPage } from "@/components/industry/startups-entrepreneurship-page";
import { SupplyChainManufacturingPage } from "@/components/industry/supply-chain-manufacturing-page";
import { ProgrammePageView } from "@/components/site/programme-page";
import { StructuredDetailPage } from "@/components/site/structured-detail-page";
import { UpdatesListing } from "@/components/site/updates-listing";
import { getProgrammePageBySlug } from "@/lib/content";
import { getStructuredDetail, getStructuredParams, structuredSections } from "@/content/structured-sections";

export function generateStaticParams() {
  return getStructuredParams("industry");
}

export async function generateMetadata({ params }: PageProps<"/industry/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  if (slug === "industry-updates") {
    return {
      title: "Industry Updates",
      description: structuredSections.industry.description,
      alternates: { canonical: "/industry/industry-updates" },
    };
  }
  const programme = await getProgrammePageBySlug(slug);
  const detail = getStructuredDetail("industry", slug);
  const title = programme?.title ?? detail?.title;
  return title
    ? {
        title,
        description: programme?.tagline ?? structuredSections.industry.description,
        alternates: { canonical: `/industry/${slug}` },
      }
    : {};
}

export default async function IndustryDetailPage({ params }: PageProps<"/industry/[slug]">) {
  const { slug } = await params;
  if (slug === "industry-updates") {
    return <UpdatesListing root="industry" />;
  }
  const programme = await getProgrammePageBySlug(slug);
  if (programme) {
    if (slug === "ecosystem-development") {
      return <EcosystemDevelopmentPage programme={programme} />;
    }
    if (slug === "industry-engagement") {
      return <IndustryEngagementPage programme={programme} />;
    }
    if (slug === "investment-and-business-development") {
      return <InvestmentBusinessDevelopmentPage programme={programme} />;
    }
    if (slug === "semiconductor-industry") {
      return <SemiconductorIndustryPage programme={programme} />;
    }
    if (slug === "startups-and-entrepreneurship") {
      return <StartupsEntrepreneurshipPage programme={programme} />;
    }
    if (slug === "supply-chain-and-manufacturing-ecosystem") {
      return <SupplyChainManufacturingPage programme={programme} />;
    }
    return (
      <ProgrammePageView
        programme={programme}
        sectionTitle={structuredSections.industry.title}
        sectionHref="/industry"
      />
    );
  }

  const detail = getStructuredDetail("industry", slug);
  if (!detail) notFound();
  return (
    <StructuredDetailPage
      title={detail.title}
      items={detail.items}
      description={structuredSections.industry.description}
    />
  );
}
