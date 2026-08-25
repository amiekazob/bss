import Image from "next/image";
import Link from "next/link";
import type { Route } from "next";
import { ArrowRight, CalendarDays, MapPin } from "lucide-react";
import { getArticlesByCategory } from "@/content/articles";
import { homeSlides } from "@/content/home";
import { getPublishedEvents } from "@/lib/content";
import { formatDate } from "@/lib/format";
import { Container } from "@/components/site/container";
import { Reveal } from "@/components/site/reveal";
import type { Article, Event } from "@/content/schema";

const newsImages = [
  { src: homeSlides[0].image, alt: homeSlides[0].imageAlt },
  { src: homeSlides[3].image, alt: homeSlides[3].imageAlt },
  { src: homeSlides[4].image, alt: homeSlides[4].imageAlt },
] as const;

function CardImage({
  src,
  alt,
  overlay,
}: {
  src: string;
  alt: string;
  overlay: React.ReactNode;
}) {
  return (
    <div className="relative h-44 overflow-hidden rounded-xl border border-border">
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(min-width: 768px) 33vw, 100vw"
        className="object-cover transition-transform duration-500 group-hover:scale-105"
      />
      {overlay}
    </div>
  );
}

function NewsCard({ article, image }: { article: Article; image: { src: string; alt: string } }) {
  return (
    <Link
      href={`/news/${article.slug}` as Route}
      className="group flex h-full flex-col rounded-[1.5rem] border border-border bg-white p-5 shadow-[0_2px_6px_rgb(15_23_42_/_4%),0_16px_40px_rgb(15_23_42_/_6%)] transition-all hover:-translate-y-0.5 hover:border-orange-600/30 hover:shadow-[0_24px_60px_rgb(234_88_12_/_12%)]"
    >
      <CardImage
        src={image.src}
        alt={image.alt}
        overlay={
          <span className="absolute top-3 left-3 rounded-md bg-black/60 px-2.5 py-1 text-[10px] font-bold tracking-wide text-white uppercase backdrop-blur">
            {article.kicker}
          </span>
        }
      />
      <div className="mt-5 flex flex-1 flex-col">
        <h3 className="text-lg leading-snug font-bold text-foreground group-hover:text-orange-700">
          {article.title}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
          {article.excerpt}
        </p>
        <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
            <CalendarDays className="size-3.5" aria-hidden="true" />
            {formatDate(article.date)}
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-orange-700">
            Read More
            <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </span>
        </div>
      </div>
    </Link>
  );
}

function EventMiniCard({ event, image }: { event: Event; image: { src: string; alt: string } }) {
  const day = new Date(event.startDate).getDate();
  const month = new Date(event.startDate)
    .toLocaleString("en", { month: "short" })
    .toUpperCase();

  return (
    <Link
      href={event.href as Route}
      className="group flex h-full flex-col rounded-[1.5rem] border border-border bg-white p-5 shadow-[0_2px_6px_rgb(15_23_42_/_4%),0_16px_40px_rgb(15_23_42_/_6%)] transition-all hover:-translate-y-0.5 hover:border-orange-600/30 hover:shadow-[0_24px_60px_rgb(234_88_12_/_12%)]"
    >
      <CardImage
        src={image.src}
        alt={image.alt}
        overlay={
          <span className="absolute bottom-3 left-3 flex size-12 flex-col items-center justify-center rounded-xl border border-orange-600/25 bg-white text-orange-700 shadow-lg">
            <span className="text-lg leading-none font-extrabold">{day}</span>
            <span className="mt-0.5 text-[9px] font-bold tracking-widest">{month}</span>
          </span>
        }
      />
      <div className="mt-5 flex flex-1 flex-col">
        <span className="rounded-md bg-slate-100 px-2.5 py-1 text-[10px] font-bold tracking-wide text-slate-600 uppercase w-fit">
          Featured Event
        </span>
        <h3 className="mt-3 text-lg leading-snug font-bold text-foreground group-hover:text-orange-700">
          {event.title}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
          {event.excerpt}
        </p>
        <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
            <MapPin className="size-3.5" aria-hidden="true" />
            {event.location ?? "Online"}
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-orange-700">
            View Event
            <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </span>
        </div>
      </div>
    </Link>
  );
}

export async function NewsEventsSection() {
  const news = getArticlesByCategory("news").slice(0, 2);
  const [featuredEvent] = await getPublishedEvents();
  const secondNews = getArticlesByCategory("publication").slice(0, 1);

  return (
    <section className="bg-white py-16 sm:py-24">
      <Container>
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-xs font-bold tracking-[0.18em] text-orange-700 uppercase">
                Stay informed
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
                News and Events
              </h2>
              <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                The latest developments, activities, and announcements from the Society, alongside
                upcoming events shaping Bangladesh&apos;s semiconductor community.
              </p>
            </div>
            <Link
              href={"/more/news-updates" as Route}
              className="inline-flex h-10 items-center gap-1.5 rounded-full bg-orange-600 px-5 text-sm font-semibold text-white transition-colors hover:bg-orange-500"
            >
              View All
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {news.map((article, index) => (
            <Reveal key={article.id} delay={index * 0.06}>
              <NewsCard article={article} image={newsImages[index]} />
            </Reveal>
          ))}
          {featuredEvent ? (
            <Reveal delay={0.12}>
              <EventMiniCard event={featuredEvent} image={newsImages[2]} />
            </Reveal>
          ) : secondNews[0] ? (
            <Reveal delay={0.12}>
              <NewsCard article={secondNews[0]} image={newsImages[2]} />
            </Reveal>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
