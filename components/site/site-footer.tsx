import Link from "next/link";
import type { Route } from "next";
import { cacheLife } from "next/cache";
import { Mail } from "lucide-react";
import { Logo } from "@/components/site/logo";
import { getWingHref } from "@/content/wings";
import { getAllWings, getNavigation } from "@/lib/content";
import { siteConfig } from "@/lib/site";

const societySectionIds = ["about", "membership", "research", "education", "industry"] as const;
const resourceSectionIds = ["publications", "events", "more"] as const;

const footerLinkClass =
  "text-sm text-slate-600 transition-colors hover:text-violet-700 dark:text-slate-400 dark:hover:text-violet-200";

const columnHeadingClass = "text-xs font-bold tracking-[0.18em] text-violet-700/75 uppercase dark:text-violet-300/65";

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
    <footer className="relative overflow-hidden border-t border-violet-300/15 bg-background text-foreground dark:border-violet-300/10 dark:bg-[#0a0210] dark:text-slate-100">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="bss-grid-bg absolute inset-0 opacity-20" />
        <div className="bss-glow-violet absolute -top-48 left-1/3 size-[34rem] blur-3xl" />
        <div className="bss-glow-blue absolute -right-48 bottom-[-16rem] size-[30rem] blur-3xl" />
      </div>
      <div className="relative mx-auto grid w-full max-w-screen-2xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.5fr_1fr_1fr_1fr] lg:px-8">
        <div className="space-y-4">
          <Logo tone="inverse" />
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground dark:text-slate-500">{siteConfig.description}</p>
          <a
            href={`mailto:${siteConfig.contact.email}`}
            className="inline-flex items-center gap-2 text-sm font-medium text-violet-700 transition-colors hover:text-violet-600 dark:text-violet-300 dark:hover:text-violet-200"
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
              <Link href={"/membership/apply" as Route} className="inline-flex items-center gap-1.5 text-sm font-semibold text-violet-700 transition-colors hover:text-violet-600 dark:text-violet-300 dark:hover:text-violet-200">
                Join BSS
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
                Contact
              </Link>
            </li>
          </ul>
        </nav>
      </div>
      <div className="relative border-t border-border dark:border-white/8">
        <div className="mx-auto flex w-full max-w-screen-2xl flex-col gap-2 px-4 py-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8 dark:text-slate-600">
          <p>
            © {year} {siteConfig.name}. All rights reserved.
          </p>
          <p>{siteConfig.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
