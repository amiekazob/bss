import Image from "next/image";
import Link from "next/link";
import type { Route } from "next";
import { ArrowRight } from "lucide-react";
import { articles } from "@/content/articles";
import { Container } from "@/components/site/container";
import { Reveal } from "@/components/site/reveal";
import { ButtonLink } from "@/components/ui/button";

const homepageFeaturedArticleSlugs = [
  "why-a-shortage-of-computer-chips-can-disrupt-car-production-and-raise-prices",
  "can-a-computer-chip-be-hacked-the-hidden-world-of-hardware-security",
  "who-powers-chatgpt-understanding-the-ai-chips-behind-modern-artificial-intelligence",
  "beyond-universities-why-bangladesh-needs-strong-scientific-research-institutions-to-build-its-semiconductor-industry",
];

const featuredArticles = articles
  .filter((article) => article.showOnArticlesPage && !article.editorialType)
  .sort((a, b) => {
    const aPriority = homepageFeaturedArticleSlugs.indexOf(a.slug);
    const bPriority = homepageFeaturedArticleSlugs.indexOf(b.slug);
    if (aPriority !== -1 || bPriority !== -1) {
      if (aPriority === -1) return 1;
      if (bPriority === -1) return -1;
      return aPriority - bPriority;
    }
    return b.date.localeCompare(a.date);
  })
  .slice(0, 4);

export function LatestSection() {
  if (featuredArticles.length === 0) return null;

  return (
    <section className="bg-white pt-12 pb-6 sm:pt-16 sm:pb-10">
      <Container className="max-w-none px-[4.5vw] sm:px-[4.5vw] lg:px-[4.5vw]">
        <Reveal>
          <h2 className="text-[clamp(2rem,2.6vw,3rem)] leading-[1.1] font-bold tracking-[-0.035em] text-foreground">
            Articles
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {featuredArticles.map((article, index) => (
            <Reveal key={article.id} delay={index * 0.06}>
              <Link
                href={`/news/${article.slug}` as Route}
                className="group block h-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-600"
              >
                <div className="relative aspect-[1.79] overflow-hidden bg-slate-100">
                  <Image
                    src={article.image}
                    alt={article.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 23vw, (min-width: 640px) 45vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.035]"
                  />
                </div>
                <h3 className="mt-4 text-[clamp(1.2rem,1.6vw,1.875rem)] leading-[1.3] font-medium tracking-[-0.02em] text-foreground transition-colors group-hover:text-orange-700">
                  {article.title}
                </h3>
                <p className="mt-5 text-[clamp(0.9rem,1.05vw,1.25rem)] leading-relaxed text-muted-foreground">
                  Bangladesh Semiconductor Society
                </p>
              </Link>
            </Reveal>
          ))}
        </div>

        <div className="mt-10 text-center">
          <ButtonLink
            href="/stay-informed/articles#research-feed"
            variant="static"
            className="h-[52px] rounded-none bg-[#122a4d] px-6 text-base font-semibold text-white transition-none hover:bg-[#1d3b66]"
          >
            See more on Articles
            <ArrowRight className="size-4" aria-hidden="true" />
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
