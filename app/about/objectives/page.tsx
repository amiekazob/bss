import type { Metadata } from "next";
import { AboutPage, ObjectiveList } from "@/components/site/about-page";
import { aboutContent } from "@/content/about";

export const metadata: Metadata = { title: "Objectives", description: "The objectives of the Bangladesh Semiconductor Society.", alternates: { canonical: "/about/objectives" } };

export default function ObjectivesPage() {
  return <AboutPage title="Our Objectives" description="The objectives guiding BSS's work to build a globally competitive semiconductor ecosystem in Bangladesh."><ObjectiveList objectives={aboutContent.objectives} /></AboutPage>;
}
