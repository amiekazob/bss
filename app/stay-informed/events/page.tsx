import type { Metadata } from "next";
import Link from "next/link";
import type { Route } from "next";
import { ArrowRight, CalendarDays } from "lucide-react";
import { Container } from "@/components/site/container";
import { EventCard } from "@/components/site/event-card";
import { PageHeader } from "@/components/site/page-header";
import { Reveal } from "@/components/site/reveal";
import { structuredSections } from "@/content/structured-sections";
import { getUpcomingEvents } from "@/lib/content";
import { withSeoMetadata } from "@/lib/seo";

export const metadata: Metadata = withSeoMetadata({
  title: "Events",
  description: structuredSections.events.description,
  alternates: { canonical: "/stay-informed/events" },
});

export default async function EventsPage() {
  const section = structuredSections.events;
  const upcoming = await getUpcomingEvents(6);

  return (
    <>
      <PageHeader
        eyebrow="Events"
        title="Events"
        description={section.description}
        showDecorativeCurve={false}
        breadcrumbItems={[
          { label: "Home", href: "/" },
          { label: "Stay Informed", href: "/stay-informed" },
          { label: "Events" },
        ]}
      />
      {upcoming.length === 0 ? (
        <section className="bg-[#faf9f6] px-5 py-12 sm:px-8 sm:py-16">
          <Container className="max-w-[1160px]">
            <div
              aria-labelledby="events-availability-title"
              className="relative overflow-hidden rounded-2xl border border-[#e4ded7] bg-white p-6 text-[#122a4d] shadow-[0_12px_32px_rgba(18,42,77,0.07)] sm:p-9"
            >
              <div aria-hidden="true" className="absolute inset-y-0 left-0 w-1.5 bg-[#d8c28f]" />
              <div className="flex items-start gap-4 sm:gap-5">
                <div className="grid size-12 shrink-0 place-items-center rounded-full border border-[#e4ded7] bg-[#faf9f6] text-[#122a4d] sm:size-14">
                  <CalendarDays className="size-6 sm:size-7" aria-hidden="true" />
                </div>
                <div className="max-w-3xl">
                  <p className="text-xs font-bold tracking-[0.16em] text-[#a66d1e] uppercase">
                    Events update
                  </p>
                  <h2 id="events-availability-title" className="mt-2 text-2xl leading-tight font-bold sm:text-3xl">
                    All event details will be available here
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-[#657188] sm:text-lg">
                    As soon as the next Bangladesh Semiconductor Society event is announced, this page will share its date, venue, programme and participation details.
                  </p>
                </div>
              </div>
            </div>
          </Container>
        </section>
      ) : (
        <section className="bg-[#faf9f6] pb-16 pt-7 sm:pb-20 md:pt-9">
          <Container className="max-w-[1160px]">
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
                    href={"/stay-informed/events" as Route}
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
          </Container>
        </section>
      )}
    </>
  );
}
