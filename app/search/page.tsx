import type { Metadata } from "next";
import { Suspense } from "react";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { Container } from "@/components/site/container";
import { PageHeader } from "@/components/site/page-header";
import { SearchField, SearchResults } from "@/components/site/search-results";

export const metadata: Metadata = {
  title: "Search",
  description: "Search the Bangladesh Semiconductor Society website.",
  alternates: { canonical: "/search" },
  robots: { index: false, follow: true },
};

function SearchSkeleton() {
  return (
    <div className="space-y-3" aria-busy="true">
      {Array.from({ length: 4 }).map((_, index) => (
        <div key={index} className="bss-glass h-20 animate-pulse rounded-[1.25rem]" />
      ))}
    </div>
  );
}

export default function SearchPage() {
  return (
    <>
      <PageHeader
        eyebrow="Search"
        title="Search the society"
        description="Find sections, wings, divisions, events and publications across the BSS website."
      />
      <section className="relative overflow-hidden bg-background py-14 sm:py-16 dark:bg-[#0d0315]">
        <div aria-hidden="true" className="bss-glow-blue pointer-events-none absolute bottom-[-16rem] left-1/2 size-[32rem] -translate-x-1/2 blur-3xl" />
        <Container className="relative">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Search" }]} />
          <Suspense fallback={<div className="bss-glass mt-8 h-12 rounded-[1.25rem]" />}>
            <SearchField />
          </Suspense>
          <div className="mt-6">
            <Suspense fallback={<SearchSkeleton />}>
              <SearchResults />
            </Suspense>
          </div>
        </Container>
      </section>
    </>
  );
}
