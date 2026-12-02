import Image from "next/image";
import Link from "next/link";
import type { Route } from "next";
import { articles } from "@/content/articles";
import { insightArticles } from "@/content/insights";
import type { Article } from "@/content/schema";
import { Container } from "@/components/site/container";

type Highlight = {
  article: Article;
  kind: "Article" | "Semiconductor Insight";
};

const articleHighlights = articles.filter(
  (article) => article.showOnArticlesPage && !article.editorialType,
);

const homepageFeaturedArticle = articleHighlights.find(
  (article) => article.slug === "from-zero-to-5-trillion-the-journey-of-nvidia",
);
const homepageBangladeshFutureArticle = articleHighlights.find(
  (article) => article.slug === "bangladesh-and-the-semiconductor-future",
);
const homepageSupportingArticle = articleHighlights.find(
  (article) => article.slug === "the-terafab-ambition-can-elon-musk-challenge-the-global-semiconductor-industry",
);
const homepageBangladeshExportArticle = articleHighlights.find(
  (article) =>
    article.slug ===
    "when-a-country-prioritises-semiconductors-as-its-second-largest-export-industry-bangladesh",
);
const homepagePaboyaArticle = articleHighlights.find(
  (article) => article.slug === "can-paboya-group-lead-bangladeshs-semiconductor-ambition",
);

const leadStory: Highlight | undefined = homepageBangladeshFutureArticle
  ? { article: homepageBangladeshFutureArticle, kind: "Article" }
  : homepageFeaturedArticle
    ? { article: homepageFeaturedArticle, kind: "Article" }
    : insightArticles[0]
      ? { article: insightArticles[0], kind: "Semiconductor Insight" }
      : articleHighlights[0]
        ? { article: articleHighlights[0], kind: "Article" }
        : undefined;

const supportingStories: Highlight[] = [
  homepageFeaturedArticle
    ? { article: homepageFeaturedArticle, kind: "Article" }
    : articleHighlights[0]
      ? { article: articleHighlights[0], kind: "Article" }
      : undefined,
  homepageBangladeshExportArticle
    ? { article: homepageBangladeshExportArticle, kind: "Article" }
    : insightArticles[3]
      ? { article: insightArticles[3], kind: "Semiconductor Insight" }
      : undefined,
  homepageSupportingArticle
    ? { article: homepageSupportingArticle, kind: "Article" }
    : articleHighlights[1]
      ? { article: articleHighlights[1], kind: "Article" }
      : undefined,
  homepagePaboyaArticle
    ? { article: homepagePaboyaArticle, kind: "Article" }
    : insightArticles[6]
      ? { article: insightArticles[6], kind: "Semiconductor Insight" }
      : undefined,
].filter((story): story is Highlight => story !== undefined);

function formatDate(date: string) {
  return new Intl.DateTimeFormat("en", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));
}

function StoryMeta({ story }: { story: Highlight }) {
  return (
    <p className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm leading-5 text-muted-foreground sm:text-base">
      <span className="font-medium text-orange-700">{story.kind}</span>
      <span aria-hidden="true" className="size-1 rounded-full bg-orange-600" />
      <time dateTime={story.article.date}>{formatDate(story.article.date)}</time>
    </p>
  );
}

export function EditorialHighlights() {
  if (!leadStory) return null;

  return (
    <section aria-label="Featured articles and semiconductor insights" className="bg-white py-10 sm:py-12">
      <Container className="max-w-none px-[4.3vw] sm:px-[4.3vw] lg:px-[4.3vw]">
        <div className="grid gap-8 border-t border-foreground/80 pt-7 lg:min-h-[37.5vw] lg:grid-cols-2 lg:items-stretch lg:gap-7">
          <article className="flex min-w-0 flex-col lg:h-full lg:border-r lg:border-border lg:pr-7">
            <Link
              href={`/news/${leadStory.article.slug}` as Route}
              className="group flex flex-col focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-600"
            >
              <div className="relative aspect-[3/2] overflow-hidden bg-muted">
                <Image
                  src={leadStory.article.image}
                  alt={leadStory.article.imageAlt}
                  fill
                  priority
                  sizes="(min-width: 1024px) 46vw, 92vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.025]"
                />
              </div>
              <h2 className="mt-5 text-[clamp(2rem,3.1vw,3rem)] leading-[1.12] font-semibold tracking-[-0.035em] text-foreground transition-colors group-hover:text-orange-700">
                {leadStory.article.title}
              </h2>
            </Link>
            <StoryMeta story={leadStory} />
          </article>

          <div className="divide-y divide-border lg:grid lg:h-full lg:min-h-0 lg:grid-rows-4 lg:divide-y-0 lg:pl-0">
            {supportingStories.map((story) => (
              <article
                key={story.article.id}
                className="py-5 first:pt-0 last:pb-0 sm:py-6 lg:min-h-0 lg:border-b lg:border-border lg:py-1 lg:last:border-b-0"
              >
                <Link
                  href={`/news/${story.article.slug}` as Route}
                  className="group grid grid-cols-[minmax(88px,32%)_minmax(0,1fr)] items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-600 sm:grid-cols-[180px_minmax(0,1fr)] sm:gap-5 lg:h-full lg:grid-cols-[clamp(96px,9.5vw,172px)_minmax(0,1fr)]"
                >
                  <div className="relative aspect-square overflow-hidden bg-muted">
                    <Image
                      src={story.article.image}
                      alt={story.article.imageAlt}
                      fill
                      sizes="(min-width: 640px) 180px, 32vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-[clamp(1.25rem,1.75vw,2rem)] leading-[1.18] font-medium tracking-[-0.025em] text-foreground transition-colors group-hover:text-orange-700">
                      {story.article.title}
                    </h3>
                    <StoryMeta story={story} />
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
