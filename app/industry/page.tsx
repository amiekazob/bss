import type { Metadata } from "next";
import { SectionIndex } from "@/components/site/section-index";
import { structuredSections } from "@/content/structured-sections";

export const metadata: Metadata = {
  title: "Industry & Ecosystem",
  description: structuredSections.industry.description,
  alternates: { canonical: "/industry" },
};

export default function IndustryPage() {
  return <SectionIndex root="industry" />;
}
