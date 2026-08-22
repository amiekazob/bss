import Link from "next/link";
import type { Route } from "next";
import { ArrowRight, MapPin } from "lucide-react";
import { homeContent } from "@/content/home";
import { getUpcomingEvents } from "@/lib/content";
import { Container } from "@/components/site/container";
import { Reveal } from "@/components/site/reveal";
import { SectionHeader } from "@/components/site/section-header";

function eventDateParts(date: string) {
  const parsed = new Date(date);
  return {
    day: parsed.getDate(),
    month: parsed.toLocaleString("en", { month: "short" }).toUpperCase(),
  };
}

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
          {events.map((event, index) => {
            const { day, month } = eventDateParts(event.startDate);
            return (
              <Reveal key={event.id} delay={index * 0.07}>
                <Link
                  href={event.href as Route}
                  className="group bss-glass flex h-full flex-col rounded-[1.5rem] p-6 transition-all hover:-translate-y-0.5 hover:border-violet-300/40"
                >
                  <span className="inline-flex w-fit items-center rounded-md border border-violet-300/30 bg-violet-50 px-2.5 py-1 text-xs font-bold tracking-wide text-violet-700 uppercase">
                    {event.type}
                  </span>
                  <div className="mt-4 flex items-start gap-4">
                    <span className="flex size-14 shrink-0 flex-col items-center justify-center rounded-xl border border-violet-200 bg-violet-50 text-violet-700">
                      <span className="text-xl leading-none font-extrabold">{day}</span>
                      <span className="mt-1 text-[10px] font-bold tracking-widest">{month}</span>
                    </span>
                    <div>
                      <h3 className="text-lg leading-snug font-bold text-foreground">
                        {event.title}
                      </h3>
                      <p className="mt-1 inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                        <MapPin className="size-3.5" aria-hidden="true" />
                        {event.location ?? "Online"}
                      </p>
                    </div>
                  </div>
                  <p className="mt-4 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {event.excerpt}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-violet-700">
                    View Event
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
