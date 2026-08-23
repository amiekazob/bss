import Link from "next/link";
import type { Route } from "next";
import { ArrowRight, BookOpen, Globe2, Newspaper } from "lucide-react";
import { getArticlesByCategory } from "@/content/articles";
import { formatDate } from "@/lib/format";
import { Container } from "@/components/site/container";
import { Reveal } from "@/components/site/reveal";
import type { Article } from "@/content/schema";

const categoryIcons = {
  publication: BookOpen,
  global: Globe2,
  news: Newspaper,
} as const;

function ArticleCard({ article }: { article: Article }) {
  const Icon = categoryIcons[article.category as keyof typeof categoryIcons] ?? Newspaper;

  return (
    <Link
      href={`/news/${article.slug}` as Route}
      className="group flex h-full flex-col rounded-[1.5rem] border border-border bg-white p-6 shadow-[0_2px_6px_rgb(15_23_42_/_4%),0_16px_40px_rgb(15_23_42_/_6%)] transition-all hover:-translate-y-0.5 hover:border-orange-600/30 hover:shadow-[0_24px_60px_rgb(234_88_12_/_12%)]"
    >
      <div className="flex items-center gap-3">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-orange-600/25 bg-orange-50 text-orange-700">
          <Icon className="size-4" aria-hidden="true" />
        </span>
        <span className="rounded-md bg-slate-100 px-2.5 py-1 text-[10px] font-bold tracking-wide text-slate-600 uppercase">
          {article.kicker}
        </span>
      </div>
      <h3 className="mt-5 text-lg leading-snug font-bold text-foreground group-hover:text-orange-700">
        {article.title}
      </h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
        {article.excerpt}
      </p>
      <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
        <span className="text-xs font-medium text-muted-foreground">{formatDate(article.date)}</span>
        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-orange-700">
          Read Article
          <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}

export function LatestSection() {
  const publication = getArticlesByCategory("publication").slice(0, 1);
  const global = getArticlesByCategory("global").slice(0, 1);
  const research = getArticlesByCategory("research").slice(0, 1);
  const articles = [...publication, ...global, ...research];

  if (articles.length === 0) return null;

  return (
    <section className="bg-white py-16 sm:py-24">
      <Container>
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-orange-600/25 bg-orange-50 px-3 py-1.5 text-[10px] font-bold tracking-[0.18em] text-orange-700 uppercase sm:text-xs">
            <BookOpen className="size-3.5" aria-hidden="true" />
            Knowledge &amp; perspectives
          </span>
          <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-balance text-foreground sm:text-4xl">
            Check Our Latest
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">
            Stay connected with the latest articles, research and insights from the Society.
          </p>
        </Reveal>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {articles.slice(0, 3).map((article, index) => (
            <Reveal key={article.id} delay={index * 0.08}>
              <ArticleCard article={article} />
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.15} className="mt-10 text-center">
          <Link
            href={"/more/news-updates" as Route}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-orange-600 to-orange-500 px-8 text-sm font-bold text-white shadow-[0_10px_30px_rgb(234_88_12_/_30%)] transition-all hover:from-orange-500 hover:to-orange-400"
          >
            View All Articles
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </Reveal>
      </Container>
    </section>
  );
}
