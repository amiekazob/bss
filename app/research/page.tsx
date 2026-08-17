import type { Metadata } from "next";
import { StructuredSectionPage } from "@/components/site/structured-section-page";
import { structuredSections } from "@/content/structured-sections";

export const metadata: Metadata = { title: "Research & Innovation", description: structuredSections.research.description, alternates: { canonical: "/research" } };

export default function ResearchPage() { return <StructuredSectionPage section={structuredSections.research} />; }
