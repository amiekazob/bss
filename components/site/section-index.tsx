import Link from "next/link";
import type { Route } from "next";
import { ArrowRight, Newspaper } from "lucide-react";
import { AboutReferenceLayout } from "@/components/site/about-page";
import { Reveal } from "@/components/site/reveal";
import { getArticlesByCategory } from "@/content/articles";
import { getProgrammePage } from "@/content/programmes";
import { getStructuredParams, structuredSections } from "@/content/structured-sections";
import { formatDate } from "@/lib/format";

export type SectionRoot = "education";

const updatesConfig: Record<
  SectionRoot,
  { slug: string; title: string; description: string }
> = {
  education: {
    slug: "education-and-training-updates",
    title: "Education & Training Updates",
    description: "Announcements from BSS education, training and professional development activity.",
  },
};

export function SectionIndex({ root }: { root: SectionRoot }) {
  const section = structuredSections[root];
  const updates = updatesConfig[root];
  const programmes = getStructuredParams(root)
    .map(({ slug }) => getProgrammePage(slug))
    .filter(
      (programme): programme is NonNullable<typeof programme> =>
        programme !== undefined && programme.slug !== updates.slug,
    );
  const articles = getArticlesByCategory(root);
  const [featured] = articles;

  return (
    <AboutReferenceLayout
      title={section.title}
      description={section.description}
      breadcrumbs={[{ label: "Home", href: "/" }, { label: section.title }]}
    >
      {featured ? (
        <Reveal>
          <article className="max-w-[760px] border-y border-[#e4ded7] py-7 sm:py-9">
            <p className="inline-flex items-center gap-1.5 text-[10px] font-bold tracking-[0.16em] text-orange-700 uppercase">
              <Newspaper className="size-3.5" aria-hidden="true" />
              {featured.kicker}
            </p>
            <h2 className="mt-3 font-serif text-[27px] leading-tight font-medium tracking-[-0.035em] text-[#171b27] sm:text-[34px]">
              <Link href={`/news/${featured.slug}` as Route} className="hover:text-orange-700">
                {featured.title}
              </Link>
            </h2>
            <p className="mt-4 max-w-[650px] text-[15px] leading-[27px] text-[#657188]">
              {featured.excerpt}
            </p>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs text-[#657188]">{formatDate(featured.date)}</p>
              <Link
                href={`/news/${featured.slug}` as Route}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-orange-700 hover:text-orange-600"
              >
                Read update
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </article>
        </Reveal>
      ) : null}

      <div className="mt-10 grid grid-cols-1 gap-x-16 md:grid-cols-2">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-3 md:col-span-2">
          <div>
            <p className="text-[10px] font-bold tracking-[0.16em] text-orange-700 uppercase">
              Programme areas
            </p>
            <h2 className="mt-2 font-serif text-[30px] leading-tight font-medium tracking-[-0.035em] text-[#171b27] sm:text-[36px]">
              Explore the section
            </h2>
          </div>
          <Link
            href={`/${root}/${updates.slug}` as Route}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-orange-700 hover:text-orange-600"
          >
            {updates.title}
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
        {programmes.map((programme, index) => (
          <Reveal
            key={programme.id}
            delay={(index % 2) * 0.06}
            className={index === programmes.length - 1 ? "md:col-span-2 md:max-w-[760px]" : undefined}
          >
            <article className="border-t border-[#e4ded7] py-7 sm:py-9">
              <h3 className="font-serif text-[23px] leading-[1.12] font-medium tracking-[-0.035em] text-[#171b27] md:text-[30px]">
                <Link href={`/${root}/${programme.slug}` as Route} className="hover:text-orange-700">
                  {programme.title}
                </Link>
              </h3>
              <p className="mt-4 max-w-[520px] text-[15px] leading-[27px] text-[#657188]">
                {programme.tagline}
              </p>
              <Link
                href={`/${root}/${programme.slug}` as Route}
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-orange-700 hover:text-orange-600"
              >
                Explore
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </article>
          </Reveal>
        ))}
      </div>
    </AboutReferenceLayout>
  );
}
