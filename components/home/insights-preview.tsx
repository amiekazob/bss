import Image from "next/image";
import Link from "next/link";
import type { Route } from "next";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/site/container";
import { Reveal } from "@/components/site/reveal";
import { ButtonLink } from "@/components/ui/button";
import { insightArticles } from "@/content/insights";

const featuredTopics = [
  "global-markets-companies-investment",
  "technology-frontiers-applications",
  "research-manufacturing-packaging",
  "supply-chains-trade-geopolitics",
] as const;

const homepageFeaturedInsight = insightArticles.find(
  (article) => article.slug === "trump-administration-secures-an-additional-100-billion-us-semiconductor-manufacturing-investment-for-a-total-of-265-billion-from-tsmc",
);
const homepageFeaturedJensenInsight = insightArticles.find(
  (article) => article.slug === "jensen-huang-returns-to-nvidia-what-the-ceo-reversal-means-for-the-chip-industry",
);
const homepageFeaturedChinaChipInsight = insightArticles.find(
  (article) => article.slug === "us-china-chip-clash-new-rules-halt-some-advanced-chip-orders-for-chinese-designers",
);
const homepageFeaturedSingaporeInsight = insightArticles.find(
  (article) => article.slug === "sg-semiconductor-singapores-new-gateway-for-chip-research-and-industry",
);
const semiFoundationChallengeCover = "/images/semi-foundation-official-color-lockup.jpg";
const japanPrimeMinisterCover = "/images/japan-pm-sanae-takaichi-2025-cc-by-4.jpg";
const semiconJapanArenaCover = "/images/semicon-japan-title-only.png";
const netherlandsKeyMinisterCover = "/images/netherlands-key-minister-sjoerd-sjoerdsma-cc-by-sa-4.jpg";

const featuredArticles = featuredTopics
  .map((topic, index) =>
    index === 0 && homepageFeaturedInsight
      ? homepageFeaturedInsight
      : index === 1 && homepageFeaturedJensenInsight
        ? homepageFeaturedJensenInsight
        : index === 2 && homepageFeaturedChinaChipInsight
          ? homepageFeaturedChinaChipInsight
          : index === 3 && homepageFeaturedSingaporeInsight
            ? homepageFeaturedSingaporeInsight
            : insightArticles.find(
                (article) =>
                  article.insightTopic === topic,
              ),
  )
  .filter((article) => article !== undefined);

export function InsightsPreview() {
  if (featuredArticles.length === 0) return null;

  return (
    <section className="bg-white pt-6 pb-6 sm:pt-10 sm:pb-10">
      <Container className="max-w-none px-[4.5vw] sm:px-[4.5vw] lg:px-[4.5vw]">
        <div className="border-t border-[#222] pt-6 sm:pt-7">
          <Reveal>
            <h2 className="text-[clamp(1.8rem,2.2vw,2rem)] leading-[1.1] font-bold tracking-[-0.035em] text-foreground">
              Semiconductor Insights
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-x-5 gap-y-5 lg:grid-cols-2">
            {featuredArticles.map((article, index) => (
              <Reveal key={article.id} delay={index * 0.06}>
                <Link
                  href={`/news/${article.slug}` as Route}
                  className="group grid h-full grid-cols-1 gap-x-5 gap-y-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-600 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] sm:gap-y-0"
                >
                  <div className={`relative aspect-[1.79] overflow-hidden ${article.image === semiFoundationChallengeCover ? "bg-[#f6f6f6]" : article.image === semiconJapanArenaCover ? "bg-[#122a4d]" : "bg-slate-100"}`}>
                    <Image
                      src={article.image}
                      alt={article.imageAlt}
                      fill
                      sizes="(min-width: 1024px) 22vw, (min-width: 640px) 43vw, 100vw"
                      unoptimized={article.image === semiFoundationChallengeCover}
                      style={article.image === semiFoundationChallengeCover || article.image === semiconJapanArenaCover ? { objectFit: "contain" } : undefined}
                      className={article.image === semiFoundationChallengeCover || article.image === semiconJapanArenaCover ? "!object-contain" : `object-cover ${article.image === japanPrimeMinisterCover || article.image === "/images/samsung-digital-complex-suwon-grzegorz-sokol-cc-by-3.jpg" ? "object-[center_20%]" : article.image === "/images/lawrence-wong-josep-borrell-eu-cc-by-4.jpg" ? "object-[center_25%]" : ""} transition-transform duration-500 group-hover:scale-[1.035]`}
                    />
                    {article.image === netherlandsKeyMinisterCover && (
                      <span className="absolute inset-x-0 bottom-0 bg-[#122a4d]/85 px-2 py-1 text-[9px] font-medium leading-tight text-white">
                        Photo: Ministerie van Buitenlandse Zaken · CC BY-SA 4.0
                      </span>
                    )}
                  </div>
                  <div className="border-t border-[#e1e1e1] pt-3 sm:pt-4">
                    <h3 className="text-[clamp(1.1rem,1.4vw,1.4rem)] leading-[1.24] font-semibold tracking-[-0.02em] text-foreground transition-colors group-hover:text-orange-700">
                      {article.title}
                    </h3>
                    <p className="mt-3 text-[clamp(0.85rem,1vw,1rem)] leading-relaxed text-muted-foreground">
                      Bangladesh Semiconductor Society
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="mt-10 text-center">
          <ButtonLink
            href="/stay-informed/semiconductor-insights#research-feed"
            variant="static"
            className="h-[52px] rounded-none bg-[#122a4d] px-3 text-sm font-semibold text-white transition-none hover:bg-[#1d3b66] sm:px-6 sm:text-base"
          >
            See more on Semiconductor Insights
            <ArrowRight className="size-4" aria-hidden="true" />
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
