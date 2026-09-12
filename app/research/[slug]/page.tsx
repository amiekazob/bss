import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProgrammePageView } from "@/components/site/programme-page";
import { StructuredDetailPage } from "@/components/site/structured-detail-page";
import { UpdatesListing } from "@/components/site/updates-listing";
import { ResearchAreasPage } from "@/components/research/research-areas-page";
import { getProgrammePageBySlug } from "@/lib/content";
import { getStructuredDetail, getStructuredParams, structuredSections } from "@/content/structured-sections";

export function generateStaticParams() {
  return getStructuredParams("research");
}

export async function generateMetadata({ params }: PageProps<"/research/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  if (slug === "research-updates") {
    return {
      title: "Research Updates",
      description: structuredSections.research.description,
      alternates: { canonical: "/research/research-updates" },
    };
  }
  if (slug === "research-areas") {
    return {
      title: "Research Areas",
      description:
        "Semiconductor technology is entering an era where progress will depend not only on scaling, but on new materials, devices, architectures, integration approaches and computing paradigms.",
      alternates: { canonical: "/research/research-areas" },
    };
  }
  const programme = await getProgrammePageBySlug(slug);
  const detail = getStructuredDetail("research", slug);
  const title = programme?.title ?? detail?.title;
  return title
    ? {
        title,
        description: programme?.tagline ?? structuredSections.research.description,
        alternates: { canonical: `/research/${slug}` },
      }
    : {};
}

export default async function ResearchDetailPage({ params }: PageProps<"/research/[slug]">) {
  const { slug } = await params;
  if (slug === "research-updates") {
    return <UpdatesListing root="research" />;
  }
  if (slug === "research-areas") {
    return <ResearchAreasPage />;
  }
  const programme = await getProgrammePageBySlug(slug);
  if (programme) {
    return (
      <ProgrammePageView
        programme={programme}
        sectionTitle={structuredSections.research.title}
        sectionHref="/research"
      />
    );
  }

  const detail = getStructuredDetail("research", slug);
  if (!detail) notFound();
  return (
    <StructuredDetailPage
      title={detail.title}
      items={detail.items}
      description={structuredSections.research.description}
    />
  );
}
