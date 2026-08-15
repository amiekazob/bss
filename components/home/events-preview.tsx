import Link from "next/link";
import type { Route } from "next";
import { ArrowRight, CalendarDays, MapPin } from "lucide-react";
import { Container } from "@/components/site/container";
import { Reveal } from "@/components/site/reveal";
import { SectionHeader } from "@/components/site/section-header";
import { getUpcomingEvents } from "@/lib/content";
import { formatDate } from "@/lib/format";

export async function EventsPreview() {
  const events = await getUpcomingEvents();
  if (events.length === 0) return null;

  return (
    <section className="relative overflow-hidden border-y border-border bg-muted/30 py-20 text-foreground sm:py-24 lg:py-32 dark:border-white/6 dark:bg-[#100319] dark:text-white">
      <div aria-hidden="true" className="bss-glow-blue pointer-events-none absolute left-1/2 size-[30rem] -translate-x-1/2 blur-3xl" />
      <Container className="relative">
        <Reveal>
          <SectionHeader
            eyebrow="Events"
            title="Upcoming events"
            description="Conferences, workshops, summits and technical events from across the society."
            action={
              <Link
                href={"/events" as Route}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-violet-300 hover:text-violet-200"
              >
                All events
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            }
          />
        </Reveal>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {events.map((event, index) => (
            <Reveal key={event.id} delay={index * 0.08}>
              <Link
                href={event.href as Route}
                className="group bss-glass flex h-full flex-col rounded-[1.5rem] p-6 transition-all hover:-translate-y-0.5 hover:border-violet-300/25"
              >
                <span className="inline-flex w-fit items-center rounded-md border border-violet-300/15 bg-violet-400/8 px-2.5 py-1 text-xs font-bold tracking-wide text-violet-200 uppercase">
                  {event.type}
                </span>
                <h3 className="mt-3 text-lg leading-snug font-bold text-foreground dark:text-slate-100">
                  {event.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground dark:text-slate-500">
                  {event.excerpt}
                </p>
                <span className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-medium text-muted-foreground dark:text-slate-600">
                  <span className="inline-flex items-center gap-1.5">
                    <CalendarDays className="size-3.5" aria-hidden="true" />
                    {formatDate(event.startDate)}
                  </span>
                  {event.location ? (
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="size-3.5" aria-hidden="true" />
                      {event.location}
                    </span>
                  ) : null}
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
