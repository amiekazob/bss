import Link from "next/link";
import type { Route } from "next";
import {
  ArrowRight,
  BookOpen,
  FlaskConical,
  GraduationCap,
  Lightbulb,
  Scale,
} from "lucide-react";
import { Container } from "@/components/site/container";
import { Reveal } from "@/components/site/reveal";
import { SectionHeader } from "@/components/site/section-header";
import { getWingHref } from "@/content/wings";
import type { Wing } from "@/content/schema";
import { cn } from "@/lib/utils";

const wingIcons = {
  "research-technology": FlaskConical,
  "education-workforce-professional-development": GraduationCap,
  "industry-innovation-commercialization": Lightbulb,
  "policy-standards-international-affairs": Scale,
  "knowledge-events-ecosystem": BookOpen,
} as const;

function WingIcon({ wingId }: { wingId: string }) {
  const Icon = wingIcons[wingId as keyof typeof wingIcons] ?? FlaskConical;
  return <Icon className="size-5" aria-hidden="true" />;
}

export function WingsGrid({ wings }: { wings: Wing[] }) {
  return (
    <section className="relative overflow-hidden border-y border-border bg-muted/30 py-20 text-foreground sm:py-24 lg:py-32 dark:border-white/6 dark:bg-[#100319] dark:text-white">
      <div aria-hidden="true" className="bss-grid-bg pointer-events-none absolute inset-0 opacity-25" />
      <Container className="relative">
        <Reveal>
          <SectionHeader
            centered
            eyebrow="Organisational structure"
            title="Wings & Divisions"
            description="Five connected wings carry the society's work from advanced research and education to policy, events and industry."
            action={
              <Link
                href={"/wings" as Route}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-violet-300 transition-colors hover:text-violet-200"
              >
                View all wings
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            }
          />
        </Reveal>
        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {wings.map((wing, index) => (
            <Reveal
              key={wing.id}
              delay={(index % 3) * 0.08}
              className={cn(index === 0 && "lg:col-span-2", index === 4 && "lg:col-span-2")}
            >
              <Link
                href={getWingHref(wing.id) as Route}
                className="group relative flex h-full min-h-[15rem] flex-col overflow-hidden rounded-[1.5rem] border border-border bg-card p-6 shadow-[inset_0_1px_0_rgb(255_255_255_/_6%)] transition-all hover:-translate-y-0.5 hover:border-violet-300/30 hover:shadow-[0_20px_70px_rgb(68_15_104_/_20%)] dark:border-white/9 dark:bg-[#180621]"
              >
                <div aria-hidden="true" className="absolute -right-20 -top-24 size-64 rounded-full bg-violet-500/10 blur-3xl transition-opacity group-hover:bg-violet-500/20" />
                <div className="flex items-start justify-between gap-3">
                  <span className="relative flex size-11 items-center justify-center rounded-xl border border-violet-300/30 bg-violet-50 text-violet-700 dark:border-violet-300/20 dark:bg-violet-400/10 dark:text-violet-200">
                    <WingIcon wingId={wing.id} />
                  </span>
                  <span className="relative rounded-md border border-border px-2.5 py-1 text-[10px] font-semibold tracking-wide text-slate-500 uppercase dark:border-white/8">
                    {wing.divisions.length} divisions
                  </span>
                </div>
                <h3 className="relative mt-5 text-lg leading-snug font-bold text-foreground dark:text-slate-100">
                  {wing.title}
                </h3>
                <p className="relative mt-1 text-[10px] font-medium tracking-[0.14em] text-violet-300/70 uppercase">
                  {wing.deanTitle}
                </p>
                <p className="relative mt-3 flex-1 text-sm leading-relaxed text-muted-foreground dark:text-slate-500">
                  {wing.description}
                </p>
                <span className="relative mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-violet-700 dark:text-violet-300">
                  Explore wing
                  <ArrowRight
                    className="size-4 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
