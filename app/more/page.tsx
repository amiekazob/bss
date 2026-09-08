import type { Metadata } from "next";
import Link from "next/link";
import type { Route } from "next";
import { ArrowRight, BookOpen, Compass, Globe2, MapPin, Newspaper, Sparkles } from "lucide-react";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { Container } from "@/components/site/container";
import { PageHeader } from "@/components/site/page-header";
import { Reveal } from "@/components/site/reveal";

export const metadata: Metadata = {
  title: "More",
  description:
    "Policy, standards, resources, opportunities, news and ways to connect with the Bangladesh Semiconductor Society.",
  alternates: { canonical: "/more" },
};

const areas = [
  {
    icon: Compass,
    title: "Policy, Standards & International Affairs",
    description: "Evidence-based policy, quality frameworks and international collaboration.",
    href: "/more/policy-standards-international-affairs",
  },
  {
    icon: BookOpen,
    title: "Resources",
    description: "Knowledge, technical, educational, industry and policy resources.",
    href: "/more/resources",
  },
  {
    icon: Sparkles,
    title: "Opportunities",
    description: "Fellowships, scholarships, research, training and career opportunities.",
    href: "/more/opportunities",
  },
  {
    icon: Newspaper,
    title: "News & Updates",
    description: "Latest developments, activities and announcements from BSS.",
    href: "/more/news-updates",
  },
  {
    icon: MapPin,
    title: "Contact BSS",
    description: "Reach the society for enquiries, partnerships and collaboration.",
    href: "/contact",
  },
] as const;

export default function MorePage() {
  return (
    <>
      <PageHeader
        eyebrow="More"
        title="More from the Society"
        description="Policy, resources, opportunities, news and ways to connect with the Bangladesh Semiconductor Society."
      />
      <section className="bg-white py-14 sm:py-16">
        <Container>
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "More" }]} />
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {areas.map((area, index) => {
              const Icon = area.icon;
              return (
                <Reveal key={area.href} delay={(index % 3) * 0.05}>
                  <Link
                    href={area.href as Route}
                    className="group bss-glass flex h-full flex-col rounded-[1.25rem] p-6 transition-all hover:-translate-y-0.5 hover:border-orange-300/40"
                  >
                    <span className="flex size-10 items-center justify-center rounded-xl border border-orange-300/30 bg-orange-50 text-orange-700">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <h2 className="mt-4 text-base leading-snug font-bold text-foreground">
                      {area.title}
                    </h2>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                      {area.description}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-orange-700">
                      Explore
                      <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                    </span>
                  </Link>
                </Reveal>
              );
            })}
            <Reveal delay={0.15}>
              <div className="bss-glass flex h-full flex-col justify-between rounded-[1.25rem] p-6">
                <div>
                  <span className="flex size-10 items-center justify-center rounded-xl border border-blue-300/30 bg-blue-50 text-blue-700">
                    <Globe2 className="size-5" aria-hidden="true" />
                  </span>
                  <h2 className="mt-4 text-base leading-snug font-bold text-foreground">
                    Global engagement
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    Connecting Bangladesh with the global semiconductor community.
                  </p>
                </div>
                <Link
                  href={"/news/bangladesh-semiconductor-society-collaborates-with-center-for-bangladesh-and-globalization-to-advance-semiconductor-policy-and-global-engagement" as Route}
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-orange-700 hover:text-orange-600"
                >
                  Read the vision
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}
