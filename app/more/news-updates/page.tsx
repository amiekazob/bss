import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { Route } from "next";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { Container } from "@/components/site/container";
import { PageHeader } from "@/components/site/page-header";
import { Reveal } from "@/components/site/reveal";
import { getAllArticles } from "@/lib/content";
import { formatDate } from "@/lib/format";

export const metadata: Metadata = {
  title: "News & Updates",
  description:
    "Latest news, announcements and updates from the Bangladesh Semiconductor Society.",
  alternates: { canonical: "/more/news-updates" },
};

export default async function NewsUpdatesPage() {
  const articles = await getAllArticles();

  return (
    <>
      <PageHeader
        eyebrow="News & Updates"
        title="News & Updates"
        description="Stay informed about the latest developments, activities, and announcements from the Bangladesh Semiconductor Society."
      />
      <section className="bg-white py-14 sm:py-16">
        <Container>
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "News & Updates" }]} />
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {articles.map((article, index) => (
              <li key={article.id}>
                <Reveal delay={(index % 3) * 0.05}>
                  <Link
                    href={`/news/${article.slug}` as Route}
                    className="group bss-glass flex h-full flex-col rounded-[1.25rem] p-6 transition-all hover:-translate-y-0.5 hover:border-orange-300/40"
                  >
                    <div className="relative h-40 overflow-hidden rounded-xl border border-border">
                      <Image
                        src={article.image}
                        alt={article.imageAlt}
                        fill
                        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <span className="mt-4 inline-flex w-fit items-center rounded-md border border-orange-300/30 bg-orange-50 px-2.5 py-1 text-xs font-bold tracking-wide text-orange-700 uppercase">
                      {article.kicker}
                    </span>
                    <h2 className="mt-3 text-base leading-snug font-bold text-foreground">
                      {article.title}
                    </h2>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                      {article.excerpt}
                    </p>
                    <span className="mt-4 flex items-center justify-between text-xs font-medium text-muted-foreground">
                      <span>{formatDate(article.date)}</span>
                      <span className="inline-flex items-center gap-1.5 font-semibold text-orange-700">
                        Read
                        <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                      </span>
                    </span>
                  </Link>
                </Reveal>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </>
  );
}
