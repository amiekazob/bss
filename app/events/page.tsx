import type { Metadata } from "next";
import Link from "next/link";
import type { Route } from "next";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { Container } from "@/components/site/container";
import { EventCard } from "@/components/site/event-card";
import { PageHeader } from "@/components/site/page-header";
import { Reveal } from "@/components/site/reveal";
import { structuredSlug, structuredSections } from "@/content/structured-sections";
import { getUpcomingEvents } from "@/lib/content";

export const metadata: Metadata = {
  title: "Events",
  description: structuredSections.events.description,
  alternates: { canonical: "/events" },
};

export default async function EventsPage() {
  const section = structuredSections.events;
  const categories = section.sections.map(([title, items]) => ({
    slug: structuredSlug(title),
    title,
    items,
  }));
  const upcoming = await getUpcomingEvents(6);

  return (
    <>
      <PageHeader eyebrow="Events" title="Events" description={section.description} />
      <section className="bg-white py-14 sm:py-16">
        <Container>
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Events" }]} />
          {upcoming.length > 0 ? (
            <div className="mt-10">
              <Reveal>
                <div className="flex flex-wrap items-end justify-between gap-3">
                  <div>
                    <p className="text-xs font-bold tracking-[0.18em] text-orange-700 uppercase">
                      What&apos;s next
                    </p>
                    <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-foreground">
                      Upcoming events
                    </h2>
                  </div>
                  <Link
                    href={"/events/upcoming-events" as Route}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-orange-700 hover:text-orange-600"
                  >
                    All upcoming events
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                </div>
              </Reveal>
              <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {upcoming.map((event, index) => (
                  <Reveal key={event.id} delay={(index % 3) * 0.06}>
                    <EventCard event={event} />
                  </Reveal>
                ))}
              </div>
            </div>
          ) : null}
          <div className="mt-12">
            <Reveal>
              <p className="text-xs font-bold tracking-[0.18em] text-orange-700 uppercase">
                Event programmes
              </p>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-foreground">
                Explore event categories
              </h2>
            </Reveal>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {categories.map((category, index) => (
                <Reveal key={category.slug} delay={(index % 3) * 0.05}>
                  <Link
                    href={`/events/${category.slug}` as Route}
                    className="group bss-glass flex h-full flex-col rounded-[1.25rem] p-6 transition-all hover:-translate-y-0.5 hover:border-orange-300/40"
                  >
                    <h3 className="text-base leading-snug font-bold text-foreground">
                      {category.title}
                    </h3>
                    <ul className="mt-3 flex-1 space-y-1.5">
                      {category.items.slice(0, 3).map((item) => (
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
          </div>
        </Container>
      </section>
    </>
  );
}
