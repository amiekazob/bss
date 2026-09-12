import Link from "next/link";
import type { Route } from "next";
import Image from "next/image";
import { ArrowRight, Newspaper } from "lucide-react";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { Container } from "@/components/site/container";
import { PageHeader } from "@/components/site/page-header";
import { Reveal } from "@/components/site/reveal";
import { getArticlesByCategory } from "@/content/articles";
import { structuredSections } from "@/content/structured-sections";
import { formatDate } from "@/lib/format";
import type { SectionRoot } from "@/components/site/section-index";

const updatesConfig: Record<SectionRoot, { title: string; description: string }> = {
  research: {
    title: "Research Updates",
    description: "Announcements, milestones and highlights from research activity across the Bangladesh Semiconductor Society.",
  },
  education: {
    title: "Education & Training Updates",
    description: "Announcements from BSS education, training and professional development programmes.",
  },
  industry: {
    title: "Industry Updates",
    description: "Sector developments, partnership news and announcements from the industry and ecosystem programme.",
  },
};

export function UpdatesListing({ root }: { root: SectionRoot }) {
  const config = updatesConfig[root];
  const section = structuredSections[root];
  const articles = getArticlesByCategory(root);

  return (
    <>
      <PageHeader
        eyebrow={config.title}
        title={config.title}
        description={config.description}
      />
      <section className="bg-white py-14 sm:py-16">
        <Container>
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: section.title, href: `/${root}` },
              { label: config.title },
            ]}
          />
          {articles.length === 0 ? (
            <div className="bss-glass mt-8 rounded-[1.5rem] p-12 text-center">
              <Newspaper className="mx-auto size-8 text-muted-foreground" aria-hidden="true" />
              <p className="mt-3 text-sm font-semibold text-foreground">
                No updates published yet
              </p>
              <p className="mx-auto mt-1 max-w-sm text-sm text-muted-foreground">
                New announcements will appear here as the society publishes them.
              </p>
            </div>
          ) : (
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {articles.map((article, index) => (
                <li key={article.id}>
                  <Reveal delay={(index % 3) * 0.05}>
                    <Link
                      href={`/news/${article.slug}` as Route}
                      className="group bss-glass flex h-full flex-col rounded-[1.25rem] p-6 transition-all hover:-translate-y-0.5 hover:border-orange-300/40"
                    >
                      <div className="relative h-40 overflow-hidden rounded-xl border border-border">
                        <Image
                          src={article.image}
                          alt={article.imageAlt}
                          fill
                          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                      <span className="mt-4 inline-flex w-fit items-center gap-1.5 rounded-md border border-orange-300/30 bg-orange-50 px-2.5 py-1 text-xs font-bold tracking-wide text-orange-700 uppercase">
                        {article.kicker}
                      </span>
                      <h2 className="mt-3 text-base leading-snug font-bold text-foreground">
                        {article.title}
                      </h2>
                      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                        {article.excerpt}
                      </p>
                      <span className="mt-4 flex items-center justify-between text-xs font-medium text-muted-foreground">
                        <span>{formatDate(article.date)}</span>
                        <span className="inline-flex items-center gap-1.5 font-semibold text-orange-700">
                          Read
                          <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                        </span>
                      </span>
                    </Link>
                  </Reveal>
                </li>
              ))}
            </ul>
          )}
        </Container>
      </section>
    </>
  );
}
