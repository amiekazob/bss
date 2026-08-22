import type { Metadata } from "next";
import Link from "next/link";
import type { Route } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { Container } from "@/components/site/container";
import { PageHeader } from "@/components/site/page-header";
import { RichBody } from "@/components/site/rich-content";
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
    <div className="bg-white py-14">
      <div className="mx-auto w-full max-w-screen-2xl px-4 sm:px-6 lg:px-8">
        <div className="bss-glass h-40 animate-pulse rounded-[1.5rem]" />
        <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_16rem]">
          <div className="space-y-4">
            <div className="bss-glass h-48 animate-pulse rounded-[1.25rem]" />
            <div className="bss-glass h-48 animate-pulse rounded-[1.25rem]" />
          </div>
          <div className="bss-glass h-40 animate-pulse rounded-[1.25rem]" />
        </div>
      </div>
    </div>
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
      <PageHeader eyebrow={article.kicker} title={article.title} description={article.excerpt} />
      <section className="bg-white py-14 sm:py-16">
        <Container>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd).replace(/</g, "\\u003c") }}
          />
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "News & Updates", href: "/more/news-updates" },
              { label: article.title },
            ]}
          />
          <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_16rem]">
            <div className="min-w-0">
              <p className="mb-5 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                {formatDate(article.date)}
              </p>
              <RichBody sections={article.body} />
            </div>
            <aside className="hidden lg:block">
              <div className="bss-glass sticky top-28 rounded-[1.25rem] p-5">
                <p className="text-[10px] font-bold tracking-[0.16em] text-violet-700 uppercase">
                  More updates
                </p>
                <Link
                  href={"/more/news-updates" as Route}
                  className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-violet-700 hover:text-violet-600"
                >
                  All news &amp; updates
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
            </aside>
          </div>
        </Container>
      </section>
    </>
  );
}
