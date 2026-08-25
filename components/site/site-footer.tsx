import Link from "next/link";
import type { Route } from "next";
import { cacheLife } from "next/cache";
import { ChipNetwork } from "@/components/site/chip-band";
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
        <div className="absolute bottom-[-16rem] left-[-8rem] size-[36rem] rounded-full bg-orange-600/15 blur-3xl" />
        <div className="absolute right-[-10rem] top-[-10rem] size-[28rem] rounded-full bg-orange-600/8 blur-3xl" />
      </div>
      <div className="relative mx-auto grid w-full max-w-[1400px] gap-14 px-4 py-16 sm:px-6 lg:grid-cols-[1.15fr_1fr] lg:px-8">
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
          <div className="w-full max-w-sm">
            <ChipNetwork compact />
          </div>
          <p className="mt-8 max-w-sm text-sm leading-relaxed text-zinc-400">
            {siteConfig.description}
          </p>
        </div>
        <div className="grid gap-10 sm:grid-cols-3">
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
            <h2 className={columnHeadingClass}>Wings</h2>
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
      </div>
      <div className="relative border-t border-white/8">
        <div className="mx-auto flex w-full max-w-[1400px] flex-col gap-2 px-4 py-5 text-xs text-zinc-500 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>
            © {year} {siteConfig.name}. All rights reserved.
          </p>
          <p>{siteConfig.tagline}</p>
        </div>
      </div>
      <div aria-hidden="true" className="relative select-none overflow-hidden px-1 pb-6 pt-2">
        <p className="font-display flex flex-col items-center text-center font-bold tracking-[-0.02em] text-white/[0.12] uppercase leading-none sm:hidden">
          <span className="bss-glitch text-[12vw]" data-text="Bangladesh">
            Bangladesh
          </span>
          <span className="bss-glitch mt-2 text-[6.8vw]" data-text="Semiconductor Society">
            Semiconductor Society
          </span>
        </p>
        <p
          className="bss-glitch font-display hidden w-full whitespace-nowrap text-center text-[5vw] leading-none font-bold tracking-[-0.02em] text-white/[0.12] uppercase sm:block"
          data-text="Bangladesh Semiconductor Society"
        >
          Bangladesh Semiconductor Society
        </p>
      </div>
    </footer>
  );
}
