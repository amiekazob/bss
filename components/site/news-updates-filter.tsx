"use client";

import Link from "next/link";
import type { Route } from "next";
import { ArrowRight, ChevronDown, Search } from "lucide-react";
import { useMemo, useState } from "react";
import type { Article } from "@/content/schema";
import { Reveal } from "@/components/site/reveal";
import { formatDate } from "@/lib/format";

type NewsUpdate = Pick<
  Article,
  "id" | "slug" | "kicker" | "title" | "date" | "excerpt"
>;

export function NewsUpdatesFilter({ articles }: { articles: NewsUpdate[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [filtersOpen, setFiltersOpen] = useState(false);

  const categories = useMemo(
    () => [...new Set(articles.map((article) => article.kicker).filter(Boolean))],
    [articles],
  );
  const filteredArticles = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase();

    return articles.filter((article) => {
      const matchesCategory = category === "all" || article.kicker === category;
      const searchableText = `${article.title} ${article.excerpt} ${article.kicker}`.toLocaleLowerCase();
      return matchesCategory && searchableText.includes(normalizedQuery);
    });
  }, [articles, category, query]);

  return (
    <>
      <div className="flex flex-col items-center pt-6 pb-8 sm:pt-8 sm:pb-10">
        <form
          className="flex h-[58px] w-full max-w-[520px] items-center gap-[13px] rounded-full border-2 border-[#122a4d] bg-white py-0 pr-1.5 pl-[17px] transition-[border-color,box-shadow] focus-within:shadow-[0_0_0_3px_rgba(18,42,77,0.09)]"
          onSubmit={(event) => event.preventDefault()}
          role="search"
        >
          <Search className="size-[26px] shrink-0 text-[#122a4d]" strokeWidth={2} aria-hidden="true" />
          <label className="sr-only" htmlFor="news-search-input">Search news</label>
          <input
            id="news-search-input"
            autoComplete="off"
            className="h-full min-w-0 flex-1 border-0 bg-transparent p-0 text-base text-[#1e2923] outline-none placeholder:text-[#777773]"
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search"
            type="search"
            value={query}
          />
          <button
            aria-label="Search news"
            className="grid size-10 shrink-0 place-items-center rounded-full border-0 bg-[#122a4d] p-0 text-white transition-colors hover:bg-[#30496a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e19a2d]"
            type="submit"
          >
            <ArrowRight className="size-[21px]" strokeWidth={1.8} aria-hidden="true" />
          </button>
        </form>

        <div className="relative mt-8 flex justify-center">
          <button
            aria-controls="news-filter-panel"
            aria-expanded={filtersOpen}
            className="inline-flex min-h-10 items-center gap-[11px] rounded-full border-0 bg-[#122a4d] py-[5px] pr-1.5 pl-[19px] text-sm font-semibold text-white transition-colors hover:bg-[#30496a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e19a2d]"
            onClick={() => setFiltersOpen((open) => !open)}
            type="button"
          >
            <span>Filters</span>
            <span aria-hidden="true" className="grid size-7 place-items-center rounded-full bg-white text-[#122a4d]">
              <ChevronDown className={`size-4 transition-transform ${filtersOpen ? "rotate-180" : ""}`} strokeWidth={1.8} />
            </span>
          </button>

          {filtersOpen && (
            <div
              className="absolute top-full left-1/2 z-20 mt-3 grid max-w-[310px] -translate-x-1/2 gap-[9px] rounded-[13px] border border-[#e5e2de] bg-white p-[18px] text-left shadow-[0_12px_30px_rgba(30,28,25,0.12)]"
              id="news-filter-panel"
              style={{ width: "min(310px, calc(100vw - 42px))" }}
            >
              <label className="text-xs font-bold text-[#383833]" htmlFor="news-category-filter">
                News category
              </label>
              <select
                className="min-h-[42px] w-full rounded-[7px] border border-[#d8d5d1] bg-white px-3 text-[13px] text-[#122a4d] outline-none focus:border-[#122a4d] focus:ring-2 focus:ring-[#122a4d]/15"
                id="news-category-filter"
                onChange={(event) => setCategory(event.target.value)}
                value={category}
              >
                <option value="all">All categories</option>
                {categories.map((newsCategory) => (
                  <option key={newsCategory} value={newsCategory}>{newsCategory}</option>
                ))}
              </select>
            </div>
          )}
        </div>
      </div>

      <p aria-live="polite" className="sr-only" role="status">
        {filteredArticles.length} news {filteredArticles.length === 1 ? "story" : "stories"} shown
      </p>

      {filteredArticles.length > 0 ? (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredArticles.map((article, index) => (
            <li key={article.id}>
              <Reveal delay={(index % 3) * 0.05}>
                <Link
                  href={`/news/${article.slug}` as Route}
                  className="group flex h-full min-h-[220px] flex-col rounded-[1.25rem] border border-[#e4ded7] bg-white p-6 transition-colors hover:border-[#c8a760] hover:bg-[#fbfaf7]"
                >
                  <span className="mt-4 inline-flex w-fit items-center rounded-md border border-orange-300/30 bg-orange-50 px-2.5 py-1 text-xs font-bold tracking-wide text-orange-700 uppercase">
                    {article.kicker}
                  </span>
                  <h2 className="mt-3 flex-1 text-base leading-snug font-bold text-foreground">
                    {article.title}
                  </h2>
                  <div className="mt-4 flex items-center justify-between gap-3 border-t border-border pt-3">
                    <time className="text-xs font-medium text-muted-foreground" dateTime={article.date}>
                      {formatDate(article.date)}
                    </time>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#122a4d]">
                      Read more
                      <ArrowRight className="size-4" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      ) : (
        <p className="rounded-xl bg-white px-5 py-8 text-center text-sm text-muted-foreground" role="status">
          No stories match your search. Try another word or category.
        </p>
      )}
    </>
  );
}
