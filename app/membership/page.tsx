import type { Metadata } from "next";
import Link from "next/link";
import type { Route } from "next";
import { ArrowRight, BadgeCheck, Building2, GraduationCap, Users, UserRound } from "lucide-react";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { Container } from "@/components/site/container";
import { PageHeader } from "@/components/site/page-header";
import { Reveal } from "@/components/site/reveal";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Membership",
  description:
    "Membership categories, eligibility and benefits of the Bangladesh Semiconductor Society for students, professionals, researchers and organisations.",
  alternates: { canonical: "/membership" },
};

const categories = [
  {
    icon: GraduationCap,
    title: "Student Membership",
    description: "For undergraduate and postgraduate students building careers in semiconductors.",
    href: "/membership/student",
  },
  {
    icon: UserRound,
    title: "Young Professionals",
    description: "For early-career engineers and researchers in their first years of practice.",
    href: "/membership/young-professionals",
  },
  {
    icon: Users,
    title: "Professional Membership",
    description: "For engineers, researchers, academics and professionals across the ecosystem.",
    href: "/membership/categories",
  },
  {
    icon: BadgeCheck,
    title: "Fellowship",
    description: "Recognition for distinguished contributions to the semiconductor field.",
    href: "/membership/fellowship",
  },
  {
    icon: Building2,
    title: "Corporate / Institutional",
    description: "For companies, universities and institutions engaged with the sector.",
    href: "/membership/corporate",
  },
] as const;

export default function MembershipPage() {
  return (
    <>
      <PageHeader
        eyebrow="Membership"
        title="Join the national semiconductor community"
        description="Connect with peers, access knowledge and programmes, and help shape the semiconductor future of Bangladesh."
      />
      <section className="relative overflow-hidden bg-background py-14 sm:py-16 dark:bg-[#0d0315]">
        <div aria-hidden="true" className="bss-glow-blue pointer-events-none absolute bottom-[-16rem] left-1/2 size-[34rem] -translate-x-1/2 blur-3xl" />
        <Container className="relative">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Membership" }]} />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((category, index) => (
              <Reveal key={category.title} delay={(index % 3) * 0.06}>
                <Link
                  href={category.href as Route}
                  className="group bss-glass flex h-full min-h-[12rem] flex-col rounded-[1.25rem] p-6 transition-all hover:-translate-y-0.5 hover:border-violet-300/25"
                >
                  <span className="flex size-10 items-center justify-center rounded-xl border border-violet-300/30 bg-violet-50 text-violet-700 dark:border-violet-300/20 dark:bg-violet-400/10 dark:text-violet-200">
                    <category.icon className="size-5" aria-hidden="true" />
                  </span>
                  <h2 className="mt-4 text-base font-bold text-foreground dark:text-slate-100">
                    {category.title}
                  </h2>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground dark:text-slate-500">
                    {category.description}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-violet-700 dark:text-violet-300">
                    View details
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </Link>
              </Reveal>
            ))}
            <Reveal delay={0.18} className="sm:col-span-2 lg:col-span-1">
              <div className="bss-glass flex h-full min-h-[12rem] flex-col justify-between rounded-[1.25rem] p-6">
                <div>
                  <h2 className="text-base font-bold text-foreground dark:text-slate-100">Ready to join?</h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground dark:text-slate-500">
                    Review eligibility and benefits, then apply online. Questions are welcome at{" "}
                    <a
                      href={`mailto:${siteConfig.contact.email}`}
                      className="font-semibold text-violet-700 hover:underline dark:text-violet-300"
                    >
                      {siteConfig.contact.email}
                    </a>
                    .
                  </p>
                </div>
                <Button
                  render={<Link href={"/membership/apply" as Route} />}
                  className="mt-5 w-full rounded-lg bg-violet-500 text-white hover:bg-violet-400"
                >
                  Apply for Membership
                  <ArrowRight data-icon="inline-end" className="size-4" aria-hidden="true" />
                </Button>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}
