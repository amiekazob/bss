import type { Metadata } from "next";
import { AboutPage, AboutStatement, AboutText } from "@/components/site/about-page";
import { aboutContent } from "@/content/about";

export const metadata: Metadata = { title: "About the Society", description: aboutContent.society.description, alternates: { canonical: "/about/society" } };

export default function AboutSocietyPage() {
  const { society } = aboutContent;
  return <AboutPage title={society.title} description={society.description}><div className="grid gap-6 lg:grid-cols-[1.6fr_1fr]"><AboutText paragraphs={society.paragraphs} /><AboutStatement {...society.commitment} /></div></AboutPage>;
}
