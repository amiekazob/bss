import Link from "next/link";
import type { Route } from "next";
import { ArrowRight, Newspaper } from "lucide-react";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { Container } from "@/components/site/container";
import { PageHeader } from "@/components/site/page-header";
import { Reveal } from "@/components/site/reveal";
import { getArticlesByCategory } from "@/content/articles";
import { getProgrammePage } from "@/content/programmes";
import { getStructuredParams, structuredSections } from "@/content/structured-sections";
import { formatDate } from "@/lib/format";

export type SectionRoot = "research" | "education" | "industry";

const updatesConfig: Record<
  SectionRoot,
  { slug: string; title: string; description: string }
> = {
  research: {
    slug: "research-updates",
    title: "Research Updates",
    description: "Announcements, milestones and highlights from BSS research activity.",
  },
  education: {
    slug: "education-and-training-updates",
    title: "Education & Training Updates",
    description: "Announcements from BSS education, training and professional development activity.",
  },
  industry: {
    slug: "industry-updates",
    title: "Industry Updates",
    description: "Sector developments, partnership news and announcements from the industry programme.",
  },
};

export function SectionIndex({ root }: { root: SectionRoot }) {
  const section = structuredSections[root];
  const updates = updatesConfig[root];
  const programmes = getStructuredParams(root)
    .map(({ slug }) => getProgrammePage(slug))
    .filter(
      (programme): programme is NonNullable<typeof programme> =>
        programme !== undefined && programme.slug !== updates.slug,
    );
  const articles = getArticlesByCategory(root);
  const [featured] = articles;

  return (
    <>
      <PageHeader eyebrow={section.title} title={section.title} description={section.description} />
      <section className="bg-white py-14 sm:py-16">
        <Container>
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: section.title }]} />
          {featured ? (
            <Reveal className="mt-8">
              <Link
                href={`/news/${featured.slug}` as Route}
                className="group bss-glass flex flex-col gap-4 rounded-[1.5rem] p-6 transition-all hover:-translate-y-0.5 hover:border-orange-300/40 sm:flex-row sm:items-center sm:p-8"
              >
                <div className="min-w-0 flex-1">
                  <span className="inline-flex w-fit items-center gap-1.5 rounded-md border border-orange-300/30 bg-orange-50 px-2.5 py-1 text-xs font-bold tracking-wide text-orange-700 uppercase">
                    <Newspaper className="size-3.5" aria-hidden="true" />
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
                <span className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-orange-700">
                  Read update
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </Link>
            </Reveal>
          ) : null}
          <div className="mt-10">
            <Reveal>
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <p className="text-xs font-bold tracking-[0.18em] text-orange-700 uppercase">
                    Programme areas
                  </p>
                  <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-foreground">
                    Explore the section
                  </h2>
                </div>
                <Link
                  href={`/${root}/${updates.slug}` as Route}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-orange-700 hover:text-orange-600"
                >
                  {updates.title}
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {programmes.map((programme, index) => (
                <Reveal key={programme.id} delay={(index % 3) * 0.05}>
                  <Link
                    href={`/${root}/${programme.slug}` as Route}
                    className="group bss-glass flex h-full flex-col rounded-[1.25rem] p-6 transition-all hover:-translate-y-0.5 hover:border-orange-300/40"
                  >
                    <h3 className="text-base leading-snug font-bold text-foreground">
                      {programme.title}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                      {programme.tagline}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-orange-700">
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
