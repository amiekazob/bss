import type { Metadata } from "next";
import type { Route } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowRight, CalendarDays, Newspaper } from "lucide-react";
import { Container } from "@/components/site/container";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { PageHeader } from "@/components/site/page-header";
import { ArticleShareToolbar } from "@/components/site/article-share-toolbar";
import { ArticleContentsNav } from "@/components/site/article-contents-nav";
import { ArticleReadingIndicator } from "@/components/site/article-reading-indicator";
import { ArticleScrollToTop } from "@/components/site/article-scroll-to-top";
import type { ArticleSource, ProgrammeSection } from "@/content/schema";
import { getArticleBySlug } from "@/lib/content";
import { getArticleSeoTags, getArticleSection, getArticleSeoTitle } from "@/lib/article-seo";
import { formatDate } from "@/lib/format";
import { siteConfig } from "@/lib/site";
import { withSeoMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: PageProps<"/news/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) return {};
  const articleUrl = new URL(`/news/${article.slug}`, siteConfig.url).toString();
  const socialImageUrl = new URL(
    `/news/${article.slug}/opengraph-image`,
    siteConfig.url,
  ).toString();
  const articleTags = getArticleSeoTags(article);
  const articleSection = getArticleSection(article);
  return withSeoMetadata({
    title: { absolute: getArticleSeoTitle(article) },
    description: article.excerpt,
    alternates: { canonical: articleUrl },
    openGraph: {
      title: article.title,
      description: article.excerpt,
      url: articleUrl,
      type: "article",
      siteName: siteConfig.name,
      locale: "en_BD",
      publishedTime: new Date(article.date).toISOString(),
      section: articleSection,
      tags: articleTags,
      images: [{ url: socialImageUrl, alt: article.imageAlt, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.excerpt,
      images: [{ url: socialImageUrl, alt: article.imageAlt }],
    },
  });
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
    <div className="bg-[#f8f5ee] py-10 sm:py-14">
      <Container>
        <div className="h-4 w-40 animate-pulse rounded bg-slate-200" />
        <div className="mt-10 aspect-[16/9] w-full animate-pulse rounded-[1.5rem] bg-slate-200 sm:aspect-[21/9]" />
        <div className="mt-10 max-w-4xl space-y-5">
          <div className="h-5 w-44 animate-pulse rounded bg-slate-200" />
          <div className="h-28 max-w-3xl animate-pulse rounded bg-slate-200" />
          <div className="h-16 max-w-2xl animate-pulse rounded bg-slate-200" />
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
          {section.blocks ? (
            <div>
              {section.blocks.map((block, blockIndex) => {
                if (block.type === "paragraph") {
                  return (
                    <p
                      key={`${section.heading}-paragraph-${blockIndex}`}
                      className={`${blockIndex === 0 ? "mt-5 text-lg sm:text-xl" : "mt-5 text-base"} leading-[1.9] ${
                        block.bold ? "font-semibold text-slate-700" : "text-slate-600"
                      }`}
                    >
                      {block.text}
                    </p>
                  );
                }

                if (block.type === "subheading") {
                  return (
                    <h3
                      key={`${section.heading}-subheading-${blockIndex}`}
                      className="mt-8 font-display text-xl font-bold tracking-tight text-[#0d213b] sm:text-2xl"
                    >
                      {block.text}
                    </h3>
                  );
                }

                if (block.type === "list") {
                  const List = block.ordered ? "ol" : "ul";
                  return (
                    <List
                      key={`${section.heading}-list-${blockIndex}`}
                      className={`mt-5 grid gap-3 ${block.ordered ? "list-decimal pl-6" : "sm:grid-cols-2"}`}
                    >
                      {block.items.map((item, itemIndex) => (
                        <li
                          key={`${blockIndex}-${itemIndex}`}
                          className="border-l-2 border-orange-500 bg-orange-50/60 px-4 py-3 text-sm leading-relaxed text-slate-700"
                        >
                          {item}
                        </li>
                      ))}
                    </List>
                  );
                }

                return (
                  <div
                    key={`${section.heading}-table-${blockIndex}`}
                    role="region"
                    aria-label={`Scrollable table in ${section.heading}`}
                    tabIndex={0}
                    className="my-7 max-w-full overflow-x-auto rounded-xl border border-slate-200 bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b18c41]"
                  >
                    <table className="w-full min-w-[34rem] border-collapse text-left text-sm leading-relaxed text-slate-700 sm:text-base">
                      <thead className="bg-[#0d213b] text-white">
                        <tr>
                          {block.headers.map((header) => (
                            <th key={header} scope="col" className="whitespace-nowrap border-b border-white/15 px-4 py-3 font-semibold">
                              {header}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {block.rows.map((row, rowIndex) => (
                          <tr key={`${section.heading}-row-${rowIndex}`} className={rowIndex % 2 === 0 ? "bg-slate-50" : "bg-white"}>
                            {row.map((cell, cellIndex) => (
                              <td key={`${rowIndex}-${cellIndex}`} className="border-b border-slate-200 px-4 py-3 align-top last:border-b-0">
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                );
              })}
            </div>
          ) : (
            <>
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
            </>
          )}
        </section>
      ))}
    </article>
  );
}

function ArticleSources({ sources }: { sources: readonly ArticleSource[] }) {
  if (sources.length === 0) return null;

  return (
    <section id="article-sources" className="mt-14 max-w-3xl border-t border-border pt-8">
      <h2 className="font-display text-xl font-bold tracking-tight text-[#0d213b] sm:text-2xl">
        Sources &amp; Further Reading
      </h2>
      <ol className="mt-5 space-y-4">
        {sources.map((source) => (
          <li key={source.url} className="border-l-2 border-[#b18c41] pl-4">
            <a
              href={source.url}
              target="_blank"
              rel="noreferrer"
              className="font-semibold leading-snug text-[#122a4d] underline decoration-[#b18c41]/60 underline-offset-4 transition-colors hover:text-[#c2410c]"
            >
              {source.title}
            </a>
            <p className="mt-1 text-sm text-slate-500">{source.publisher}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

function getArticleReadTime(sections: readonly ProgrammeSection[]) {
  const words: string[] = [];

  for (const section of sections) {
    words.push(section.heading);

    if (section.blocks?.length) {
      for (const block of section.blocks) {
        if (block.type === "paragraph" || block.type === "subheading") {
          words.push(block.text);
        } else if (block.type === "list") {
          words.push(...block.items);
        } else {
          words.push(...block.headers, ...block.rows.flat());
        }
      }
      continue;
    }

    words.push(...(section.paragraphs ?? []), ...(section.bullets ?? []));
  }

  const wordCount = words.join(" ").trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(wordCount / 220));
}

function ArticleAside({
  sections,
  archiveHref,
  archiveHeading,
  archiveLabel,
  hasSources,
  animateActiveSection = false,
}: {
  sections: readonly ProgrammeSection[];
  archiveHref: string;
  archiveHeading: string;
  archiveLabel: string;
  hasSources: boolean;
  animateActiveSection?: boolean;
}) {
  return (
    <aside className="hidden lg:block">
      <div className={`${animateActiveSection ? "sticky top-[172px] sm:top-[184px]" : "sticky top-28"} border-l border-border pl-6`}>
        {animateActiveSection ? (
          <ArticleContentsNav sections={sections} />
        ) : (
          <>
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
          </>
        )}
        {hasSources && (
          <div className="mt-8 border-t border-border pt-5">
            <a href="#article-sources" className="text-sm font-semibold leading-snug text-slate-600 transition-colors hover:text-orange-700">
              Sources &amp; further reading
            </a>
          </div>
        )}
        <div className="mt-8 border-t border-border pt-5">
          <p className="text-[10px] font-bold tracking-[0.18em] text-orange-700 uppercase">
            {archiveHeading}
          </p>
          <Link
            href={archiveHref as Route}
            className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0d213b] transition-colors hover:text-orange-700"
          >
            {archiveLabel}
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

  const isNews = article.category === "news";
  const isInsight = article.insightTopic !== undefined;
  const isOpinion = article.editorialType === "opinion";
  const usesEditorialReadingLayout = true;
  const isOpenAiLogoCover = article.image === "/images/article-openai-logo-cover-v3.png";
  const isNistTrumpCover = article.image === "/images/insight-trump-tsmc-investment-whitehouse-2026.jpg";
  const isNvidiaJensenCover = article.image === "/images/jensen-huang-sc18-raysonho-cc0.jpg";
  const isAsmlHeadquartersCover = article.image === "/images/asml-headquarters-campus-editorial.jpg";
  const isNetherlandsTalentCover = article.image === "/images/netherlands-key-minister-sjoerd-sjoerdsma-cc-by-sa-4.jpg";
  const isChinaNetherlandsSupplyCover = article.image === "/images/china-netherlands-chip-supply-chain-dialogue-ai.png";
  const isNetherlandsPhotonicCover = article.image === "/images/netherlands-photonic-chip-pilot-line-ai.png";
  const isSemiconJapanArenaCover = article.image === "/images/semicon-japan-title-only.png";
  const isNextGenerationDragonCover = article.image === "/images/article-next-generation-semiconductor-dragons.png";
  const isRapidusIimCover = article.image === "/images/rapidus-iim-1-fab-under-construction-commons.jpg";
  const isChipBloodbathCover = article.image === "/images/insight-chip-export-loopholes-bloodbath-ai.png";
  const isUsChinaChipClashCover = article.image === "/images/insight-us-china-chip-clash-ai-editorial-2026.png";
  const isSingaporeSemiconductorCover = article.image === "/images/lawrence-wong-josep-borrell-eu-cc-by-4.jpg";
  const isSamsungLeadershipCover = article.image === "/images/samsung-digital-complex-suwon-grzegorz-sokol-cc-by-3.jpg";
  const isMalaysiaAmirHamzahCover = article.image === "/images/insight-malaysia-amir-hamzah-japan-embassy-cc-by-4-cropped.jpg";
  const isJapanPrimeMinisterCover = article.image === "/images/japan-pm-sanae-takaichi-2025-cc-by-4.jpg";
  const isSemiFoundationChallengeCover = article.image === "/images/semi-foundation-official-color-lockup.jpg";
  const isNistPressRelease = article.slug === "trump-administration-secures-an-additional-100-billion-us-semiconductor-manufacturing-investment-for-a-total-of-265-billion-from-tsmc";
  const isIndiaInvestmentModiCover = article.image === "/images/india-modi-rising-northeast-investors-summit-2025.jpg";
  const archiveTitle = isNews
    ? "News & Updates"
    : isInsight
      ? "Semiconductor Insights"
      : isOpinion
        ? "Opinion"
        : "Semiconductor Articles";
  const archiveHref = isNews
    ? "/stay-informed/news-updates"
    : isInsight
      ? "/stay-informed/semiconductor-insights"
      : isOpinion
        ? "/stay-informed/articles?editorialType=opinion"
        : "/stay-informed/articles";
  const archiveHeading = isNews
    ? "More updates"
    : isInsight
      ? "More global briefings"
      : isOpinion
        ? "More opinions"
        : "More articles";
  const archiveLabel = isNews
    ? "All news & updates"
    : isInsight
      ? "All semiconductor insights"
      : isOpinion
        ? "All opinions"
        : "All semiconductor articles";

  const articleUrl = new URL(`/news/${article.slug}`, siteConfig.url).toString();
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": isNews ? "NewsArticle" : isOpinion ? "BlogPosting" : "Article",
    "@id": `${articleUrl}#article`,
    url: articleUrl,
    headline: article.title,
    description: article.excerpt,
    image: [new URL(article.image, siteConfig.url).toString()],
    datePublished: new Date(article.date).toISOString(),
    articleSection: getArticleSection(article),
    keywords: getArticleSeoTags(article),
    inLanguage: "en",
    isAccessibleForFree: true,
    author: { "@id": `${siteConfig.url}/#organization` },
    publisher: { "@id": `${siteConfig.url}/#organization` },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": articleUrl,
    },
  };
  return (
    <>
      {usesEditorialReadingLayout ? (
        <section className="bg-white pt-5 sm:pt-7">
          <Container>
            <Breadcrumbs
              className="mb-7"
              items={[
                { label: "Home", href: "/" },
                { label: "Stay Informed", href: "/stay-informed" },
                { label: archiveTitle, href: archiveHref },
                { label: article.title },
              ]}
            />
            <header className="mx-auto max-w-5xl border-b border-[#e4ded7] pb-7 text-center sm:pb-9">
              <h1 className="mx-auto max-w-5xl text-[clamp(2.1rem,4.2vw,3.75rem)] leading-[1.08] font-semibold tracking-[-0.04em] text-[#122a4d]">
                {article.title}
              </h1>
              <p className="mx-auto mt-4 max-w-3xl text-base leading-relaxed text-[#657188] sm:text-lg sm:leading-8">
                {article.excerpt}
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 border-t border-[#e4ded7] pt-4 text-xs text-[#657188]">
                <span className="font-bold text-[#122a4d]">Bangladesh Semiconductor Society</span>
                <span aria-hidden="true">·</span>
                <span>{isNews ? "News desk" : "BSS editorial desk"}</span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1.5">
                  <CalendarDays className="size-3.5" aria-hidden="true" />
                  {formatDate(article.date)}
                </span>
              </div>
            </header>
          </Container>
        </section>
      ) : (
        <PageHeader
          eyebrow={archiveTitle}
          title={article.title}
          description={article.excerpt}
          breadcrumbItems={[
            { label: "Home", href: "/" },
            { label: "Stay Informed", href: "/stay-informed" },
            { label: archiveTitle, href: archiveHref },
            { label: article.title },
          ]}
        />
      )}
      <section className="bg-white">
        <Container>
          <figure className={`relative ${usesEditorialReadingLayout ? "mt-8" : "mt-6"} w-full overflow-hidden rounded-[1.25rem] border ${article.image.endsWith(".svg") ? "aspect-[16/10] border-[#273d56] bg-[#071426]" : isOpenAiLogoCover || isSemiFoundationChallengeCover ? "aspect-[16/9] border-[#e4ded7] bg-[#f6f6f6]" : isSemiconJapanArenaCover || isNextGenerationDragonCover ? "aspect-[16/9] border-[#e4ded7] bg-[#07182e]" : isSingaporeSemiconductorCover || isSamsungLeadershipCover || isMalaysiaAmirHamzahCover || isJapanPrimeMinisterCover || isRapidusIimCover || isNetherlandsTalentCover || isIndiaInvestmentModiCover ? "aspect-[3/2] border-[#e4ded7] bg-[#f2efe3]" : "aspect-[16/9] border-[#e4ded7] bg-[#f2efe3] sm:aspect-[21/9]"}`}>
            <Image
              src={article.image}
              alt={article.imageAlt}
              fill
              unoptimized={article.image.endsWith(".svg") || isSemiFoundationChallengeCover}
              priority
              sizes="100vw"
              style={isSemiFoundationChallengeCover ? { objectFit: "contain" } : undefined}
              className={article.image.endsWith(".svg") || isSemiFoundationChallengeCover || isSemiconJapanArenaCover ? "!object-contain" : `object-cover${isNvidiaJensenCover ? " object-right" : isSamsungLeadershipCover || isMalaysiaAmirHamzahCover || isJapanPrimeMinisterCover || isIndiaInvestmentModiCover ? " object-[center_20%]" : isSingaporeSemiconductorCover ? " object-[center_25%]" : ""}`}
            />
            <figcaption className={`absolute right-3 bottom-3 rounded-md bg-[#0d213b]/80 px-2.5 py-1 text-[9px] font-semibold tracking-wide text-white uppercase backdrop-blur${isChipBloodbathCover || isSemiconJapanArenaCover ? " hidden" : ""}`}>
              {isIndiaInvestmentModiCover ? (
                <>
                  <span>Photo: Prime Minister&apos;s Office, Government of India · </span>
                  <a
                    href="https://commons.wikimedia.org/wiki/File:Prime_Minister_of_Bharat,_Shri_Narendra_Damodardas_Modi.jpg"
                    target="_blank"
                    rel="noreferrer"
                    className="underline decoration-white/50 underline-offset-2"
                  >
                    Wikimedia Commons
                  </a>
                  <span> · </span>
                  <a
                    href="https://data.gov.in/sites/default/files/Gazette_Notification_OGDL.pdf"
                    target="_blank"
                    rel="noreferrer"
                    className="underline decoration-white/50 underline-offset-2"
                  >
                    GODL-India
                  </a>
                </>
              ) : isNetherlandsTalentCover ? (
                <>
                  <span>Photo: Ministerie van Buitenlandse Zaken · </span>
                  <a
                    href="https://commons.wikimedia.org/wiki/File:Portretfoto%27s_minister_Sjoerdsma_-_55212195237.jpg"
                    target="_blank"
                    rel="noreferrer"
                    className="underline decoration-white/50 underline-offset-2"
                  >
                    Wikimedia Commons
                  </a>
                  <span> · </span>
                  <a
                    href="https://creativecommons.org/licenses/by-sa/4.0/"
                    target="_blank"
                    rel="noreferrer"
                    className="underline decoration-white/50 underline-offset-2"
                  >
                    CC BY-SA 4.0
                  </a>
                </>
              ) : isNistTrumpCover
                ? "Official White House Photo by Daniel Torok"
                : isNvidiaJensenCover
                  ? "Jensen Huang at SC18, 2018 · Photo: Raysonho / Wikimedia Commons · CC0 1.0"
                  : isUsChinaChipClashCover
                    ? "AI-generated editorial image · Not a photograph of an actual meeting"
                : isSemiFoundationChallengeCover
                  ? "Official SEMI / SEMI Foundation logo · Used to identify the organization discussed; no endorsement implied"
                : isAsmlHeadquartersCover
                  ? "Photo: ©ASML · Editorial use"
                : isChinaNetherlandsSupplyCover
                  ? "AI-generated editorial illustration · Generic officials; not the actual meeting"
                : isNetherlandsPhotonicCover
                  ? "AI-generated editorial illustration · Photonic-chip pilot line concept"
                : isSemiconJapanArenaCover
                  ? "AI-generated editorial illustration · SEMICON Japan technology showcase concept"
                : isRapidusIimCover
                  ? "Rapidus IIM-1 under construction, 14 Mar 2024 · Photo: どういたしまして / Wikimedia Commons · CC BY-SA 4.0"
                : isSamsungLeadershipCover
                  ? "Samsung Digital Complex, Suwon · Photo: Grzegorz Sokol / Wikimedia Commons · CC BY 3.0 · cropped"
                  : isSingaporeSemiconductorCover
                      ? "Lawrence Wong meets Josep Borrell in Singapore, May 2024 · Photo: Eng Chin An / European Union · CC BY 4.0"
                      : isMalaysiaAmirHamzahCover
                        ? "Amir Hamzah Azizan, 15 Aug 2024 · Photo: Embassy of Japan in Malaysia / Wikimedia Commons (cropped) · CC BY 4.0"
                      : isJapanPrimeMinisterCover
                        ? "Sanae Takaichi, 2025 · Photo: Cabinet Public Affairs Office / Wikimedia Commons · CC BY 4.0"
                      : "Semiconductor technology"}
            </figcaption>
          </figure>
          {usesEditorialReadingLayout ? (
            <ArticleShareToolbar
              title={article.title}
              url={`${siteConfig.url}/news/${article.slug}`}
              readTime={getArticleReadTime(article.body)}
            />
          ) : null}
          <div className={usesEditorialReadingLayout ? "hidden" : "mt-8 max-w-4xl"}>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[10px] font-bold tracking-[0.16em] uppercase">
              <span className="inline-flex items-center gap-1.5 text-orange-700">
                <Newspaper className="size-3.5" aria-hidden="true" />
                {article.kicker}
              </span>
              <span className="text-[#e4ded7]" aria-hidden="true">/</span>
              <span className="inline-flex items-center gap-1.5 text-[#657188]">
                <CalendarDays className="size-3.5" aria-hidden="true" />
                {formatDate(article.date)}
              </span>
            </div>
            <div className="mt-7 flex items-center gap-3 border-t border-[#e4ded7] pt-4 text-xs text-[#657188]">
              <span className="font-bold text-[#122a4d]">
                {isNistPressRelease ? "National Institute of Standards and Technology (NIST)" : "Bangladesh Semiconductor Society"}
              </span>
              <span aria-hidden="true">·</span>
              <span>{isNews ? "News desk" : isNistPressRelease ? "Original press release" : "BSS editorial desk"}</span>
            </div>
          </div>
        </Container>
      </section>
      <section className="bg-white py-12 sm:py-16 lg:py-20">
        {usesEditorialReadingLayout ? <ArticleReadingIndicator sections={article.body} /> : null}
        <Container>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd).replace(/</g, "\\u003c") }}
          />
          <div className={`grid gap-12 ${usesEditorialReadingLayout ? "lg:gap-24 lg:grid-cols-[15rem_minmax(0,1fr)]" : "lg:gap-16 lg:grid-cols-[minmax(0,1fr)_15rem]"}`}>
            {usesEditorialReadingLayout ? (
              <ArticleAside
                sections={article.body}
                archiveHref={archiveHref}
                archiveHeading={archiveHeading}
                archiveLabel={archiveLabel}
                hasSources={Boolean(article.sources?.length)}
                animateActiveSection
              />
            ) : null}
            <div className="min-w-0">
              <NewsArticleBody sections={article.body} />
              <ArticleSources sources={article.sources ?? []} />
            </div>
            {usesEditorialReadingLayout ? null : (
              <ArticleAside
                sections={article.body}
                archiveHref={archiveHref}
                archiveHeading={archiveHeading}
                archiveLabel={archiveLabel}
                hasSources={Boolean(article.sources?.length)}
              />
            )}
          </div>
        </Container>
      </section>
      <ArticleScrollToTop />
    </>
  );
}
