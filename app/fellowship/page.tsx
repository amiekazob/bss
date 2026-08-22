import type { Metadata } from "next";
import Link from "next/link";
import type { Route } from "next";
import { ArrowRight, BadgeCheck } from "lucide-react";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { Container } from "@/components/site/container";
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
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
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
          <Reveal delay={0.1}>
            <div className="bss-glass mt-10 flex flex-col items-center gap-5 rounded-[1.5rem] p-8 text-center sm:p-10">
              <div>
                <h2 className="text-xl font-extrabold tracking-tight text-foreground">
                  Become part of the community
                </h2>
                <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">
                  Connect with a growing community of students, researchers, engineers, educators,
                  professionals, and innovators working toward a stronger semiconductor ecosystem in
                  Bangladesh.
                </p>
              </div>
              <Button
                render={<Link href={"/contact" as Route} />}
                className="h-11 rounded-lg bg-orange-500 px-5 text-white hover:bg-orange-400"
              >
                Contact BSS about Fellowship
                <ArrowRight data-icon="inline-end" className="size-4" aria-hidden="true" />
              </Button>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
