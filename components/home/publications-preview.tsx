import Link from "next/link";
import type { Route } from "next";
import { ArrowRight, FileText } from "lucide-react";
import { Container } from "@/components/site/container";
import { Reveal } from "@/components/site/reveal";
import { SectionHeader } from "@/components/site/section-header";
import { getLatestPublications } from "@/lib/content";
import { formatDate } from "@/lib/format";

export async function PublicationsPreview() {
  const publications = await getLatestPublications();
  if (publications.length === 0) return null;

  return (
    <section className="border-y border-border bg-background py-20 text-foreground sm:py-24 lg:py-32 dark:border-white/6 dark:bg-[#0d0315] dark:text-white">
      <Container>
        <Reveal>
          <SectionHeader
            eyebrow="Publications"
            title="Latest publications"
            description="Journals, reports, papers and educational resources from the society."
            action={
              <Link
                href={"/publications" as Route}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-violet-300 hover:text-violet-200"
              >
                All publications
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            }
          />
        </Reveal>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {publications.map((publication, index) => (
            <Reveal key={publication.id} delay={index * 0.08}>
              <Link
                href={publication.href as Route}
                className="group bss-glass flex h-full flex-col rounded-[1.5rem] p-6 transition-all hover:-translate-y-0.5 hover:border-violet-300/25"
              >
                <span className="inline-flex w-fit items-center gap-1.5 rounded-md border border-violet-300/15 bg-violet-400/8 px-2.5 py-1 text-xs font-bold tracking-wide text-violet-200 uppercase">
                  <FileText className="size-3" aria-hidden="true" />
                  {publication.type.replace(/-/g, " ")}
                </span>
                <h3 className="mt-3 text-lg leading-snug font-bold text-foreground dark:text-slate-100">
                  {publication.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground dark:text-slate-500">
                  {publication.excerpt}
                </p>
                {publication.publishedAt ? (
                  <span className="mt-4 text-xs font-medium text-muted-foreground dark:text-slate-600">
                    {formatDate(publication.publishedAt)}
                  </span>
                ) : null}
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
