import type { Metadata } from "next";
import Link from "next/link";
import type { Route } from "next";
import { ArrowRight, BookOpenCheck, FlaskConical, Network } from "lucide-react";
import { Container } from "@/components/site/container";
import { PageHeader } from "@/components/site/page-header";
import { Reveal } from "@/components/site/reveal";
import { withSeoMetadata } from "@/lib/seo";

export const metadata: Metadata = withSeoMetadata({
  title: "Internship",
  description:
    "Learn about internship pathways connecting students with semiconductor research, education and ecosystem work.",
  alternates: { canonical: "/get-involved/internship" },
});

const experiences = [
  { title: "Research & technical learning", icon: FlaskConical },
  { title: "Writing & knowledge work", icon: BookOpenCheck },
  { title: "Community & industry exposure", icon: Network },
];

export default function InternshipPage() {
  return (
    <>
      <PageHeader
        eyebrow="Get Involved · Internship"
        title="Learn where curiosity becomes capability"
        description="Connect what you study with the questions, people and practical work shaping semiconductor technology."
        showDecorativeCurve={false}
        breadcrumbItems={[
          { label: "Home", href: "/" },
          { label: "Get Involved", href: "/get-involved" },
          { label: "Internship" },
        ]}
      />
      <section className="bg-white py-14 sm:py-16">
        <Container>
          <div className="mt-8 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
            <Reveal>
              <article className="bss-glass rounded-[1.5rem] p-6 sm:p-8">
                <p className="text-xs font-bold tracking-[0.18em] text-orange-700 uppercase">BSS internship pathway</p>
                <h2 className="mt-3 text-2xl font-bold tracking-tight text-foreground">Turn academic curiosity into practical experience</h2>
                <p className="mt-4 text-sm leading-7 text-muted-foreground">
                  An internship can help students and early-career professionals understand how semiconductor research, engineering education and ecosystem development connect. Depending on the placement, learning may include guided research, technical communication, structured learning activities or programme support.
                </p>
                <p className="mt-4 text-sm leading-7 text-muted-foreground">
                  BSS will share application details when internship opportunities are available. To express interest, tell us what you study, the topics you want to explore and what you hope to learn.
                </p>
                <Link href={"/get-involved/contact-us" as Route} className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-navy-800 hover:text-orange-700">
                  Contact BSS <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </article>
            </Reveal>
            <Reveal delay={0.08}>
              <aside className="h-full rounded-[1.5rem] bg-[#122a4d] p-6 text-white sm:p-8">
                <h2 className="text-lg font-bold">Possible learning areas</h2>
                <ul className="mt-5 space-y-3">
                  {experiences.map(({ title, icon: Icon }) => (
                    <li key={title} className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm">
                      <Icon className="size-4 shrink-0 text-orange-300" aria-hidden="true" />
                      {title}
                    </li>
                  ))}
                </ul>
              </aside>
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}
