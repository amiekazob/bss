import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowRight, CalendarDays, Newspaper } from "lucide-react";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { Container } from "@/components/site/container";
import type { ProgrammeSection } from "@/content/schema";
import { getArticleBySlug } from "@/lib/content";
import { formatDate } from "@/lib/format";
import { siteConfig } from "@/lib/site";

export async function generateMetadata({
  params,
}: PageProps<"/news/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) return {};

  return {
    title: article.title,
    description: article.excerpt,
    alternates: { canonical: `/news/${article.slug}` },
    openGraph: {
      title: `${article.title} | ${siteConfig.name}`,
      description: article.excerpt,
      url: `/news/${article.slug}`,
      type: "article",
      publishedTime: article.date,
      images: [{ url: article.image, alt: article.imageAlt }],
    },
  };
}

export default function ArticlePage({ params }: PageProps<"/news/[slug]">) {
  return (
    <Suspense fallback={<ArticleSkeleton />}>
      <ArticleContent params={params} />
    </Suspense>
  );
}

function ArticleSkeleton() {
  return (
    <div className="bg-[#f7f9fc] py-10 sm:py-14">
      <Container>
        <div className="h-4 w-40 animate-pulse rounded bg-slate-200" />
        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_0.8fr]">
          <div className="space-y-5">
            <div className="h-5 w-44 animate-pulse rounded bg-slate-200" />
            <div className="h-28 max-w-3xl animate-pulse rounded bg-slate-200" />
            <div className="h-16 max-w-2xl animate-pulse rounded bg-slate-200" />
          </div>
          <div className="aspect-[4/3] animate-pulse rounded-[1.25rem] bg-slate-200" />
        </div>
      </Container>
    </div>
  );
}

function NewsArticleBody({ sections }: { sections: readonly ProgrammeSection[] }) {
  return (
    <article className="max-w-3xl">
      {sections.map((section, sectionIndex) => (
        <section
          key={section.heading}
          id={`article-section-${sectionIndex}`}
          className={sectionIndex > 0 ? "mt-12 border-t border-border pt-10" : undefined}
        >
          <h2 className="font-display text-2xl font-bold tracking-tight text-[#0d213b] sm:text-3xl">
            {section.heading}
          </h2>
          {section.paragraphs?.map((paragraph, paragraphIndex) => (
            <p
              key={paragraph}
              className={
                paragraphIndex === 0
                  ? "mt-5 text-lg leading-[1.85] text-slate-700 sm:text-xl"
                  : "mt-5 text-base leading-[1.9] text-slate-600"
              }
            >
              {paragraph}
            </p>
          ))}
          {section.bullets && section.bullets.length > 0 ? (
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {section.bullets.map((bullet) => (
                <li
                  key={bullet}
                  className="border-l-2 border-orange-500 bg-orange-50/60 px-4 py-3 text-sm leading-relaxed text-slate-700"
                >
                  {bullet}
                </li>
              ))}
            </ul>
          ) : null}
        </section>
      ))}
    </article>
  );
}

function ArticleAside({ sections }: { sections: readonly ProgrammeSection[] }) {
  return (
    <aside className="hidden lg:block">
      <div className="sticky top-28 border-l border-border pl-6">
        <p className="text-[10px] font-bold tracking-[0.18em] text-orange-700 uppercase">
          In this story
        </p>
        <ol className="mt-4 space-y-3">
          {sections.map((section, index) => (
            <li key={section.heading}>
              <a
                href={`#article-section-${index}`}
                className="text-sm font-semibold leading-snug text-slate-600 transition-colors hover:text-orange-700"
              >
                {section.heading}
              </a>
            </li>
          ))}
        </ol>
        <div className="mt-8 border-t border-border pt-5">
          <p className="text-[10px] font-bold tracking-[0.18em] text-orange-700 uppercase">
            More updates
          </p>
          <Link
            href="/more/news-updates"
            className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0d213b] transition-colors hover:text-orange-700"
          >
            All news &amp; updates
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </aside>
  );
}

async function ArticleContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) notFound();

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    image: `${siteConfig.url}${article.image}`,
    datePublished: article.date,
    author: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    mainEntityOfPage: `${siteConfig.url}/news/${article.slug}`,
  };

  return (
    <>
      <section className="border-b border-border bg-[#f7f9fc]">
        <Container className="py-8 sm:py-10 lg:py-14">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "News & Updates", href: "/more/news-updates" },
              { label: article.title },
            ]}
          />
          <div className="mt-10 grid items-end gap-10 lg:grid-cols-[1fr_0.82fr] lg:gap-14">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[10px] font-bold tracking-[0.16em] uppercase">
                <span className="inline-flex items-center gap-1.5 text-orange-700">
                  <Newspaper className="size-3.5" aria-hidden="true" />
                  {article.kicker}
                </span>
                <span className="text-slate-300" aria-hidden="true">/</span>
                <span className="inline-flex items-center gap-1.5 text-slate-500">
                  <CalendarDays className="size-3.5" aria-hidden="true" />
                  {formatDate(article.date)}
                </span>
              </div>
              <h1 className="mt-5 max-w-4xl font-display text-4xl leading-[1.05] font-bold tracking-[-0.045em] text-[#0d213b] sm:text-5xl lg:text-[4.25rem]">
                {article.title}
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-600 sm:text-xl">
                {article.excerpt}
              </p>
              <div className="mt-7 flex items-center gap-3 border-t border-border pt-4 text-xs text-slate-500">
                <span className="font-bold text-[#0d213b]">Bangladesh Semiconductor Society</span>
                <span aria-hidden="true">·</span>
                <span>News desk</span>
              </div>
            </div>
            <figure className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem] border border-slate-200 bg-slate-200 shadow-[0_20px_60px_rgb(13_33_59_/_0.12)]">
              <Image
                src={article.image}
                alt={article.imageAlt}
                fill
                priority
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
              />
              <figcaption className="absolute right-3 bottom-3 rounded-md bg-[#0d213b]/80 px-2.5 py-1 text-[9px] font-semibold tracking-wide text-white uppercase backdrop-blur">
                Semiconductor technology
              </figcaption>
            </figure>
          </div>
        </Container>
      </section>
      <section className="bg-white py-12 sm:py-16 lg:py-20">
        <Container>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd).replace(/</g, "\\u003c") }}
          />
          <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_15rem] lg:gap-16">
            <NewsArticleBody sections={article.body} />
            <ArticleAside sections={article.body} />
          </div>
        </Container>
      </section>
    </>
  );
}
