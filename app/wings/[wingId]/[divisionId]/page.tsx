import type { Metadata } from "next";
import Link from "next/link";
import type { Route } from "next";
import { notFound } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { Container } from "@/components/site/container";
import { PageHeader } from "@/components/site/page-header";
import { Reveal } from "@/components/site/reveal";
import { getDivisionHref, getWingHref, wings } from "@/content/wings";
import { getDivisionById, getWingById } from "@/lib/content";
import { siteConfig } from "@/lib/site";

export function generateStaticParams() {
  return wings.flatMap((wing) =>
    wing.divisions.map((division) => ({
      wingId: wing.id,
      divisionId: division.id,
    })),
  );
}

export async function generateMetadata({
  params,
}: PageProps<"/wings/[wingId]/[divisionId]">): Promise<Metadata> {
  const { wingId, divisionId } = await params;
  const division = await getDivisionById(wingId, divisionId);
  if (!division) return {};

  return {
    title: division.title,
    description: division.description,
    alternates: { canonical: getDivisionHref(wingId, divisionId) },
    openGraph: {
      title: `${division.title} | ${siteConfig.name}`,
      description: division.description,
      url: getDivisionHref(wingId, divisionId),
    },
  };
}

export default async function DivisionPage({
  params,
}: PageProps<"/wings/[wingId]/[divisionId]">) {
  const { wingId, divisionId } = await params;
  const [wing, division] = await Promise.all([
    getWingById(wingId),
    getDivisionById(wingId, divisionId),
  ]);
  if (!wing || !division) notFound();

  return (
    <>
      <PageHeader eyebrow={wing.title} title={division.title} description={division.description} />
      <section className="relative overflow-hidden bg-background py-14 sm:py-16 dark:bg-[#0d0315]">
        <div aria-hidden="true" className="bss-glow-blue pointer-events-none absolute bottom-[-16rem] left-1/2 size-[32rem] -translate-x-1/2 blur-3xl" />
        <Container className="relative">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Wings & Divisions", href: "/wings" },
              { label: wing.title, href: getWingHref(wing.id) },
              { label: division.title },
            ]}
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-[1.6fr_1fr]">
            <Reveal>
              <article className="bss-glass rounded-[1.5rem] p-6 sm:p-8">
                <h2 className="text-lg font-bold text-foreground dark:text-slate-100">Focus areas</h2>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {division.focusAreas.map((area) => (
                    <li
                      key={area}
                      className="flex items-start gap-2.5 rounded-xl border border-border bg-muted/40 p-4 text-sm font-medium text-foreground dark:border-white/8 dark:bg-white/[0.025] dark:text-slate-200"
                    >
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-violet-600 dark:text-violet-300" aria-hidden="true" />
                      {area}
                    </li>
                  ))}
                </ul>
                <div className="mt-6 border-t border-border pt-6 dark:border-white/8">
                  <h2 className="text-lg font-bold text-foreground dark:text-slate-100">About this division</h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground dark:text-slate-400">
                    {division.description}
                  </p>
                </div>
              </article>
            </Reveal>
            <Reveal delay={0.08}>
              <aside className="bss-glass flex h-full flex-col rounded-[1.5rem] p-6">
                <p className="text-[10px] font-semibold tracking-[0.16em] text-violet-700/80 uppercase dark:text-violet-300/70">
                  Part of
                </p>
                <h2 className="mt-2 text-lg font-bold text-foreground dark:text-slate-100">{wing.title}</h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground dark:text-slate-500">
                  {wing.description}
                </p>
                <Link
                  href={getWingHref(wing.id) as Route}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-violet-700 transition-colors hover:text-violet-600 dark:text-violet-300 dark:hover:text-violet-200"
                >
                  Explore the wing
                </Link>
              </aside>
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}
