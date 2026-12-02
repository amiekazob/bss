import Link from "next/link";
import type { Route } from "next";
import Image from "next/image";
import { ArrowRight, Newspaper } from "lucide-react";
import { AboutReferenceLayout } from "@/components/site/about-page";
import { Reveal } from "@/components/site/reveal";
import { getArticlesByCategory } from "@/content/articles";
import { structuredSections } from "@/content/structured-sections";
import { formatDate } from "@/lib/format";
import type { SectionRoot } from "@/components/site/section-index";

const updatesConfig: Record<SectionRoot, { title: string; description: string }> = {
  education: {
    title: "Education & Training Updates",
    description: "Announcements from BSS education, training and professional development programmes.",
  },
};

export function UpdatesListing({ root }: { root: SectionRoot }) {
  const config = updatesConfig[root];
  const section = structuredSections[root];
  const articles = getArticlesByCategory(root);

  return (
    <AboutReferenceLayout
      title={config.title}
      description={config.description}
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: section.title, href: `/${root}` },
        { label: config.title },
      ]}
    >
      {articles.length === 0 ? (
        <div className="max-w-[760px] border-y border-[#e4ded7] py-10 text-center sm:py-14">
          <Newspaper className="mx-auto size-8 text-orange-500" aria-hidden="true" />
          <p className="mt-4 font-serif text-2xl font-medium text-[#171b27]">
            No updates published yet
          </p>
          <p className="mx-auto mt-3 max-w-md text-[15px] leading-[27px] text-[#657188]">
            New announcements will appear here as the society publishes them.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-x-16">
          {articles.map((article, index) => (
            <Reveal key={article.id} delay={(index % 2) * 0.06}>
              <article className="grid gap-5 border-t border-[#e4ded7] py-7 sm:grid-cols-[14rem_minmax(0,1fr)] sm:gap-8 sm:py-9">
                <Link
                  href={`/news/${article.slug}` as Route}
                  className="group relative block aspect-[16/10] overflow-hidden rounded-md bg-[#f2efe3]"
                >
                  <Image
                    src={article.image}
                    alt={article.imageAlt}
                    fill
                    sizes="(min-width: 640px) 224px, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </Link>
                <div className="min-w-0">
                  <p className="text-[10px] font-bold tracking-[0.16em] text-orange-700 uppercase">
                    {article.kicker}
                  </p>
                  <h2 className="mt-2 font-serif text-[24px] leading-tight font-medium tracking-[-0.035em] text-[#171b27] sm:text-[30px]">
                    <Link href={`/news/${article.slug}` as Route} className="hover:text-orange-700">
                      {article.title}
                    </Link>
                  </h2>
                  <p className="mt-3 max-w-[650px] text-[15px] leading-[27px] text-[#657188]">
                    {article.excerpt}
                  </p>
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                    <p className="text-xs text-[#657188]">{formatDate(article.date)}</p>
                    <Link
                      href={`/news/${article.slug}` as Route}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-orange-700 hover:text-orange-600"
                    >
                      Read
                      <ArrowRight className="size-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      )}
    </AboutReferenceLayout>
  );
}
