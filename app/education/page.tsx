import type { Metadata } from "next";
import { SectionIndex } from "@/components/site/section-index";
import { structuredSections } from "@/content/structured-sections";

export const metadata: Metadata = {
  title: "Education & Professional Development",
  description: structuredSections.education.description,
  alternates: { canonical: "/education" },
};

export default function EducationPage() {
  return <SectionIndex root="education" />;
}
