import type { Metadata } from "next";
import { ArticlesExplorer } from "@/components/site/articles-explorer";
import { getAllArticles } from "@/lib/content";
import { withSeoMetadata } from "@/lib/seo";

export const metadata: Metadata = withSeoMetadata({
  title: "Semiconductor Articles",
  description:
    "In-depth articles from Bangladesh Semiconductor Society on semiconductor fundamentals, chip design, education, workforce development and the global industry.",
  alternates: { canonical: "/stay-informed/articles" },
  openGraph: {
    type: "website",
    url: "/stay-informed/articles",
    title: "Semiconductor Articles | Bangladesh Semiconductor Society",
    description:
      "In-depth articles from Bangladesh Semiconductor Society on semiconductor fundamentals, chip design, education, workforce development and the global industry.",
    siteName: "Bangladesh Semiconductor Society",
    locale: "en_US",
  },
  twitter: {
    card: "summary",
    title: "Semiconductor Articles | Bangladesh Semiconductor Society",
    description:
      "In-depth articles from Bangladesh Semiconductor Society on semiconductor fundamentals, chip design, education, workforce development and the global industry.",
  },
});

export default async function ArticlesPage() {
  const articles = (await getAllArticles())
    .filter((article) => article.showOnArticlesPage)
    .map(
      (article) =>
        Object.fromEntries(
          Object.entries(article).filter(([key]) => key !== "body"),
        ) as Omit<typeof article, "body">,
    );

  return <ArticlesExplorer articles={articles} />;
}
