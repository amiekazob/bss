import type { Metadata } from "next";
import Link from "next/link";
import type { Route } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CalendarDays, MapPin, Ticket } from "lucide-react";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { Container } from "@/components/site/container";
import { PageHeader } from "@/components/site/page-header";
import { Reveal } from "@/components/site/reveal";
import { Button } from "@/components/ui/button";
import { getEventBySlug } from "@/lib/content";
import { formatDate } from "@/lib/format";
import { siteConfig } from "@/lib/site";
import { getStructuredDetail, structuredSections } from "@/content/structured-sections";
import { StructuredDetailPage } from "@/components/site/structured-detail-page";

export async function generateMetadata({
  params,
}: PageProps<"/events/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const event = await getEventBySlug(slug);
  if (!event) {
    const detail = getStructuredDetail("events", slug);
    return detail ? { title: detail.title, description: structuredSections.events.description, alternates: { canonical: `/events/${slug}` } } : {};
  }

  return {
    title: event.title,
    description: event.excerpt,
    alternates: { canonical: event.href },
    openGraph: {
      title: `${event.title} | ${siteConfig.name}`,
      description: event.excerpt,
      url: event.href,
      type: "article",
      publishedTime: event.startDate,
    },
  };
}

export default function EventPage({ params }: PageProps<"/events/[slug]">) {
  return (
    <Suspense fallback={<DetailSkeleton />}>
      <EventContent params={params} />
    </Suspense>
  );
}

function DetailSkeleton() {
  return (
    <div className="bg-background py-14 dark:bg-[#0d0315]">
      <div className="mx-auto w-full max-w-screen-2xl px-4 sm:px-6 lg:px-8">
        <div className="bss-glass h-40 animate-pulse rounded-[1.5rem]" />
        <div className="mt-8 grid gap-6 lg:grid-cols-[1.6fr_1fr]">
          <div className="bss-glass h-72 animate-pulse rounded-[1.5rem]" />
          <div className="bss-glass h-72 animate-pulse rounded-[1.5rem]" />
        </div>
      </div>
    </div>
  );
}

async function EventContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const event = await getEventBySlug(slug);
  if (!event) {
    const detail = getStructuredDetail("events", slug);
    if (!detail) notFound();
    return <StructuredDetailPage title={detail.title} items={detail.items} description={structuredSections.events.description} />;
  }

  const eventJsonLd = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: event.title,
    description: event.description,
    startDate: event.startDate,
    ...(event.endDate ? { endDate: event.endDate } : {}),
    ...(event.location
      ? {
          location: {
            "@type": "Place",
            name: event.location,
          },
        }
      : { eventAttendanceMode: "https://schema.org/OnlineEventAttendanceMode" }),
    organizer: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    url: `${siteConfig.url}${event.href}`,
  };

  return (
    <>
      <PageHeader eyebrow={event.type} title={event.title} description={event.excerpt} />
      <section className="relative overflow-hidden bg-background py-14 sm:py-16 dark:bg-[#0d0315]">
        <div aria-hidden="true" className="bss-glow-blue pointer-events-none absolute bottom-[-16rem] left-1/2 size-[32rem] -translate-x-1/2 blur-3xl" />
        <Container className="relative">
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(eventJsonLd).replace(/</g, "\\u003c") }}
          />
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Events", href: "/events" },
              { label: event.title },
            ]}
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-[1.6fr_1fr]">
            <Reveal>
              <article className="bss-glass rounded-[1.5rem] p-6 sm:p-8">
                <h2 className="text-lg font-bold text-foreground dark:text-slate-100">About this event</h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground dark:text-slate-400">
                  {event.description}
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {event.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-border px-2 py-1 text-[10px] font-semibold tracking-wide text-muted-foreground uppercase dark:border-white/8 dark:text-slate-500"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            </Reveal>
            <Reveal delay={0.08}>
              <aside className="bss-glass flex h-full flex-col rounded-[1.5rem] p-6">
                <h2 className="text-lg font-bold text-foreground dark:text-slate-100">Details</h2>
                <dl className="mt-4 space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <dt className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-violet-300/30 bg-violet-50 text-violet-700 dark:border-violet-300/15 dark:bg-violet-400/8 dark:text-violet-200">
                      <CalendarDays className="size-4" aria-hidden="true" />
                    </dt>
                    <dd className="font-medium text-foreground dark:text-slate-200">
                      {formatDate(event.startDate)}
                      {event.endDate ? ` – ${formatDate(event.endDate)}` : null}
                    </dd>
                  </div>
                  <div className="flex items-start gap-3">
                    <dt className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-blue-300/30 bg-blue-50 text-blue-700 dark:border-blue-300/15 dark:bg-blue-400/8 dark:text-blue-200">
                      <MapPin className="size-4" aria-hidden="true" />
                    </dt>
                    <dd className="font-medium text-foreground dark:text-slate-200">
                      {event.location ?? "Online"}
                    </dd>
                  </div>
                </dl>
                <div className="mt-auto border-t border-border pt-6 dark:border-white/8">
                  <Button
                    render={<Link href={"/membership/apply" as Route} />}
                    className="w-full rounded-lg bg-violet-500 text-white hover:bg-violet-400"
                  >
                    <Ticket className="size-4" aria-hidden="true" />
                    Register interest
                  </Button>
                </div>
              </aside>
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}
