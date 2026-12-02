import type { Metadata } from "next";
import { AboutPage } from "@/components/site/about-page";
import { aboutContent } from "@/content/about";
import { withSeoMetadata } from "@/lib/seo";

const objectivesIntroduction =
  "The objectives of the Bangladesh Semiconductor Society are directed towards the advancement of semiconductor science, technology, research, professional development and the broader semiconductor ecosystem.";

export const metadata: Metadata = withSeoMetadata({ title: "Objectives", description: objectivesIntroduction, alternates: { canonical: "/about/objectives" } });

export default function ObjectivesPage() {
  return (
    <AboutPage
      title="Our Objectives"
      description={objectivesIntroduction}
      referenceStyle
    >
      <ol className="max-w-[900px] space-y-7 text-[15px] leading-[1.8] text-[#657188] sm:space-y-8">
        {aboutContent.objectives.map(([title, description], index) => (
          <li key={title}>
            <p className="font-semibold text-[#171b27]">
              {String(index + 1).padStart(2, "0")}. {title}
            </p>
            <p className="mt-1.5">{description}</p>
          </li>
        ))}
      </ol>
    </AboutPage>
  );
}
