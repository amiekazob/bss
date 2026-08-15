"use client";

import Link from "next/link";
import { CalendarDays, MapPin } from "lucide-react";
import type { Route } from "next";
import { useQueryState } from "nuqs";
import type { Event } from "@/content/schema";
import { formatDate } from "@/lib/format";
import { cn } from "@/lib/utils";

const filters = ["all", "conference", "summit", "symposium", "seminar", "workshop", "hackathon", "competition", "exhibition", "webinar", "forum"] as const;

export function EventCatalog({ events }: { events: Event[] }) {
  const [type, setType] = useQueryState("type", {
    defaultValue: "all",
    shallow: true,
    history: "replace",
  });

  const visible =
    type === "all" ? events : events.filter((event) => event.type === type);

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter events by type">
        {filters.map((filter) => (
          <button
            key={filter}
            type="button"
            onClick={() => setType(filter)}
            aria-pressed={type === filter}
            className={cn(
              "rounded-full border px-3 py-1.5 text-xs font-semibold capitalize transition-colors",
              type === filter
                ? "border-violet-500 bg-violet-500 text-white"
                : "border-border text-muted-foreground hover:border-violet-300/50 hover:text-foreground dark:border-white/10 dark:text-slate-400 dark:hover:text-slate-200",
            )}
          >
            {filter === "all" ? "All events" : `${filter}s`}
          </button>
        ))}
      </div>
      {visible.length === 0 ? (
        <div className="bss-glass mt-8 rounded-[1.5rem] p-12 text-center">
          <CalendarDays className="mx-auto size-8 text-muted-foreground" aria-hidden="true" />
          <p className="mt-3 text-sm font-semibold text-foreground dark:text-slate-200">
            No events in this category yet
          </p>
          <p className="mx-auto mt-1 max-w-sm text-sm text-muted-foreground dark:text-slate-400">
            New events are announced as soon as they are confirmed. Check back soon.
          </p>
        </div>
      ) : (
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((event) => (
            <li key={event.id}>
              <Link
                href={event.href as Route}
                className="group bss-glass flex h-full flex-col rounded-[1.5rem] p-6 transition-all hover:-translate-y-0.5 hover:border-violet-300/25"
              >
                <span className="inline-flex w-fit items-center rounded-md border border-violet-300/15 bg-violet-50 px-2.5 py-1 text-xs font-bold tracking-wide text-violet-700 uppercase dark:border-violet-300/15 dark:bg-violet-400/8 dark:text-violet-200">
                  {event.type}
                </span>
                <h2 className="mt-3 text-lg leading-snug font-bold text-foreground dark:text-slate-100">
                  {event.title}
                </h2>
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
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
