import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { Container } from "@/components/site/container";
import { NewsUpdatesFilter } from "@/components/site/news-updates-filter";
import { getAllArticles } from "@/lib/content";
import { withSeoMetadata } from "@/lib/seo";

export const metadata: Metadata = withSeoMetadata({
  title: "News",
  description:
    "News and announcements from Bangladesh Semiconductor Society, covering semiconductor research, industry partnerships, policy and technology developments.",
  alternates: { canonical: "/stay-informed/news-updates" },
  openGraph: {
    type: "website",
    url: "/stay-informed/news-updates",
    title: "Semiconductor News & Updates | Bangladesh Semiconductor Society",
    description:
      "News and announcements from Bangladesh Semiconductor Society, covering semiconductor research, industry partnerships, policy and technology developments.",
    siteName: "Bangladesh Semiconductor Society",
    locale: "en_US",
  },
  twitter: {
    card: "summary",
    title: "Semiconductor News & Updates | Bangladesh Semiconductor Society",
    description:
      "News and announcements from Bangladesh Semiconductor Society, covering semiconductor research, industry partnerships, policy and technology developments.",
  },
});

export default async function NewsUpdatesPage() {
  const articles = (await getAllArticles()).filter(
    (article) => article.category === "news" && article.showOnNewsPage,
  );
  const updates = articles.map(({ id, slug, kicker, title, date, excerpt }) => ({
    id,
    slug,
    kicker,
    title,
    date,
    excerpt,
  }));

  return (
    <>
      <div className="bg-white py-3 sm:py-4">
        <Container>
          <Breadcrumbs
            className="reference-hero-breadcrumbs"
            items={[
              { label: "Home", href: "/" },
              { label: "Stay Informed", href: "/stay-informed" },
              { label: "News" },
            ]}
          />
        </Container>
      </div>
      <section className="bg-white pt-8 pb-12 sm:pt-10 sm:pb-16">
        <Container>
          <header className="mx-auto w-full max-w-[1185px] px-5 pt-[27px] pb-[31px] text-center md:px-16 md:pt-9 md:pb-10">
            <h1
              className="mx-auto max-w-[1057px] text-[39px] leading-[1.08] font-normal tracking-[-0.045em] text-balance text-[#122a4d] md:text-[76.8px]"
              style={{ fontFamily: '"Segoe UI", Arial, sans-serif' }}
            >
              News
            </h1>
            <p
              className="mx-auto mt-5 max-w-[980px] text-base leading-[1.6] text-[#657188] md:text-[28px] md:leading-[1.4]"
              style={{ fontFamily: 'ui-sans-serif, system-ui, "Segoe UI", Arial, sans-serif' }}
            >
              The latest news and developments from the Bangladesh Semiconductor Society.
            </p>
          </header>
          <NewsUpdatesFilter articles={updates} />
        </Container>
      </section>
    </>
  );
}
