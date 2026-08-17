import Link from "next/link";
import type { Route } from "next";
import { ArrowRight } from "lucide-react";
import { AboutPage } from "@/components/site/about-page";
import type { structuredSections } from "@/content/structured-sections";
import { Reveal } from "@/components/site/reveal";

type SectionData = (typeof structuredSections)[keyof typeof structuredSections];

export function StructuredSectionPage({ section }: { section: SectionData }) {
  return (
    <AboutPage eyebrow={section.title} title={section.title} description={section.description}>
      <StructuredSectionCards section={section} />
    </AboutPage>
  );
}

export function StructuredSectionCards({ section }: { section: SectionData }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {section.sections.map(([title, items], index) => {
          const href = `/${section.title.toLowerCase().includes("education") ? "education" : section.title.toLowerCase().includes("research") ? "research" : section.title.toLowerCase().includes("industry") ? "industry" : section.title.toLowerCase().includes("event") ? "events" : section.title.toLowerCase().includes("publication") ? "publications" : section.title.toLowerCase().includes("opportun") ? "more/opportunities" : "more/resources"}/${title.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`;
          return (
            <Reveal key={title} delay={(index % 3) * 0.05}>
              <Link href={href as Route} className="group bss-glass flex h-full flex-col rounded-[1.25rem] p-6 transition-all hover:-translate-y-0.5 hover:border-violet-300/25">
                <h2 className="text-base leading-snug font-bold text-foreground dark:text-slate-100">{title}</h2>
                {items.length > 0 ? <ul className="mt-4 flex-1 space-y-2 border-t border-border pt-4 text-sm text-muted-foreground dark:border-white/8 dark:text-slate-500">{items.map((item) => <li key={item}>{item}</li>)}</ul> : <p className="mt-3 flex-1 text-sm text-muted-foreground dark:text-slate-500">Explore resources in this area.</p>}
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-violet-700 dark:text-violet-300">Explore <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" /></span>
              </Link>
            </Reveal>
          );
        })}
    </div>
  );
}
