import type { Metadata } from "next";
import Link from "next/link";
import type { Route } from "next";
import { ArrowRight, BookOpen, CalendarDays, Cpu, Mail, Megaphone, Mic, Newspaper } from "lucide-react";
import { Container } from "@/components/site/container";
import { PageHeader } from "@/components/site/page-header";
import { Reveal } from "@/components/site/reveal";
import { withSeoMetadata } from "@/lib/seo";

export const metadata: Metadata = withSeoMetadata({
  title: "Stay Informed",
  description:
    "News, semiconductor insights, articles and press releases from the Bangladesh Semiconductor Society.",
  alternates: { canonical: "/stay-informed" },
});

const destinations = [
  {
    title: "News",
    description: "Updates and developments from the Bangladesh Semiconductor Society.",
    href: "/stay-informed/news-updates",
    icon: Newspaper,
  },
  {
    title: "Semiconductor Insights",
    description: "Global developments, analysis and perspectives on the semiconductor industry.",
    href: "/stay-informed/semiconductor-insights",
    icon: Cpu,
  },
  {
    title: "Articles",
    description: "In-depth explainers and research-led writing on semiconductors and Bangladesh.",
    href: "/stay-informed/articles",
    icon: BookOpen,
  },
  {
    title: "Press Release",
    description: "Official statements and announcements from the Society.",
    href: "/stay-informed/press-releases",
    icon: Megaphone,
  },
  {
    title: "Events",
    description: "Conferences, workshops and other events from the semiconductor community.",
    href: "/stay-informed/events",
    icon: CalendarDays,
  },
  {
    title: "Press and Media",
    description: "Media coverage, press statements and information for journalists.",
    href: "/stay-informed/press-and-media",
    icon: Mic,
  },
  {
    title: "Newsletter",
    description: "Updates and announcements from the Bangladesh Semiconductor Society.",
    href: "/stay-informed/newsletter",
    icon: Mail,
  },
] as const;

export default function StayInformedPage() {
  return (
    <>
      <PageHeader
        eyebrow="Stay Informed"
        title="News, insight and ideas"
        description="Follow the latest work of the Bangladesh Semiconductor Society and explore perspectives shaping the semiconductor ecosystem."
        breadcrumbItems={[{ label: "Home", href: "/" }, { label: "Stay Informed" }]}
      />
      <section className="bg-white py-14 sm:py-16">
        <Container>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {destinations.map((destination, index) => {
              const Icon = destination.icon;
              return (
                <Reveal key={destination.href} delay={index * 0.04}>
                  <Link
                    href={destination.href as Route}
                    className="group bss-glass flex h-full flex-col rounded-[1.25rem] p-6 transition-colors hover:border-orange-300/50"
                  >
                    <span className="flex size-10 items-center justify-center rounded-xl border border-navy-200/60 bg-navy-50 text-navy-700">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <h2 className="mt-4 text-lg font-bold text-foreground">{destination.title}</h2>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                      {destination.description}
                    </p>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-navy-800">
                      Explore <ArrowRight className="size-4" aria-hidden="true" />
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>
    </>
  );
}
