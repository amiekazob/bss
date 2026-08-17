import type { Metadata } from "next";
import { StructuredSectionPage } from "@/components/site/structured-section-page";
import { structuredSections } from "@/content/structured-sections";

export const metadata: Metadata = { title: "Opportunities", description: structuredSections.opportunities.description, alternates: { canonical: "/more/opportunities" } };

export default function OpportunitiesPage() { return <StructuredSectionPage section={structuredSections.opportunities} />; }
