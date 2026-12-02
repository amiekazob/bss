import type { Metadata } from "next";
import Link from "next/link";
import type { Route } from "next";
import { ArrowRight, Cpu, GraduationCap, Lightbulb, UsersRound } from "lucide-react";
import { Container } from "@/components/site/container";
import { PageHeader } from "@/components/site/page-header";
import { Reveal } from "@/components/site/reveal";
import { withSeoMetadata } from "@/lib/seo";

export const metadata: Metadata = withSeoMetadata({
  title: "Career",
  description:
    "Explore career opportunities connected to semiconductor research, education and industry in Bangladesh.",
  alternates: { canonical: "/get-involved/careers" },
});

const focusAreas = [
  { title: "Research & technology", icon: Cpu },
  { title: "Education & workforce", icon: GraduationCap },
  { title: "Industry & ecosystem", icon: Lightbulb },
  { title: "Community & collaboration", icon: UsersRound },
];

export default function CareersPage() {
  return (
    <>
      <PageHeader
        eyebrow="Get Involved · Career"
        title="Build a career advancing semiconductor capability"
        description="Bring your skills and curiosity to work that supports research, education and the growth of Bangladesh’s semiconductor ecosystem."
        showDecorativeCurve={false}
        breadcrumbItems={[
          { label: "Home", href: "/" },
          { label: "Get Involved", href: "/get-involved" },
          { label: "Career" },
        ]}
      />
      <section className="bg-white py-14 sm:py-16">
        <Container>
          <div className="mt-8 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
            <Reveal>
              <article className="bss-glass rounded-[1.5rem] p-6 sm:p-8">
                <p className="text-xs font-bold tracking-[0.18em] text-orange-700 uppercase">Career opportunities at BSS</p>
                <h2 className="mt-3 text-2xl font-bold tracking-tight text-foreground">Help move knowledge into practice</h2>
                <p className="mt-4 text-sm leading-7 text-muted-foreground">
                  The semiconductor sector brings together engineers, researchers, educators, policy specialists and people who can connect institutions. BSS works across these areas to strengthen local capability and build links with the wider industry.
                </p>
                <p className="mt-4 text-sm leading-7 text-muted-foreground">
                  Career openings will be shared here when they become available. If your experience could contribute to the Society’s work, contact us with a short introduction and the area you are interested in.
                </p>
                <Link href={"/get-involved/contact-us" as Route} className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-navy-800 hover:text-orange-700">
                  Contact BSS <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </article>
            </Reveal>
            <Reveal delay={0.08}>
              <aside className="h-full rounded-[1.5rem] bg-[#122a4d] p-6 text-white sm:p-8">
                <h2 className="text-lg font-bold">Areas of work</h2>
                <ul className="mt-5 space-y-3">
                  {focusAreas.map(({ title, icon: Icon }) => (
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
