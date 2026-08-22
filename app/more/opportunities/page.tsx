import type { Metadata } from "next";
import Link from "next/link";
import type { Route } from "next";
import { ArrowRight, Sparkles } from "lucide-react";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { Container } from "@/components/site/container";
import { PageHeader } from "@/components/site/page-header";
import { Reveal } from "@/components/site/reveal";
import { structuredSlug, structuredSections } from "@/content/structured-sections";

export const metadata: Metadata = {
  title: "Opportunities",
  description: structuredSections.opportunities.description,
  alternates: { canonical: "/more/opportunities" },
};

export default function OpportunitiesPage() {
  const section = structuredSections.opportunities;
  const groups = section.sections.map(([title, items]) => ({
    slug: structuredSlug(title),
    title,
    items,
  }));

  return (
    <>
      <PageHeader eyebrow="Opportunities" title="Opportunities" description={section.description} />
      <section className="bg-white py-14 sm:py-16">
        <Container>
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "More", href: "/more" },
              { label: "Opportunities" },
            ]}
          />
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {groups.map((group, index) => (
              <Reveal key={group.slug} delay={(index % 3) * 0.05}>
                <Link
                  href={`/more/opportunities/${group.slug}` as Route}
                  className="group bss-glass flex h-full flex-col rounded-[1.25rem] p-6 transition-all hover:-translate-y-0.5 hover:border-orange-300/40"
                >
                  <span className="flex size-10 items-center justify-center rounded-xl border border-orange-300/30 bg-orange-50 text-orange-700">
                    <Sparkles className="size-5" aria-hidden="true" />
                  </span>
                  <h2 className="mt-4 text-base leading-snug font-bold text-foreground">
                    {group.title}
                  </h2>
                  <ul className="mt-3 flex-1 space-y-1.5">
                    {group.items.slice(0, 3).map((item) => (
                      <li key={item} className="text-sm text-muted-foreground">
                        {item}
                      </li>
                    ))}
                  </ul>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-orange-700">
                    Explore
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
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
