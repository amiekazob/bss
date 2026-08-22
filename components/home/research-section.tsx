import Link from "next/link";
import type { Route } from "next";
import { ArrowRight, FlaskConical } from "lucide-react";
import { homeContent } from "@/content/home";
import { getArticleBySlug } from "@/lib/content";
import { formatDate } from "@/lib/format";
import { Container } from "@/components/site/container";
import { Reveal } from "@/components/site/reveal";
import { SectionHeader } from "@/components/site/section-header";

const programmes = [
  { title: "Research Updates", href: "/research/research-updates", description: "Announcements, milestones and highlights from BSS research activity." },
  { title: "Research Areas", href: "/research/research-areas", description: "Research across the semiconductor value chain, from materials and devices to systems." },
  { title: "Research Programs", href: "/research/research-programs", description: "Structured, collaborative programs that connect inquiry with industry needs." },
] as const;

export async function ResearchSection() {
  const featured = await getArticleBySlug("semiconductor-packaging-testing-reliability-bangladesh");

  return (
    <section className="border-t border-border bg-white py-16 sm:py-20">
      <Container>
        <Reveal>
          <SectionHeader
            eyebrow="Research & Innovation"
            title="Research and Innovation"
            description={homeContent.research.tagline}
            action={
              <Link
                href={"/research" as Route}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-orange-700 hover:text-orange-600"
              >
                Explore Research &amp; Innovation
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            }
          />
        </Reveal>
        <div className="mt-10 grid gap-4 lg:grid-cols-[1.5fr_1fr]">
          {featured ? (
            <Reveal>
              <Link
                href={`/news/${featured.slug}` as Route}
                className="group bss-glass flex h-full flex-col rounded-[1.5rem] p-6 transition-all hover:-translate-y-0.5 hover:border-orange-300/40 sm:p-8"
              >
                <span className="inline-flex w-fit items-center gap-1.5 rounded-md border border-orange-300/30 bg-orange-50 px-2.5 py-1 text-xs font-bold tracking-wide text-orange-700 uppercase">
                  <FlaskConical className="size-3.5" aria-hidden="true" />
                  {featured.kicker}
                </span>
                <h3 className="mt-4 text-xl leading-snug font-bold text-foreground">
                  {featured.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {featured.excerpt}
                </p>
                <span className="mt-5 flex items-center justify-between text-xs text-muted-foreground">
                  <span>{formatDate(featured.date)}</span>
                  <span className="inline-flex items-center gap-1.5 font-semibold text-orange-700">
                    Read More
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </span>
              </Link>
            </Reveal>
          ) : null}
          <div className="grid gap-4">
            {programmes.map((programme, index) => (
              <Reveal key={programme.href} delay={(index + (featured ? 1 : 0)) * 0.05}>
                <Link
                  href={programme.href as Route}
                  className="group bss-glass flex h-full flex-col justify-between rounded-[1.25rem] p-6 transition-all hover:-translate-y-0.5 hover:border-orange-300/40"
                >
                  <div>
                    <h3 className="text-base font-bold text-foreground">{programme.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {programme.description}
                    </p>
                  </div>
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
  );
}
