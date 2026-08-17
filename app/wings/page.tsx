import type { Metadata } from "next";
import Link from "next/link";
import type { Route } from "next";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { Container } from "@/components/site/container";
import { PageHeader } from "@/components/site/page-header";
import { Reveal } from "@/components/site/reveal";
import { WingIcon } from "@/components/site/wing-icon";
import { getDivisionHref, getWingHref } from "@/content/wings";
import { getAllWings } from "@/lib/content";

export const metadata: Metadata = {
  title: "Wings & Divisions",
  description:
    "Explore the five wings and twenty specialist divisions that structure the work of the Bangladesh Semiconductor Society.",
  alternates: { canonical: "/wings" },
};

export default async function WingsPage() {
  const wings = await getAllWings();

  return (
    <>
      <PageHeader
        eyebrow="Organisational structure"
        title="Wings & Divisions"
        description="Bangladesh Semiconductor Society is organised into five strategic Wings, each comprising specialised Divisions dedicated to advancing specific areas of semiconductor science, technology, education, industry, policy, and ecosystem development."
      />
      <section className="relative overflow-hidden bg-background py-16 sm:py-20 dark:bg-[#0d0315]">
        <div aria-hidden="true" className="bss-glow-blue pointer-events-none absolute bottom-[-14rem] left-1/2 size-[34rem] -translate-x-1/2 blur-3xl" />
        <Container className="relative">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Wings & Divisions" }]} />
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {wings.map((wing, index) => (
              <Reveal key={wing.id} delay={(index % 2) * 0.08}>
                <article className="group bss-glass flex h-full flex-col rounded-[1.5rem] p-6 transition-all hover:-translate-y-0.5 hover:border-violet-300/25 sm:p-7">
                  <div className="flex items-start justify-between gap-3">
                    <span className="flex size-11 items-center justify-center rounded-xl border border-violet-300/30 bg-violet-50 text-violet-700 dark:border-violet-300/20 dark:bg-violet-400/10 dark:text-violet-200">
                      <WingIcon wingId={wing.id} className="size-5" />
                    </span>
                    <span className="rounded-md border border-border px-2.5 py-1 text-[10px] font-semibold tracking-wide text-muted-foreground uppercase dark:border-white/8 dark:text-slate-500">
                      {wing.divisions.length} divisions
                    </span>
                  </div>
                  <h2 className="mt-5 text-xl leading-snug font-bold text-foreground dark:text-slate-100">
                    <Link
                      href={getWingHref(wing.id) as Route}
                      className="transition-colors hover:text-violet-700 dark:hover:text-violet-300"
                    >
                      {wing.title}
                    </Link>
                  </h2>
                  <p className="mt-1 text-[10px] font-medium tracking-[0.14em] text-violet-700/80 uppercase dark:text-violet-300/70">
                    {wing.deanTitle}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground dark:text-slate-500">
                    {wing.description}
                  </p>
                  <ul className="mt-5 grid flex-1 content-start gap-1 border-t border-border pt-4 sm:grid-cols-2 dark:border-white/8">
                    {wing.divisions.map((division) => (
                      <li key={division.id}>
                        <Link
                          href={getDivisionHref(wing.id, division.id) as Route}
                          className="block rounded-md px-2 py-1.5 text-xs leading-snug text-muted-foreground transition-colors hover:bg-muted hover:text-foreground dark:hover:bg-white/8 dark:hover:text-slate-200"
                        >
                          {division.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={getWingHref(wing.id) as Route}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-violet-700 transition-colors hover:text-violet-600 dark:text-violet-300 dark:hover:text-violet-200"
                  >
                    Explore wing
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
