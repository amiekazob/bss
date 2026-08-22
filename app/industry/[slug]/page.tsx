import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProgrammePageView } from "@/components/site/programme-page";
import { StructuredDetailPage } from "@/components/site/structured-detail-page";
import { getProgrammePageBySlug } from "@/lib/content";
import { getStructuredDetail, getStructuredParams, structuredSections } from "@/content/structured-sections";

export function generateStaticParams() {
  return getStructuredParams("industry");
}

export async function generateMetadata({ params }: PageProps<"/industry/[slug]">): Promise<Metadata> {
  const { slug } = await params;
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
  const programme = await getProgrammePageBySlug(slug);
  if (programme) {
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
