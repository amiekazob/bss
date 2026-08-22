import Link from "next/link";
import type { Route } from "next";
import { cacheLife } from "next/cache";
import { Mail } from "lucide-react";
import { ChipNetwork } from "@/components/site/chip-band";
import { Logo } from "@/components/site/logo";
import { getWingHref } from "@/content/wings";
import { getAllWings, getNavigation } from "@/lib/content";
import { siteConfig } from "@/lib/site";

const societySectionIds = ["about", "research", "education", "industry", "fellowship"] as const;
const resourceSectionIds = ["publications", "events", "more"] as const;

const footerLinkClass =
  "text-sm text-zinc-400 transition-colors hover:text-white";

const columnHeadingClass = "text-xs font-bold tracking-[0.18em] text-zinc-500 uppercase";

async function getCurrentYear() {
  "use cache";
  cacheLife("hours");
  return new Date().getFullYear();
}

export async function SiteFooter() {
  const [sections, wings, year] = await Promise.all([
    getNavigation(),
    getAllWings(),
    getCurrentYear(),
  ]);

  const society = sections.filter((section) => societySectionIds.includes(section.id as never));
  const resources = sections.filter((section) => resourceSectionIds.includes(section.id as never));

  return (
    <footer className="relative overflow-hidden bg-[#0a0a0b] text-zinc-100">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 right-[-10%] size-[30rem] rounded-full bg-orange-600/10 blur-3xl" />
      </div>
      <div className="relative mx-auto grid w-full max-w-[1400px] gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.5fr_1fr_1fr_1fr] lg:px-8">
        <div className="space-y-4">
          <Logo tone="inverse" />
          <p className="max-w-sm text-sm leading-relaxed text-zinc-400">{siteConfig.description}</p>
          <a
            href={`mailto:${siteConfig.contact.email}`}
            className="inline-flex items-center gap-2 text-sm font-medium text-orange-400 transition-colors hover:text-orange-300"
          >
            <Mail className="size-4" aria-hidden="true" />
            {siteConfig.contact.email}
          </a>
        </div>
        <nav aria-label="Society">
          <h2 className={columnHeadingClass}>Society</h2>
          <ul className="mt-4 space-y-2.5">
            {society.map((section) => (
              <li key={section.id}>
                <Link href={section.href as Route} className={footerLinkClass}>
                  {section.title}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href={"/fellowship" as Route}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-orange-400 transition-colors hover:text-orange-300"
              >
                Become a Fellow
              </Link>
            </li>
          </ul>
        </nav>
        <nav aria-label="Wings and divisions">
          <h2 className={columnHeadingClass}>Wings &amp; Divisions</h2>
          <ul className="mt-4 space-y-2.5">
            {wings.map((wing) => (
              <li key={wing.id}>
                <Link href={getWingHref(wing.id) as Route} className={footerLinkClass}>
                  {wing.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Resources">
          <h2 className={columnHeadingClass}>Resources</h2>
          <ul className="mt-4 space-y-2.5">
            {resources.map((section) => (
              <li key={section.id}>
                <Link href={section.href as Route} className={footerLinkClass}>
                  {section.title}
                </Link>
              </li>
            ))}
            <li>
              <Link href={"/contact" as Route} className={footerLinkClass}>
                Contact BSS
              </Link>
            </li>
          </ul>
        </nav>
      </div>
      <div className="relative border-t border-white/8">
        <div className="mx-auto flex w-full max-w-[1400px] flex-col gap-2 px-4 py-5 text-xs text-zinc-500 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>
            © {year} {siteConfig.name}. All rights reserved.
          </p>
          <p>{siteConfig.tagline}</p>
        </div>
      </div>
      <div className="relative overflow-hidden border-t border-white/5 px-4 py-10 sm:py-12 lg:px-8">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute left-1/2 top-1/2 size-[28rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange-600/10 blur-3xl" />
        </div>
        <div className="relative mx-auto flex w-full max-w-5xl flex-col items-center gap-8 sm:flex-row sm:justify-center sm:gap-14">
          <div className="w-64 shrink-0 sm:w-80 lg:w-96">
            <ChipNetwork compact />
          </div>
          <div className="flex flex-col items-center text-center sm:items-start sm:text-left">
            <p className="text-[10px] font-bold tracking-[0.22em] text-orange-400 uppercase">
              One society, five connected wings
            </p>
            <p className="mt-3 text-4xl leading-none font-extrabold tracking-tighter text-white/[0.07] sm:text-5xl">
              Bangladesh
            </p>
            <p className="mt-2 text-xl leading-none font-extrabold tracking-tight text-white/[0.05] sm:text-3xl">
              Semiconductor Society
            </p>
            <p className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 text-[10px] font-semibold tracking-[0.14em] text-zinc-500 uppercase sm:text-xs">
              <span>{wings.length} wings</span>
              <span aria-hidden="true" className="size-1 rounded-full bg-orange-500/70" />
              <span>
                {wings.reduce((total, wing) => total + wing.divisions.length, 0)} divisions
              </span>
              <span aria-hidden="true" className="size-1 rounded-full bg-orange-500/70" />
              <span>1 national community</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
