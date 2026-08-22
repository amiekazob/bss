import type { Metadata } from "next";
import { SectionIndex } from "@/components/site/section-index";
import { structuredSections } from "@/content/structured-sections";

export const metadata: Metadata = {
  title: "Research & Innovation",
  description: structuredSections.research.description,
  alternates: { canonical: "/research" },
};

export default function ResearchPage() {
  return <SectionIndex root="research" />;
}
