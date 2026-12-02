import type { Metadata } from "next";
import { AboutPage, VisionMissionCard } from "@/components/site/about-page";
import { aboutContent } from "@/content/about";
import { withSeoMetadata } from "@/lib/seo";

export const metadata: Metadata = withSeoMetadata({ title: "Vision & Mission", description: aboutContent.visionMission.description, alternates: { canonical: "/about/vision-mission" } });

export default function VisionMissionPage() {
  const mission = aboutContent.visionMission.mission;
  const brandPhrase = "Made in Bangladesh";
  const brandPhraseIndex = mission.indexOf(brandPhrase);
  const missionContent =
    brandPhraseIndex < 0 ? (
      mission
    ) : (
      <>
        {mission.slice(0, brandPhraseIndex)}
        <strong>{brandPhrase}</strong>
        {mission.slice(brandPhraseIndex + brandPhrase.length)}
      </>
    );

  return (
    <AboutPage
      title={aboutContent.visionMission.title}
      description={aboutContent.visionMission.description}
      referenceStyle
    >
      <div className="grid grid-cols-1 gap-x-16 md:grid-cols-2">
        <VisionMissionCard
          number="01"
          title="Our Vision"
          text={aboutContent.visionMission.vision}
        />
        <VisionMissionCard
          number="02"
          title="Our Mission"
          text={missionContent}
        />
      </div>

      <section className="mt-8 border-t border-[#e4ded7] pt-8 sm:mt-10 sm:pt-10">
        <h2 className="font-serif text-[26px] leading-tight font-medium tracking-[-0.035em] text-[#171b27] sm:text-[32px]">
          Our Values
        </h2>
        <ol className="mt-6 space-y-7 sm:space-y-8">
          {aboutContent.visionMission.values.map((value, index) => (
            <li
              key={value.title}
              className="grid grid-cols-[2rem_minmax(0,1fr)] gap-x-3 sm:grid-cols-[2.5rem_minmax(0,1fr)] sm:gap-x-4"
            >
              <span className="pt-1 text-sm font-bold tracking-[0.08em] text-orange-700">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="font-serif text-[20px] leading-snug font-semibold tracking-[-0.02em] text-[#122a4d]">
                  {value.title}
                </h3>
                <p className="mt-3 text-[15px] leading-[1.8] text-[#657188]">
                  {value.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </AboutPage>
  );
}
