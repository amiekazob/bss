import type { Metadata } from "next";
import Link from "next/link";
import type { Route } from "next";
import { ArrowRight, BadgeCheck } from "lucide-react";
import { Container } from "@/components/site/container";
import { FellowshipDocument } from "@/components/site/fellowship-document";
import { ProfessionalFellowshipHero } from "@/components/site/professional-fellowship-hero";
import { Reveal } from "@/components/site/reveal";
import { getAllFellowshipTypes } from "@/lib/content";
import { withSeoMetadata } from "@/lib/seo";

export const metadata: Metadata = withSeoMetadata({
  title: "Fellowship",
  description:
    "Professional recognition and affiliation for those advancing semiconductor science, technology and industry in Bangladesh.",
  alternates: { canonical: "/fellowship" },
});

export default async function FellowshipPage() {
  const types = await getAllFellowshipTypes();
  const [overview, ...categories] = types;

  return (
    <>
      <ProfessionalFellowshipHero
        title="Fellowship"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Fellowship" }]}
      />
      <section className="bg-white pb-8 pt-3 sm:pb-10 sm:pt-4">
        <Container>
          <div className="mx-auto max-w-3xl">
            <FellowshipDocument type={overview} />
          </div>
          <div className="mt-10">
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
