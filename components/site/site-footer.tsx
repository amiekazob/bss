import Link from "next/link";
import type { Route } from "next";
import { cacheLife } from "next/cache";
import { ChipNetwork } from "@/components/site/chip-band";
import { siteConfig } from "@/lib/site";

const exploreLinks = [
  ["About BSS", "/about"],
  ["Research Areas", "/research/research-areas"],
  ["Fellowship", "/fellowship"],
  ["Stay Informed", "/stay-informed"],
  ["Get Involved", "/get-involved"],
] as const;

const footerLinkClass = "text-base leading-8 text-zinc-200 transition-colors hover:text-white";

const columnHeadingClass = "text-sm font-bold tracking-[0.14em] text-[#e5bd55] uppercase";

async function getCurrentYear() {
  "use cache";
  cacheLife("hours");
  return new Date().getFullYear();
}

export async function SiteFooter() {
  const year = await getCurrentYear();

  return (
    <footer className="site-footer relative overflow-hidden bg-[#122a4d] text-zinc-100">
      <div className="relative mx-auto grid w-full max-w-[1400px] gap-10 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-[minmax(250px,0.85fr)_minmax(190px,0.7fr)_minmax(360px,1.45fr)] lg:gap-12 lg:px-8 lg:py-14">
        <div className="flex items-center justify-center sm:col-span-2 lg:col-span-1">
          <div className="w-full max-w-sm overflow-x-clip">
            <ChipNetwork compact />
          </div>
        </div>
        <nav aria-label="Explore BSS">
          <h2 className={columnHeadingClass}>Explore</h2>
          <ul className="mt-4 space-y-1">
            {exploreLinks.map(([label, href]) => (
              <li key={href}>
                <Link href={href as Route} className={footerLinkClass}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <section aria-labelledby="footer-office-heading" className="sm:col-span-2 lg:col-span-1">
          <h2 id="footer-office-heading" className={columnHeadingClass}>Corporate Office</h2>
          <address className="mt-4 max-w-xl not-italic text-base leading-7 text-zinc-200">
            3/D, Kabbokosh Building
            <br />
            Kawran Bazar, Opposite the Directorate General of Family Planning (DGFP)
            <br />
            Ministry of Health and Family Welfare
            <br />
            Dhaka–1215, Bangladesh
          </address>
          <a
            href={`mailto:${siteConfig.contact.email}`}
            className="mt-5 inline-block text-base text-zinc-100 transition-colors hover:text-[#e5bd55]"
          >
            {siteConfig.contact.email}
          </a>
          <a
            href="https://www.google.com/maps/search/?api=1&query=3%2FD%2C%20Kabbokosh%20Building%2C%20Kawran%20Bazar%2C%20Dhaka%201215%2C%20Bangladesh"
            target="_blank"
            rel="noreferrer"
            className="mt-5 block w-fit text-base text-zinc-100 underline decoration-white/40 underline-offset-4 transition-colors hover:text-[#e5bd55]"
          >
            View office location
          </a>
        </section>
      </div>
      <div className="relative border-t border-white/8">
        <div className="mx-auto flex w-full max-w-[1400px] flex-col gap-2 px-4 py-5 text-xs text-zinc-500 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>
            © {year} {siteConfig.name}. All rights reserved.
          </p>
          <p>Dhaka, Bangladesh</p>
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
