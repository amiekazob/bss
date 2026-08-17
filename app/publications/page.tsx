import type { Metadata } from "next";
import Link from "next/link";
import type { Route } from "next";
import { BookOpen, FileText } from "lucide-react";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { Container } from "@/components/site/container";
import { PageHeader } from "@/components/site/page-header";
import { Reveal } from "@/components/site/reveal";
import type { Publication, PublicationType } from "@/content/schema";
import { getPublishedPublications } from "@/lib/content";
import { formatDate } from "@/lib/format";
import { StructuredSectionCards } from "@/components/site/structured-section-page";
import { structuredSections } from "@/content/structured-sections";

export const metadata: Metadata = {
  title: "Publications",
  description:
    "Journals, research papers, reports, white papers and educational resources published by the Bangladesh Semiconductor Society.",
  alternates: { canonical: "/publications" },
};

const typeLabels: Record<PublicationType, string> = {
  journal: "BSS Journal",
  "research-paper": "Research Papers",
  "technical-report": "Technical Reports",
  "industry-report": "Industry Reports",
  "policy-paper": "Policy Papers",
  "white-paper": "White Papers",
  newsletter: "Newsletter",
  magazine: "Magazine",
  "conference-proceedings": "Conference Proceedings",
  "educational-resource": "Educational Resources",
};

export default async function PublicationsPage() {
  const publications = await getPublishedPublications();

  const grouped = publications.reduce<Partial<Record<PublicationType, Publication[]>>>(
    (groups, publication) => {
      (groups[publication.type] ??= []).push(publication);
      return groups;
    },
    {},
  );

  return (
    <>
      <PageHeader
        eyebrow="Publications"
        title="Publications & knowledge"
        description={structuredSections.publications.description}
      />
      <section className="relative overflow-hidden bg-background py-14 sm:py-16 dark:bg-[#0d0315]">
        <div aria-hidden="true" className="bss-glow-violet pointer-events-none absolute bottom-[-16rem] left-1/2 size-[34rem] -translate-x-1/2 blur-3xl" />
        <Container className="relative">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Publications" }]} />
          <div className="mt-10">
            <StructuredSectionCards section={structuredSections.publications} />
          </div>
          {publications.length === 0 ? (
            <div className="bss-glass mt-10 rounded-[1.5rem] p-12 text-center">
              <FileText className="mx-auto size-8 text-muted-foreground" aria-hidden="true" />
              <p className="mt-3 text-sm font-semibold text-foreground dark:text-slate-200">
                No publications available yet
              </p>
              <p className="mx-auto mt-1 max-w-sm text-sm text-muted-foreground dark:text-slate-400">
                The first journal issues, reports and resources will appear here after editorial review.
              </p>
            </div>
          ) : (
            <div className="mt-10 space-y-12">
              {(Object.keys(grouped) as PublicationType[]).map((type) => (
                <div key={type}>
                  <div className="flex items-center gap-2.5">
                    <BookOpen className="size-4 text-violet-600 dark:text-violet-300" aria-hidden="true" />
                    <h2 className="text-lg font-bold text-foreground dark:text-slate-100">
                      {typeLabels[type]}
                    </h2>
                  </div>
                  <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {grouped[type]?.map((publication, index) => (
                      <li key={publication.id}>
                        <Reveal delay={(index % 3) * 0.05}>
                          <Link
                            href={publication.href as Route}
                            className="group bss-glass flex h-full flex-col rounded-[1.25rem] p-6 transition-all hover:-translate-y-0.5 hover:border-violet-300/25"
                          >
                            <h3 className="text-base leading-snug font-bold text-foreground dark:text-slate-100">
                              {publication.title}
                            </h3>
                            <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground dark:text-slate-500">
                              {publication.excerpt}
                            </p>
                            <span className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground dark:text-slate-600">
                              <span>{publication.authors.join(", ")}</span>
                              {publication.publishedAt ? (
                                <span className="font-medium">{formatDate(publication.publishedAt)}</span>
                              ) : null}
                            </span>
                          </Link>
                        </Reveal>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}
        </Container>
      </section>
    </>
  );
}
