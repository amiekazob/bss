import type { Metadata } from "next";
import Link from "next/link";
import type { Route } from "next";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { Container } from "@/components/site/container";
import { PageHeader } from "@/components/site/page-header";
import { Reveal } from "@/components/site/reveal";

export const metadata: Metadata = {
  title: "Policy, Standards & International Affairs",
  description:
    "Evidence-based policy, standards and quality frameworks, and international collaboration for Bangladesh's semiconductor ecosystem.",
  alternates: { canonical: "/more/policy-standards-international-affairs" },
};

const pillars = [
  {
    title: "Policy & Strategy",
    items: [
      "Research-informed semiconductor policy",
      "National industry strategy perspectives",
      "Policy dialogues and expert contributions",
      "Investment and industrial development advocacy",
    ],
  },
  {
    title: "Standards & Quality",
    items: [
      "Awareness of semiconductor standards",
      "Certification and quality culture",
      "Reliability and best-practice promotion",
      "Technical excellence and professional integrity",
    ],
  },
  {
    title: "International Affairs",
    items: [
      "International knowledge exchange",
      "Partnerships with global organizations",
      "Research cooperation across borders",
      "Representation of Bangladesh in global ecosystems",
    ],
  },
] as const;

export default function PolicyStandardsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Policy, Standards & International Affairs"
        title="Policy, Standards & International Affairs"
        description="The Society contributes research, evidence and expertise to semiconductor policy, standards and international collaboration in Bangladesh."
      />
      <section className="bg-white py-14 sm:py-16">
        <Container>
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "More", href: "/more" },
              { label: "Policy, Standards & International Affairs" },
            ]}
          />
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {pillars.map((pillar, index) => (
              <Reveal key={pillar.title} delay={index * 0.06}>
                <article className="bss-glass flex h-full flex-col rounded-[1.5rem] p-6 sm:p-7">
                  <h2 className="text-lg font-bold text-foreground">{pillar.title}</h2>
                  <ul className="mt-4 flex-1 space-y-3">
                    {pillar.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 rounded-lg border border-border bg-slate-50/60 p-3 text-sm leading-snug text-slate-700"
                      >
                        <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-orange-600" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.12}>
            <div className="bss-glass mt-10 rounded-[1.5rem] p-8 text-center">
              <p className="mx-auto max-w-xl text-sm leading-relaxed text-muted-foreground">
                Detailed policy papers, standards frameworks and international partnership
                programmes will be published as the Society&apos;s work in this area develops.
              </p>
              <Link
                href={"/more/opportunities" as Route}
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-orange-700 hover:text-orange-600"
              >
                Explore opportunities to contribute
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
