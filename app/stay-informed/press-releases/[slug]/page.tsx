import type { Metadata } from "next";
import Link from "next/link";
import type { Route } from "next";
import { ArrowLeft, ArrowRight, CalendarDays, FileText } from "lucide-react";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { Container } from "@/components/site/container";
import { pressReleaseContent } from "@/content/news";
import { formatDate } from "@/lib/format";
import { siteConfig } from "@/lib/site";
import { notFound } from "next/navigation";
import { withSeoMetadata } from "@/lib/seo";

async function getPressRelease(slug: string) {
  return pressReleaseContent.find((release) => release.slug === slug);
}

export function generateStaticParams() {
  return pressReleaseContent.map((release) => ({ slug: release.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/stay-informed/press-releases/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const release = await getPressRelease(slug);
  if (!release) return {};

  return withSeoMetadata({
    title: release.title,
    description: release.excerpt,
    alternates: { canonical: release.href },
    openGraph: {
      title: `${release.title} | ${siteConfig.name}`,
      description: release.excerpt,
      url: release.href,
      type: "article",
      publishedTime: new Date(release.publishedAt).toISOString(),
    },
  });
}

export default async function PressReleaseDetailPage({
  params,
}: PageProps<"/stay-informed/press-releases/[slug]">) {
  const { slug } = await params;
  const release = await getPressRelease(slug);
  if (!release) notFound();

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: release.title,
    description: release.excerpt,
    datePublished: new Date(release.publishedAt).toISOString(),
    identifier: release.releaseNumber,
    author: { "@id": `${siteConfig.url}/#organization` },
    publisher: { "@id": `${siteConfig.url}/#organization` },
    mainEntityOfPage: `${siteConfig.url}${release.href}`,
  };

  return (
    <>
      <div className="bg-white py-3 sm:py-4">
        <Container>
          <Breadcrumbs
            className="reference-hero-breadcrumbs"
            items={[
              { label: "Home", href: "/" },
              { label: "Stay Informed", href: "/stay-informed" },
              { label: "Press Release", href: "/stay-informed/press-releases" },
              { label: release.title },
            ]}
          />
        </Container>
      </div>

      <article className="bg-white pt-8 pb-16 sm:pt-12 sm:pb-20">
        <Container>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd).replace(/</g, "\\u003c") }}
          />
          <div className="mx-auto max-w-[820px]">
            <header className="border-b border-[#e4ded7] pb-7 sm:pb-9">
              <p className="text-[10px] font-bold tracking-[0.18em] text-orange-700 uppercase sm:text-xs">
                Bangladesh Semiconductor Society · Official Press Release
              </p>
              <h1 className="mt-4 font-serif text-[34px] leading-[1.12] font-medium tracking-[-0.035em] text-[#122a4d] sm:text-[48px]">
                {release.title}
              </h1>
              <p className="mt-4 text-base leading-[1.75] text-[#657188] sm:text-lg">
                {release.excerpt}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 text-xs font-medium text-[#657188]">
                <span className="inline-flex items-center gap-2">
                  <CalendarDays className="size-4" aria-hidden="true" />
                  {formatDate(release.publishedAt)}
                </span>
                <span className="inline-flex items-center gap-2">
                  <FileText className="size-4" aria-hidden="true" />
                  Release No. {release.releaseNumber}
                </span>
                <span>{release.dateline}</span>
              </div>
            </header>

            <div className="mt-8 space-y-9 sm:mt-10 sm:space-y-11">
              {release.sections.map((section) => (
                <section key={section.heading}>
                  <h2 className="font-serif text-[23px] leading-tight font-medium tracking-[-0.025em] text-[#171b27] sm:text-[28px]">
                    {section.heading}
                  </h2>
                  <div className="mt-4 space-y-4 text-[16px] leading-[1.85] text-[#4f5e72] sm:text-[17px]">
                    {section.paragraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                </section>
              ))}
            </div>

            <footer className="mt-10 border-t border-[#e4ded7] pt-6 sm:mt-12">
              <p className="text-sm leading-relaxed text-[#657188]">
                Media and general enquiries can be directed to the Bangladesh Semiconductor Society.
              </p>
              <Link
                href={"/get-involved/contact-us" as Route}
                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#122a4d] hover:text-orange-700"
              >
                Contact BSS <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </footer>

            <Link
              href={"/stay-informed/press-releases" as Route}
              className="mt-10 inline-flex items-center gap-2 border-t border-[#e4ded7] pt-5 text-sm font-semibold text-[#122a4d] hover:text-orange-700 sm:mt-12"
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
              All press releases
            </Link>
          </div>
        </Container>
      </article>
    </>
  );
}
