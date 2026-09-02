import { cacheLife, cacheTag } from "next/cache";
import { articles as articleData } from "@/content/articles";
import { events } from "@/content/events";
import { fellowshipTypes } from "@/content/fellowship";
import { navigationSections, utilityNavigation } from "@/content/navigation";
import { news } from "@/content/news";
import { people } from "@/content/people";
import { programmePages } from "@/content/programmes";
import { publications } from "@/content/publications";
import { getDivisionHref, getWingHref, wings } from "@/content/wings";
import { searchEntrySchema } from "@/content/schema";
import type {
  Article,
  Division,
  Event,
  EventStatus,
  FellowshipType,
  News,
  Person,
  ProgrammePage,
  Publication,
  SearchEntry,
  Section,
  Wing,
} from "@/content/schema";

export { getDivisionHref, getWingHref };

export async function getNavigation(): Promise<Section[]> {
  "use cache";
  cacheLife("max");
  cacheTag("content:navigation");

  return navigationSections;
}

export async function getUtilityNavigation() {
  "use cache";
  cacheLife("max");
  cacheTag("content:navigation");

  return utilityNavigation;
}

export async function getSectionById(id: string): Promise<Section | undefined> {
  "use cache";
  cacheLife("max");
  cacheTag(`content:section:${id}`);

  return navigationSections.find((section) => section.id === id);
}

export async function getAllWings(): Promise<Wing[]> {
  "use cache";
  cacheLife("max");
  cacheTag("content:wings");

  return wings;
}

export async function getWingById(id: string): Promise<Wing | undefined> {
  "use cache";
  cacheLife("max");
  cacheTag(`content:wing:${id}`);

  return wings.find((wing) => wing.id === id);
}

export async function getDivisionById(
  wingId: string,
  divisionId: string,
): Promise<Division | undefined> {
  "use cache";
  cacheLife("max");
  cacheTag(`content:division:${wingId}:${divisionId}`);

  return wings
    .find((wing) => wing.id === wingId)
    ?.divisions.find((division) => division.id === divisionId);
}

export type ContentPage =
  | { kind: "section"; section: Section; items: Section["items"] }
  | { kind: "item"; section: Section; item: Section["items"][number]; siblings: Section["items"] };

function getSectionItems(section: Section) {
  return [...section.items, ...(section.groups?.flatMap((group) => group.items) ?? [])];
}

export async function getContentPageByPath(pathname: string): Promise<ContentPage | undefined> {
  "use cache";
  cacheLife("max");
  cacheTag(`content:page:${pathname}`);

  for (const section of navigationSections) {
    if (section.href === pathname) {
      return { kind: "section", section, items: getSectionItems(section) };
    }
    const item = getSectionItems(section).find((candidate) => candidate.href === pathname);
    if (item) {
      return { kind: "item", section, item, siblings: getSectionItems(section) };
    }
  }

  return undefined;
}

export function getAllContentPaths(): string[] {
  const paths = new Set<string>();
  for (const section of navigationSections) {
    paths.add(section.href);
    for (const item of getSectionItems(section)) {
      paths.add(item.href);
    }
  }
  return [...paths];
}

export async function getAllEvents(status?: EventStatus): Promise<Event[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("content:events");

  return status ? events.filter((event) => event.status === status) : events;
}

export async function getEventById(id: string): Promise<Event | undefined> {
  "use cache";
  cacheLife("hours");
  cacheTag(`content:event:${id}`);

  return events.find((event) => event.id === id);
}

export async function getPublishedEvents(): Promise<Event[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("content:events");

  return events
    .filter((event) => event.status === "published")
    .sort((a, b) => Date.parse(b.startDate) - Date.parse(a.startDate));
}

export async function getEventBySlug(slug: string): Promise<Event | undefined> {
  "use cache";
  cacheLife("hours");
  cacheTag(`content:event:${slug}`);

  return events.find(
    (event) => event.slug === slug && event.status === "published",
  );
}

export async function getUpcomingEvents(limit = 3): Promise<Event[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("content:events");

  const now = Date.now();
  return events
    .filter(
      (event) => event.status === "published" && Date.parse(event.startDate) >= now,
    )
    .sort((a, b) => Date.parse(a.startDate) - Date.parse(b.startDate))
    .slice(0, limit);
}

export async function getAllPublications(status?: Publication["status"]): Promise<Publication[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("content:publications");

  return status
    ? publications.filter((publication) => publication.status === status)
    : publications;
}

export async function getPublicationById(id: string): Promise<Publication | undefined> {
  "use cache";
  cacheLife("hours");
  cacheTag(`content:publication:${id}`);

  return publications.find((publication) => publication.id === id);
}

export async function getPublishedPublications(): Promise<Publication[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("content:publications");

  return publications
    .filter((publication) => publication.status === "published")
    .sort(
      (a, b) =>
        Date.parse(b.publishedAt ?? "0") - Date.parse(a.publishedAt ?? "0"),
    );
}

export async function getPublicationBySlug(slug: string): Promise<Publication | undefined> {
  "use cache";
  cacheLife("hours");
  cacheTag(`content:publication:${slug}`);

  return publications.find(
    (publication) => publication.slug === slug && publication.status === "published",
  );
}

export async function getLatestPublications(limit = 3): Promise<Publication[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("content:publications");

  return publications
    .filter((publication) => publication.status === "published")
    .sort(
      (a, b) =>
        Date.parse(b.publishedAt ?? "0") - Date.parse(a.publishedAt ?? "0"),
    )
    .slice(0, limit);
}

export async function getAllPeople(): Promise<Person[]> {
  "use cache";
  cacheLife("days");
  cacheTag("content:people");

  return people;
}

export async function getAllNews(): Promise<News[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("content:news");

  return news;
}

export async function getProgrammePageBySlug(slug: string): Promise<ProgrammePage | undefined> {
  "use cache";
  cacheLife("max");
  cacheTag(`content:programme:${slug}`);

  return programmePages.find((programme) => programme.slug === slug);
}

export async function getAllArticles(): Promise<Article[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("content:articles");

  return articleData;
}

export async function getArticleBySlug(slug: string): Promise<Article | undefined> {
  "use cache";
  cacheLife("hours");
  cacheTag(`content:article:${slug}`);

  return articleData.find((article) => article.slug === slug);
}

export async function getAllFellowshipTypes(): Promise<FellowshipType[]> {
  "use cache";
  cacheLife("max");
  cacheTag("content:fellowship");

  return fellowshipTypes;
}

export async function getFellowshipTypeBySlug(slug: string): Promise<FellowshipType | undefined> {
  "use cache";
  cacheLife("max");
  cacheTag(`content:fellowship:${slug}`);

  return fellowshipTypes.find((type) => type.slug === slug);
}

export async function getSearchEntries(): Promise<SearchEntry[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("content:search");

  const sectionEntries = navigationSections.flatMap<SearchEntry>((section) => [
    {
      id: section.id,
      title: section.title,
      description: section.description,
      href: section.href,
      type: "section",
    },
    ...getSectionItems(section).map((item) => ({
      id: item.id,
      title: item.title,
      description: item.description ?? section.description,
      href: item.href,
      type: "navigation" as const,
    })),
  ]);

  const wingEntries = wings.flatMap<SearchEntry>((wing) => [
    {
      id: wing.id,
      title: wing.title,
      description: wing.description,
      href: getWingHref(wing.id),
      type: "wing",
    },
    ...wing.divisions.map((division) => ({
      id: `${wing.id}-${division.id}`,
      title: division.title,
      description: division.description,
      href: getDivisionHref(wing.id, division.id),
      type: "division" as const,
    })),
  ]);

  const eventEntries = events.filter((event) => event.status === "published").map<SearchEntry>((event) => ({
    id: event.id,
    title: event.title,
    description: event.excerpt,
    href: event.href,
    type: "event",
  }));

  const publicationEntries = publications
    .filter((publication) => publication.status === "published")
    .map<SearchEntry>((publication) => ({
      id: publication.id,
      title: publication.title,
      description: publication.excerpt,
      href: publication.href,
      type: "publication",
    }));

  const articleEntries = articleData.map<SearchEntry>((article) => ({
    id: article.id,
    title: article.title,
    description: article.excerpt,
    href: `/news/${article.slug}`,
    type: "article",
  }));

  return searchEntrySchema
    .array()
    .parse([...sectionEntries, ...wingEntries, ...eventEntries, ...publicationEntries, ...articleEntries]);
}
