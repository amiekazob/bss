import Link from "next/link";
import type { Route } from "next";
import { ArrowRight, BookOpen } from "lucide-react";
import { homeContent } from "@/content/home";
import { getArticlesByCategory } from "@/content/articles";
import { formatDate } from "@/lib/format";
import { Container } from "@/components/site/container";
import { Reveal } from "@/components/site/reveal";
import { SectionHeader } from "@/components/site/section-header";

export function PublicationsSection() {
  const articles = getArticlesByCategory("publication").slice(0, 3);

  if (articles.length === 0) return null;

  return (
    <section className="border-t border-border bg-white py-16 sm:py-20">
      <Container>
        <Reveal>
          <SectionHeader
            eyebrow="Publications & Knowledge"
            title="Publications and Knowledge"
            description={homeContent.publications.tagline}
            action={
              <Link
                href={"/publications" as Route}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-violet-700 hover:text-violet-600"
              >
                All Publications
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            }
          />
        </Reveal>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {articles.map((article, index) => (
            <Reveal key={article.id} delay={index * 0.07}>
              <Link
                href={`/news/${article.slug}` as Route}
                className="group bss-glass flex h-full flex-col rounded-[1.5rem] p-6 transition-all hover:-translate-y-0.5 hover:border-violet-300/40"
              >
                <span className="inline-flex w-fit items-center gap-1.5 rounded-md border border-violet-300/30 bg-violet-50 px-2.5 py-1 text-xs font-bold tracking-wide text-violet-700 uppercase">
                  <BookOpen className="size-3.5" aria-hidden="true" />
                  {article.kicker}
                </span>
                <h3 className="mt-4 text-lg leading-snug font-bold text-foreground">
                  {article.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {article.excerpt}
                </p>
                <span className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
                  <span>{formatDate(article.date)}</span>
                  <span className="inline-flex items-center gap-1.5 font-semibold text-violet-700">
                    Read Article
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
