import Link from "next/link";
import type { Route } from "next";
import { ArrowRight, Globe2 } from "lucide-react";
import { homeContent } from "@/content/home";
import { getArticlesByCategory } from "@/content/articles";
import { Container } from "@/components/site/container";
import { Reveal } from "@/components/site/reveal";
import { SectionHeader } from "@/components/site/section-header";

export function GlobalEngagementSection() {
  const [featured] = getArticlesByCategory("global");

  if (!featured) return null;

  return (
    <section className="border-t border-border bg-white py-16 sm:py-20">
      <Container>
        <Reveal>
          <SectionHeader
            eyebrow="Global Engagement"
            title="Global Engagement"
            description={homeContent.global.tagline}
          />
        </Reveal>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          <Reveal>
            <Link
              href={`/news/${featured.slug}` as Route}
              className="group bss-glass flex h-full flex-col rounded-[1.5rem] p-6 transition-all hover:-translate-y-0.5 hover:border-violet-300/40 sm:p-8"
            >
              <span className="inline-flex w-fit items-center gap-1.5 rounded-md border border-violet-300/30 bg-violet-50 px-2.5 py-1 text-xs font-bold tracking-wide text-violet-700 uppercase">
                <Globe2 className="size-3.5" aria-hidden="true" />
                {featured.kicker}
              </span>
              <h3 className="mt-4 text-xl leading-snug font-bold text-foreground">
                {featured.title}
              </h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                {featured.excerpt}
              </p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-violet-700">
                Explore More
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </span>
            </Link>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="bss-glass h-full rounded-[1.5rem] p-6 sm:p-8">
              <h3 className="text-lg font-bold text-foreground">Our international vision</h3>
              <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {[
                  "Knowledge exchange",
                  "Technical collaboration",
                  "Research cooperation",
                  "Professional networking",
                  "Academic engagement",
                  "Capacity development",
                ].map((item) => (
                  <li
                    key={item}
                    className="rounded-lg border border-border bg-slate-50/60 px-3.5 py-2.5 text-sm font-medium text-slate-700"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
