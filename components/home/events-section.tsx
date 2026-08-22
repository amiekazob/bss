import Link from "next/link";
import type { Route } from "next";
import { ArrowRight } from "lucide-react";
import { homeContent } from "@/content/home";
import { getUpcomingEvents } from "@/lib/content";
import { Container } from "@/components/site/container";
import { EventCard } from "@/components/site/event-card";
import { Reveal } from "@/components/site/reveal";
import { SectionHeader } from "@/components/site/section-header";

export async function EventsSection() {
  const events = await getUpcomingEvents(3);

  if (events.length === 0) return null;

  return (
    <section className="border-t border-border bg-white py-16 sm:py-20">
      <Container>
        <Reveal>
          <SectionHeader
            eyebrow="Events"
            title="Events"
            description={homeContent.events.tagline}
            action={
              <Link
                href={"/events" as Route}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-violet-700 hover:text-violet-600"
              >
                All Events
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            }
          />
        </Reveal>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {events.map((event, index) => (
            <Reveal key={event.id} delay={index * 0.07}>
              <EventCard event={event} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
