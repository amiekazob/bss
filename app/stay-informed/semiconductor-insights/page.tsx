import type { Metadata } from "next";
import { ArticlesExplorer } from "@/components/site/articles-explorer";
import { getAllArticles } from "@/lib/content";
import { withSeoMetadata } from "@/lib/seo";

export const metadata: Metadata = withSeoMetadata({
  title: "Semiconductor Insights",
  description:
    "Source-linked semiconductor analysis from Bangladesh Semiconductor Society on global markets, AI chips, manufacturing, supply chains, policy and technology.",
  alternates: { canonical: "/stay-informed/semiconductor-insights" },
  openGraph: {
    type: "website",
    url: "/stay-informed/semiconductor-insights",
    title: "Semiconductor Insights | Bangladesh Semiconductor Society",
    description:
      "Source-linked semiconductor analysis from Bangladesh Semiconductor Society on global markets, AI chips, manufacturing, supply chains, policy and technology.",
    siteName: "Bangladesh Semiconductor Society",
    locale: "en_US",
  },
  twitter: {
    card: "summary",
    title: "Semiconductor Insights | Bangladesh Semiconductor Society",
    description:
      "Source-linked semiconductor analysis from Bangladesh Semiconductor Society on global markets, AI chips, manufacturing, supply chains, policy and technology.",
  },
});

export default async function SemiconductorInsightsPage() {
  const articles = (await getAllArticles())
    .filter((article) => article.insightTopic !== undefined)
    .map(
      (article) =>
        Object.fromEntries(
          Object.entries(article).filter(([key]) => key !== "body"),
        ) as Omit<typeof article, "body">,
    );

  return <ArticlesExplorer articles={articles} mode="insights" />;
}
