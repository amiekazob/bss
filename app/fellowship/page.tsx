import type { Metadata } from "next";
import Link from "next/link";
import type { Route } from "next";
import { ArrowRight, BadgeCheck } from "lucide-react";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { Container } from "@/components/site/container";
import { FellowshipDocument } from "@/components/site/fellowship-document";
import { PageHeader } from "@/components/site/page-header";
import { Reveal } from "@/components/site/reveal";
import { Button } from "@/components/ui/button";
import { getAllFellowshipTypes } from "@/lib/content";

export const metadata: Metadata = {
  title: "Fellowship",
  description:
    "Professional recognition and affiliation for those advancing semiconductor science, technology and industry in Bangladesh.",
  alternates: { canonical: "/fellowship" },
};

export default async function FellowshipPage() {
  const types = await getAllFellowshipTypes();
  const [overview, ...categories] = types;

  return (
    <>
      <PageHeader
        eyebrow="Fellowship & Professional Recognition"
        title="Fellowship"
        description={overview.description}
      />
      <section className="bg-white py-14 sm:py-16">
        <Container>
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Fellowship" }]} />
          <FellowshipDocument type={overview} />
          <Reveal delay={0.1}>
            <div className="bss-glass mt-10 flex flex-col items-center gap-5 rounded-[1.5rem] p-8 text-center sm:p-10">
              <div>
                <h2 className="text-xl font-extrabold tracking-tight text-foreground">
                  Join the BSS Fellowship
                </h2>
                <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">
                  Start a conversation with BSS about the Fellowship application process and the
                  supporting information required for your application.
                </p>
              </div>
              <Button
                render={<Link href={"/contact" as Route} />}
                className="h-11 rounded-lg bg-orange-500 px-5 text-white hover:bg-orange-400"
              >
                {overview.actionLabel}
                <ArrowRight data-icon="inline-end" className="size-4" aria-hidden="true" />
              </Button>
            </div>
          </Reveal>
          <div className="mt-16">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs font-bold tracking-[0.18em] text-orange-700 uppercase">
                  Fellowship pathways
                </p>
                <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-foreground">
                  Explore fellowship types
                </h2>
              </div>
              <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
                Select the pathway that best reflects your contribution, experience and role in the
                semiconductor ecosystem.
              </p>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((type, index) => (
              <Reveal key={type.id} delay={(index % 3) * 0.05}>
                <Link
                  href={`/fellowship/${type.slug}` as Route}
                  className="group bss-glass flex h-full flex-col rounded-[1.25rem] p-6 transition-all hover:-translate-y-0.5 hover:border-orange-300/40"
                >
                  <span className="flex size-10 items-center justify-center rounded-xl border border-orange-300/30 bg-orange-50 text-orange-700">
                    <BadgeCheck className="size-5" aria-hidden="true" />
                  </span>
                  <h2 className="mt-4 text-base leading-snug font-bold text-foreground">
                    {type.title}
                  </h2>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {type.description}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-orange-700">
                    Learn more
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </Link>
              </Reveal>
            ))}
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
