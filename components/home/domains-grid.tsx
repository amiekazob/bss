import Link from "next/link";
import type { Route } from "next";
import {
  ArrowRight,
  BookOpen,
  Building2,
  CalendarDays,
  FlaskConical,
  GraduationCap,
  Users,
} from "lucide-react";
import { Container } from "@/components/site/container";
import { Reveal } from "@/components/site/reveal";
import { SectionHeader } from "@/components/site/section-header";
import { getNavigation } from "@/lib/content";
import type { Section } from "@/content/schema";

const domainIds = [
  "research",
  "education",
  "industry",
  "publications",
  "events",
  "membership",
] as const;

const domainIcons = {
  research: FlaskConical,
  education: GraduationCap,
  industry: Building2,
  publications: BookOpen,
  events: CalendarDays,
  membership: Users,
} as const;

export async function DomainsGrid() {
  const sections = await getNavigation();
  const domains = sections.filter((section) =>
    domainIds.includes(section.id as (typeof domainIds)[number]),
  ) as (Section & { id: (typeof domainIds)[number] })[];

  return (
    <section className="relative overflow-hidden bg-background py-20 text-foreground sm:py-24 lg:py-32 dark:bg-[#0d0315] dark:text-white">
      <div aria-hidden="true" className="bss-glow-violet pointer-events-none absolute bottom-[-16rem] left-1/2 size-[38rem] -translate-x-1/2 blur-3xl" />
      <Container className="relative">
        <Reveal>
          <SectionHeader
            centered
            eyebrow="What we do"
            title="Knowledge areas of the society"
            description="From research and education to industry, publications and events — explore the programmes of the society."
          />
        </Reveal>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {domains.map((domain, index) => {
            const Icon = domainIcons[domain.id];
            return (
              <Reveal key={domain.id} delay={(index % 3) * 0.08}>
                <Link
                  href={domain.href as Route}
                  className="group bss-glass flex h-full items-start gap-4 rounded-[1.25rem] p-5 transition-all hover:-translate-y-0.5 hover:border-violet-300/25"
                >
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-blue-300/30 bg-blue-50 text-blue-700 dark:border-blue-300/15 dark:bg-blue-400/8 dark:text-blue-200">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="flex flex-1 flex-col">
                    <span className="flex items-center justify-between gap-2 font-bold text-foreground dark:text-slate-100">
                      {domain.title}
                      <ArrowRight
                        className="size-4 shrink-0 text-slate-600 transition-transform group-hover:translate-x-1 group-hover:text-violet-300"
                        aria-hidden="true"
                      />
                    </span>
                    <span className="mt-1 text-sm leading-relaxed text-muted-foreground dark:text-slate-500">
                      {domain.description}
                    </span>
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
