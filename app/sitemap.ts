import type { MetadataRoute } from "next";
import { cacheLife } from "next/cache";
import { getDivisionHref, getWingHref, wings } from "@/content/wings";
import {
  getAllArticles,
  getAllContentPaths,
  getPublishedEvents,
  getPublishedPublications,
} from "@/lib/content";
import { siteConfig } from "@/lib/site";

const excludedPaths = new Set(["/search", "/membership/apply"]);

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  "use cache";
  cacheLife("hours");

  const [publishedEvents, publishedPublications, articles] = await Promise.all([
    getPublishedEvents(),
    getPublishedPublications(),
    getAllArticles(),
  ]);

  const wingPaths = wings.flatMap((wing) => [
    getWingHref(wing.id),
    ...wing.divisions.map((division) => getDivisionHref(wing.id, division.id)),
  ]);

  const eventPaths = publishedEvents.map((event) => event.href);
  const publicationPaths = publishedPublications.map((publication) => publication.href);
  const articlePaths = articles.map((article) => `/news/${article.slug}`);

  const paths = new Set([
    "/",
    "/about",
    "/membership",
    "/events",
    "/publications",
    "/contact",
    "/wings",
    ...getAllContentPaths(),
    ...wingPaths,
    ...eventPaths,
    ...publicationPaths,
    ...articlePaths,
  ]);

  return [...paths]
    .filter((path) => !excludedPaths.has(path))
    .map((path) => ({
      url: `${siteConfig.url}${path}`,
      lastModified: new Date(),
      changeFrequency: path === "/" ? ("weekly" as const) : ("monthly" as const),
      priority: path === "/" ? 1 : path.startsWith("/wings") ? 0.8 : 0.7,
    }));
}
