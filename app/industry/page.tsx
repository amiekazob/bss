import type { Metadata } from "next";
import { StructuredSectionPage } from "@/components/site/structured-section-page";
import { structuredSections } from "@/content/structured-sections";

export const metadata: Metadata = { title: "Industry & Ecosystem", description: structuredSections.industry.description, alternates: { canonical: "/industry" } };

export default function IndustryPage() { return <StructuredSectionPage section={structuredSections.industry} />; }
