import type { Metadata } from "next";
import { Suspense } from "react";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { Container } from "@/components/site/container";
import { PageHeader } from "@/components/site/page-header";
import { EventCatalog } from "@/components/site/event-catalog";
import { StructuredSectionCards } from "@/components/site/structured-section-page";
import { getPublishedEvents } from "@/lib/content";
import { structuredSections } from "@/content/structured-sections";

export const metadata: Metadata = {
  title: "Events",
  description:
    "Conferences, summits, workshops, hackathons and technical events organised by the Bangladesh Semiconductor Society.",
  alternates: { canonical: "/events" },
};

export default async function EventsPage() {
  const events = await getPublishedEvents();

  return (
    <>
      <PageHeader
        eyebrow="Events"
        title="Events & programmes"
        description={structuredSections.events.description}
      />
      <section className="relative overflow-hidden bg-background py-14 sm:py-16 dark:bg-[#0d0315]">
        <div aria-hidden="true" className="bss-glow-violet pointer-events-none absolute bottom-[-16rem] left-1/2 size-[34rem] -translate-x-1/2 blur-3xl" />
        <Container className="relative">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Events" }]} />
          <div className="mt-10">
            <StructuredSectionCards section={structuredSections.events} />
          </div>
          <Suspense>
            <EventCatalog events={events} />
          </Suspense>
        </Container>
      </section>
    </>
  );
}
