import type { Metadata } from "next";
import { StructuredSectionPage } from "@/components/site/structured-section-page";
import { structuredSections } from "@/content/structured-sections";

export const metadata: Metadata = { title: "Resources", description: structuredSections.resources.description, alternates: { canonical: "/more/resources" } };

export default function ResourcesPage() { return <StructuredSectionPage section={structuredSections.resources} />; }
