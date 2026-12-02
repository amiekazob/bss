import type { Route } from "next";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { getArticlesByCategory } from "@/content/articles";
import { getPublishedEvents } from "@/lib/content";
import { formatDate } from "@/lib/format";
import { Container } from "@/components/site/container";
import { Reveal } from "@/components/site/reveal";
import { ButtonLink } from "@/components/ui/button";
import type { Article, Event } from "@/content/schema";

type FeedCardItem = {
  id: string;
  title: string;
  href: Route;
  date: string;
  label: string;
};

function getNewsCard(article: Article): FeedCardItem {
  return {
    id: article.id,
    title: article.title,
    href: `/news/${article.slug}` as Route,
    date: article.date,
    label: article.kicker || "News",
  };
}

function getEventCard(event: Event): FeedCardItem {
  return {
    id: event.id,
    title: event.title,
    href: event.href as Route,
    date: event.startDate,
    label: "Event",
  };
}

export async function NewsEventsSection() {
  const news = getArticlesByCategory("news")
    .slice()
    .sort((a, b) => Date.parse(b.date) - Date.parse(a.date));
  const events = await getPublishedEvents();
  const items: FeedCardItem[] = [
    ...news.slice(0, 3).map(getNewsCard),
    ...(events[0] ? [getEventCard(events[0])] : []),
    ...news.slice(3, 4).map(getNewsCard),
  ].slice(0, 4);

  if (items.length === 0) return null;

  return (
    <section className="bg-white pt-6 pb-12 sm:pt-10 sm:pb-16">
      <Container className="max-w-none px-[4.5vw] sm:px-[4.5vw] lg:px-[4.5vw]">
        <div className="border-t border-[#222] pt-6 sm:pt-7">
          <Reveal>
            <h2 className="text-[clamp(2rem,2.6vw,3rem)] leading-[1.1] font-bold tracking-[-0.035em] text-foreground">
              News and Events
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {items.map((item, index) => (
              <Reveal key={item.id} delay={index * 0.06}>
                <Link
                  href={item.href}
                  className="group flex h-full min-h-[220px] flex-col rounded-[1.25rem] border border-[#e4ded7] bg-white p-6 transition-colors hover:border-[#c8a760] hover:bg-[#fbfaf7]"
                >
                  <span className="inline-flex w-fit items-center rounded-md border border-orange-300/30 bg-orange-50 px-2.5 py-1 text-xs font-bold tracking-wide text-orange-700 uppercase">
                    {item.label}
                  </span>
                  <h3 className="mt-4 flex-1 text-lg leading-snug font-bold text-[#122a4d] transition-colors group-hover:text-orange-700">
                    {item.title}
                  </h3>
                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#e4ded7] pt-3">
                    <time className="text-xs font-medium text-[#657188]" dateTime={item.date}>
                      {formatDate(item.date)}
                    </time>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#122a4d]">
                      Read more
                      <ArrowRight className="size-4" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={0.12} className="mt-10 text-center">
          <ButtonLink
            href="/stay-informed/news-updates"
            variant="static"
            className="h-[52px] rounded-none bg-[#122a4d] px-6 text-base font-semibold text-white transition-none hover:bg-[#1d3b66]"
          >
            See all News & Events
            <ArrowRight className="size-4" aria-hidden="true" />
          </ButtonLink>
        </Reveal>
      </Container>
    </section>
  );
}
