import type { Metadata } from "next";
import { StructuredSectionPage } from "@/components/site/structured-section-page";
import { structuredSections } from "@/content/structured-sections";

export const metadata: Metadata = { title: "Education & Training", description: structuredSections.education.description, alternates: { canonical: "/education" } };

export default function EducationPage() { return <StructuredSectionPage section={structuredSections.education} />; }
