import type { Route } from "next";
import { ArrowRight } from "lucide-react";
import { articles } from "@/content/articles";
import { Container } from "@/components/site/container";
import { Reveal } from "@/components/site/reveal";
import { ButtonLink } from "@/components/ui/button";
import { HomePreviewCard } from "@/components/home/preview-card";

const homepageFeaturedOpinionSlug = "south-asias-semiconductor-moment-why-bangladesh-must-prepare-now";

const opinionArticles = articles
  .filter((article) => article.showOnArticlesPage && article.editorialType === "opinion")
  .sort((first, second) => {
    if (first.slug === homepageFeaturedOpinionSlug) return -1;
    if (second.slug === homepageFeaturedOpinionSlug) return 1;
    return second.date.localeCompare(first.date);
  })
  .slice(0, 4);

export function OpinionsPreview() {
  if (opinionArticles.length === 0) return null;

  return (
    <section className="bg-white py-6 sm:py-10">
      <Container className="max-w-none px-[4.5vw] sm:px-[4.5vw] lg:px-[4.5vw]">
        <div className="border-t border-[#222] pt-6 sm:pt-7">
          <Reveal>
            <h2 className="text-[clamp(2rem,2.6vw,3rem)] leading-[1.1] font-bold tracking-[-0.035em] text-foreground">
              Opinion
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {opinionArticles.map((article, index) => (
              <HomePreviewCard
                key={article.id}
                href={`/news/${article.slug}` as Route}
                image={article.image}
                imageAlt={article.imageAlt}
                title={article.title}
                meta="Bangladesh Semiconductor Society"
                delay={index * 0.06}
              />
            ))}
          </div>
        </div>

        <div className="mt-10 text-center">
          <ButtonLink
            href="/stay-informed/articles?editorialType=opinion#research-feed"
            variant="static"
            className="h-[52px] rounded-none bg-[#122a4d] px-6 text-base font-semibold text-white transition-none hover:bg-[#1d3b66]"
          >
            See more on Opinion
            <ArrowRight className="size-4" aria-hidden="true" />
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
