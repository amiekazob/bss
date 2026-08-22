import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProgrammePageView } from "@/components/site/programme-page";
import { StructuredDetailPage } from "@/components/site/structured-detail-page";
import { UpdatesListing } from "@/components/site/updates-listing";
import { getProgrammePageBySlug } from "@/lib/content";
import { getStructuredDetail, getStructuredParams, structuredSections } from "@/content/structured-sections";

export function generateStaticParams() {
  return getStructuredParams("education");
}

export async function generateMetadata({ params }: PageProps<"/education/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  if (slug === "education-and-training-updates") {
    return {
      title: "Education & Training Updates",
      description: structuredSections.education.description,
      alternates: { canonical: "/education/education-and-training-updates" },
    };
  }
  const programme = await getProgrammePageBySlug(slug);
  const detail = getStructuredDetail("education", slug);
  const title = programme?.title ?? detail?.title;
  return title
    ? {
        title,
        description: programme?.tagline ?? structuredSections.education.description,
        alternates: { canonical: `/education/${slug}` },
      }
    : {};
}

export default async function EducationDetailPage({ params }: PageProps<"/education/[slug]">) {
  const { slug } = await params;
  if (slug === "education-and-training-updates") {
    return <UpdatesListing root="education" />;
  }
  const programme = await getProgrammePageBySlug(slug);
  if (programme) {
    return (
      <ProgrammePageView
        programme={programme}
        sectionTitle={structuredSections.education.title}
        sectionHref="/education"
      />
    );
  }

  const detail = getStructuredDetail("education", slug);
  if (!detail) notFound();
  return (
    <StructuredDetailPage
      title={detail.title}
      items={detail.items}
      description={structuredSections.education.description}
    />
  );
}
