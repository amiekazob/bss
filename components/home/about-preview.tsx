import Link from "next/link";
import type { Route } from "next";
import { ArrowRight, Compass, Sparkles, Users } from "lucide-react";
import { Container } from "@/components/site/container";
import { Reveal } from "@/components/site/reveal";
import { SectionHeader } from "@/components/site/section-header";

const pillars = [
  {
    icon: Compass,
    title: "Research & Technology",
    description:
      "Frontier semiconductor research, IC design, EDA, fabrication and advanced technologies.",
    href: "/research",
  },
  {
    icon: Sparkles,
    title: "Education & Workforce",
    description:
      "Education, training, certification and professional development for the semiconductor workforce.",
    href: "/education",
  },
  {
    icon: Users,
    title: "Industry & Ecosystem",
    description:
      "Industry engagement, entrepreneurship, investment and technology commercialization.",
    href: "/industry",
  },
] as const;

export function AboutPreview() {
  return (
    <section className="relative overflow-hidden border-t border-border bg-background py-20 text-foreground sm:py-24 lg:py-32 dark:border-white/6 dark:bg-[#0d0315] dark:text-white">
      <div aria-hidden="true" className="bss-glow-blue pointer-events-none absolute -left-64 top-1/3 size-[34rem] blur-3xl" />
      <Container className="relative">
        <Reveal>
          <SectionHeader
            centered
            eyebrow="About BSS"
            title="A national platform for the semiconductor ecosystem"
            description="The Bangladesh Semiconductor Society unites researchers, educators, engineers, entrepreneurs and policy makers to build a thriving semiconductor nation, from research and talent to industry and investment."
            action={
              <Link
                href={"/about" as Route}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-violet-300 transition-colors hover:text-violet-200"
              >
                Learn more about BSS
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            }
          />
        </Reveal>
        <div className="mt-12 grid gap-4 md:grid-cols-[1.25fr_0.75fr]">
          <Reveal>
            <Link
              href={pillars[0].href as Route}
              className="group relative flex min-h-[18rem] h-full flex-col justify-end overflow-hidden rounded-[1.5rem] border border-border bg-card p-7 shadow-[inset_0_1px_0_rgb(255_255_255_/_8%)] transition-colors hover:border-violet-300/30 dark:border-white/10 dark:bg-[#180621]"
            >
              <div aria-hidden="true" className="bss-glow-violet absolute -right-20 -top-24 size-72 opacity-70 blur-2xl transition-opacity group-hover:opacity-100" />
              <span className="relative flex size-11 items-center justify-center rounded-xl border border-violet-300/30 bg-violet-50 text-violet-700 dark:border-violet-300/20 dark:bg-violet-400/10 dark:text-violet-200">
                <Compass className="size-5" aria-hidden="true" />
              </span>
                <h3 className="relative mt-8 max-w-md text-2xl font-bold tracking-tight text-foreground dark:text-slate-100">{pillars[0].title}</h3>
              <p className="relative mt-2 max-w-lg text-sm leading-relaxed text-muted-foreground dark:text-slate-400">{pillars[0].description}</p>
              <span className="relative mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-violet-700 dark:text-violet-300">
                Explore
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </span>
            </Link>
          </Reveal>
          <div className="grid gap-4">
            {pillars.slice(1).map((pillar, index) => (
              <Reveal key={pillar.title} delay={0.08 * index}>
                <Link
                  href={pillar.href as Route}
                  className="group bss-glass flex h-full min-h-[8.5rem] flex-col justify-between rounded-[1.5rem] p-6 transition-colors hover:border-violet-300/25"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="flex size-10 items-center justify-center rounded-xl border border-blue-300/30 bg-blue-50 text-blue-700 dark:border-blue-300/15 dark:bg-blue-400/8 dark:text-blue-200">
                      <pillar.icon className="size-5" aria-hidden="true" />
                    </span>
                    <ArrowRight className="size-4 text-slate-600 transition-all group-hover:translate-x-1 group-hover:text-violet-300" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="mt-5 text-lg font-bold tracking-tight text-foreground dark:text-slate-100">{pillar.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground dark:text-slate-500">{pillar.description}</p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
