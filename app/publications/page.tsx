import type { Metadata } from "next";
import Link from "next/link";
import type { Route } from "next";
import { ArrowRight, BookOpen } from "lucide-react";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { Container } from "@/components/site/container";
import { PageHeader } from "@/components/site/page-header";
import { Reveal } from "@/components/site/reveal";
import { getArticlesByCategory } from "@/content/articles";
import { structuredSlug, structuredSections } from "@/content/structured-sections";
import { getPublishedPublications } from "@/lib/content";
import { formatDate } from "@/lib/format";

export const metadata: Metadata = {
  title: "Publications & Knowledge",
  description: structuredSections.publications.description,
  alternates: { canonical: "/publications" },
};

export default async function PublicationsPage() {
  const section = structuredSections.publications;
  const categories = section.sections.map(([title, items]) => ({
    slug: structuredSlug(title),
    title,
    items,
  }));
  const [featured] = getArticlesByCategory("publication");
  const latest = await getPublishedPublications();

  return (
    <>
      <PageHeader
        eyebrow="Publications & Knowledge"
        title="Publications & Knowledge"
        description={section.description}
      />
      <section className="bg-white py-14 sm:py-16">
        <Container>
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Publications & Knowledge" }]} />
          {featured ? (
            <Reveal className="mt-8">
              <Link
                href={`/news/${featured.slug}` as Route}
                className="group bss-glass flex flex-col gap-4 rounded-[1.5rem] p-6 transition-all hover:-translate-y-0.5 hover:border-violet-300/40 sm:flex-row sm:items-center sm:p-8"
              >
                <div className="min-w-0 flex-1">
                  <span className="inline-flex w-fit items-center gap-1.5 rounded-md border border-violet-300/30 bg-violet-50 px-2.5 py-1 text-xs font-bold tracking-wide text-violet-700 uppercase">
                    <BookOpen className="size-3.5" aria-hidden="true" />
                    {featured.kicker}
                  </span>
                  <h2 className="mt-3 text-xl leading-snug font-bold text-foreground">
                    {featured.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {featured.excerpt}
                  </p>
                  <p className="mt-3 text-xs font-medium text-muted-foreground">
                    {formatDate(featured.date)}
                  </p>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-violet-700">
                  Read Article
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </Link>
            </Reveal>
          ) : null}
          {latest.length > 0 ? (
            <div className="mt-10">
              <Reveal>
                <h2 className="text-2xl font-extrabold tracking-tight text-foreground">
                  Latest publications
                </h2>
              </Reveal>
              <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {latest.map((publication, index) => (
                  <li key={publication.id}>
                    <Reveal delay={(index % 3) * 0.05}>
                      <Link
                        href={publication.href as Route}
                        className="group bss-glass flex h-full flex-col rounded-[1.25rem] p-6 transition-all hover:-translate-y-0.5 hover:border-violet-300/40"
                      >
                        <h3 className="text-base leading-snug font-bold text-foreground">
                          {publication.title}
                        </h3>
                        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                          {publication.excerpt}
                        </p>
                        <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-violet-700">
                          Read
                          <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                        </span>
                      </Link>
                    </Reveal>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
          <div className="mt-10">
            <Reveal>
              <p className="text-xs font-bold tracking-[0.18em] text-violet-700 uppercase">
                Publication streams
              </p>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-foreground">
                Journals, reports and resources
              </h2>
            </Reveal>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {categories.map((category, index) => (
                <Reveal key={category.slug} delay={(index % 3) * 0.05}>
                  <Link
                    href={`/publications/${category.slug}` as Route}
                    className="group bss-glass flex h-full flex-col rounded-[1.25rem] p-6 transition-all hover:-translate-y-0.5 hover:border-violet-300/40"
                  >
                    <h3 className="text-base leading-snug font-bold text-foreground">
                      {category.title}
                    </h3>
                    <ul className="mt-3 flex-1 space-y-1.5">
                      {category.items.slice(0, 3).map((item) => (
                        <li key={item} className="text-sm text-muted-foreground">
                          {item}
                        </li>
                      ))}
                    </ul>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-violet-700">
                      Explore
                      <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                    </span>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
