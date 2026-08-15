import type { Metadata } from "next";
import Link from "next/link";
import type { Route } from "next";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { Container } from "@/components/site/container";
import { PageHeader } from "@/components/site/page-header";
import { Reveal } from "@/components/site/reveal";
import { WingIcon } from "@/components/site/wing-icon";
import { getDivisionHref, getWingHref, wings } from "@/content/wings";
import { getWingById } from "@/lib/content";
import { siteConfig } from "@/lib/site";

export function generateStaticParams() {
  return wings.map((wing) => ({ wingId: wing.id }));
}

export async function generateMetadata({
  params,
}: PageProps<"/wings/[wingId]">): Promise<Metadata> {
  const { wingId } = await params;
  const wing = await getWingById(wingId);
  if (!wing) return {};

  return {
    title: wing.title,
    description: wing.description,
    alternates: { canonical: getWingHref(wing.id) },
    openGraph: {
      title: `${wing.title} | ${siteConfig.name}`,
      description: wing.description,
      url: getWingHref(wing.id),
    },
  };
}

export default async function WingPage({ params }: PageProps<"/wings/[wingId]">) {
  const { wingId } = await params;
  const wing = await getWingById(wingId);
  if (!wing) notFound();

  return (
    <>
      <PageHeader
        eyebrow={wing.deanTitle}
        title={wing.title}
        description={wing.description}
      />
      <section className="relative overflow-hidden bg-background py-14 sm:py-16 dark:bg-[#0d0315]">
        <div aria-hidden="true" className="bss-glow-violet pointer-events-none absolute bottom-[-16rem] left-1/2 size-[34rem] -translate-x-1/2 blur-3xl" />
        <Container className="relative">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Wings & Divisions", href: "/wings" },
              { label: wing.title },
            ]}
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {wing.divisions.map((division, index) => (
              <Reveal key={division.id} delay={(index % 3) * 0.06}>
                <Link
                  href={getDivisionHref(wing.id, division.id) as Route}
                  className="group bss-glass flex h-full min-h-[13rem] flex-col rounded-[1.25rem] p-6 transition-all hover:-translate-y-0.5 hover:border-violet-300/25"
                >
                  <span className="flex size-10 items-center justify-center rounded-xl border border-blue-300/30 bg-blue-50 text-blue-700 dark:border-blue-300/15 dark:bg-blue-400/8 dark:text-blue-200">
                    <WingIcon wingId={wing.id} className="size-5" />
                  </span>
                  <h2 className="mt-5 text-base leading-snug font-bold text-foreground dark:text-slate-100">
                    {division.title}
                  </h2>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground dark:text-slate-500">
                    {division.description}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-violet-700 dark:text-violet-300">
                    View division
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
