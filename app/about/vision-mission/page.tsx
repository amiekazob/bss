import type { Metadata } from "next";
import { AboutPage, VisionMissionCard } from "@/components/site/about-page";
import { aboutContent } from "@/content/about";

export const metadata: Metadata = { title: "Vision & Mission", description: aboutContent.visionMission.description, alternates: { canonical: "/about/vision-mission" } };

export default function VisionMissionPage() {
  return <AboutPage title={aboutContent.visionMission.title} description={aboutContent.visionMission.description}><div className="grid gap-6 lg:grid-cols-2"><VisionMissionCard title="Our Vision" text={aboutContent.visionMission.vision} /><VisionMissionCard title="Our Mission" text={aboutContent.visionMission.mission} /></div></AboutPage>;
}
