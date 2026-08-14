import { z } from "zod";

export const slugSchema = z
  .string()
  .min(1)
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);

const hrefSchema = z.string().regex(/^\/[a-z0-9/-]*$/);

export const navigationLinkSchema = z.object({
  id: slugSchema,
  title: z.string().min(1),
  href: hrefSchema,
  description: z.string().min(1).optional(),
});

export const divisionSchema = z.object({
  id: slugSchema,
  title: z.string().min(1),
  description: z.string().min(1),
  focusAreas: z.array(z.string().min(1)).min(1),
});

export const wingSchema = z.object({
  id: slugSchema,
  title: z.string().min(1),
  deanTitle: z.string().min(1),
  deanName: z.string().min(1).optional(),
  description: z.string().min(1),
  divisions: z.array(divisionSchema).min(1),
});

export const sectionSchema = z.object({
  id: slugSchema,
  title: z.string().min(1),
  href: hrefSchema,
  description: z.string().min(1),
  items: z.array(navigationLinkSchema),
  wings: z.array(wingSchema).optional(),
});

const dateSchema = z.string().refine((value) => !Number.isNaN(Date.parse(value)), {
  message: "Expected a valid date string",
});

export const eventStatusSchema = z.enum(["draft", "published"]);
export const eventTypeSchema = z.enum([
  "conference",
  "summit",
  "symposium",
  "seminar",
  "workshop",
  "hackathon",
  "competition",
  "exhibition",
  "webinar",
  "forum",
]);

export const eventSchema = z.object({
  id: slugSchema,
  slug: slugSchema,
  title: z.string().min(1),
  excerpt: z.string().min(1),
  description: z.string().min(1),
  type: eventTypeSchema,
  status: eventStatusSchema,
  startDate: dateSchema,
  endDate: dateSchema.optional(),
  location: z.string().min(1).optional(),
  href: hrefSchema,
  tags: z.array(z.string().min(1)),
  featured: z.boolean(),
});

export const publicationTypeSchema = z.enum([
  "journal",
  "research-paper",
  "technical-report",
  "industry-report",
  "policy-paper",
  "white-paper",
  "newsletter",
  "magazine",
  "conference-proceedings",
  "educational-resource",
]);

export const publicationSchema = z.object({
  id: slugSchema,
  slug: slugSchema,
  title: z.string().min(1),
  excerpt: z.string().min(1),
  description: z.string().min(1),
  type: publicationTypeSchema,
  status: z.enum(["draft", "published"]),
  publishedAt: dateSchema.optional(),
  href: hrefSchema,
  authors: z.array(z.string().min(1)),
  tags: z.array(z.string().min(1)),
  featured: z.boolean(),
});

export const personSchema = z.object({
  id: slugSchema,
  name: z.string().min(1),
  role: z.string().min(1),
  bio: z.string().min(1),
  photoUrl: z.string().url().optional(),
  expertise: z.array(z.string().min(1)),
});

export const newsSchema = z.object({
  id: slugSchema,
  slug: slugSchema,
  title: z.string().min(1),
  excerpt: z.string().min(1),
  publishedAt: dateSchema,
  category: z.string().min(1),
  href: hrefSchema,
  featured: z.boolean(),
});

export const searchEntrySchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  description: z.string(),
  href: hrefSchema,
  type: z.enum(["section", "navigation", "wing", "division", "event", "publication"]),
});

export type NavigationLink = z.infer<typeof navigationLinkSchema>;
export type Division = z.infer<typeof divisionSchema>;
export type Wing = z.infer<typeof wingSchema>;
export type Section = z.infer<typeof sectionSchema>;
export type EventStatus = z.infer<typeof eventStatusSchema>;
export type EventType = z.infer<typeof eventTypeSchema>;
export type Event = z.infer<typeof eventSchema>;
export type PublicationType = z.infer<typeof publicationTypeSchema>;
export type Publication = z.infer<typeof publicationSchema>;
export type Person = z.infer<typeof personSchema>;
export type News = z.infer<typeof newsSchema>;
export type SearchEntry = z.infer<typeof searchEntrySchema>;
