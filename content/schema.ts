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

export const navigationGroupSchema = z.object({
  title: z.string().min(1),
  items: z.array(navigationLinkSchema).min(1),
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
  groups: z.array(navigationGroupSchema).optional(),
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
  type: z.enum(["section", "navigation", "event", "publication", "article"]),
});

const articleBodyBlockSchema = z.discriminatedUnion("type", [
  z.object({
    type: z.literal("paragraph"),
    text: z.string().min(1),
    bold: z.boolean().optional(),
  }),
  z.object({
    type: z.literal("subheading"),
    text: z.string().min(1),
  }),
  z.object({
    type: z.literal("list"),
    ordered: z.boolean(),
    items: z.array(z.string().min(1)).min(1),
  }),
  z.object({
    type: z.literal("table"),
    headers: z.array(z.string().min(1)).min(1),
    rows: z.array(z.array(z.string().min(1))).min(1),
  }).superRefine((table, context) => {
    table.rows.forEach((row, rowIndex) => {
      if (row.length !== table.headers.length) {
        context.addIssue({
          code: "custom",
          message: `Table row ${rowIndex + 1} must have ${table.headers.length} cells`,
        });
      }
    });
  }),
]);

export const programmeSectionSchema = z.object({
  heading: z.string().min(1),
  paragraphs: z.array(z.string().min(1)).optional(),
  bullets: z.array(z.string().min(1)).optional(),
  blocks: z.array(articleBodyBlockSchema).optional(),
});

export const programmePageSchema = z.object({
  id: slugSchema,
  slug: slugSchema,
  title: z.string().min(1),
  tagline: z.string().min(1),
  description: z.string().min(1),
  pathway: z.string().optional(),
  sections: z.array(programmeSectionSchema).min(1),
});

export const articleCategorySchema = z.enum([
  "news",
  "research",
  "education",
  "industry",
  "publication",
  "global",
]);

export const articlePrimaryTopicSchema = z.enum([
  "semiconductor-fundamentals",
  "chip-design-engineering",
  "education-workforce",
  "industry-ecosystem",
  "global-developments",
]);

export const articleSubtopicSchema = z.enum([
  "chip-design-eda",
  "vlsi-ic-design",
  "materials-devices",
  "packaging-testing",
  "ai-chips-accelerators",
  "hardware-security",
  "policy-strategy",
  "skills-workforce",
  "sustainability",
]);

export const insightTopicSchema = z.enum([
  "global-markets-companies-investment",
  "technology-frontiers-applications",
  "research-manufacturing-packaging",
  "supply-chains-trade-geopolitics",
  "policy-talent-sustainability",
]);

export const insightSubtopicSchema = z.enum([
  "market-trends-investment",
  "company-industry-moves",
  "ai-chips-computing",
  "automotive-telecom-power",
  "materials-equipment",
  "fabrication-process-technology",
  "advanced-packaging-testing",
  "research-breakthroughs",
  "trade-export-controls",
  "geopolitics-alliances",
  "supply-chain-resilience",
  "policy-standards-incentives",
  "talent-workforce",
  "energy-water-sustainability",
]);

export const articleSourceSchema = z.object({
  title: z.string().min(1),
  publisher: z.string().min(1),
  url: z.string().url(),
});

export const articleSchema = z.object({
  id: slugSchema,
  slug: slugSchema,
  kicker: z.string().min(1),
  title: z.string().min(1),
  date: dateSchema,
  excerpt: z.string().min(1),
  image: z.string().min(1),
  imageAlt: z.string().min(1),
  category: articleCategorySchema,
  editorialType: z.enum(["opinion"]).optional(),
  showOnNewsPage: z.boolean().default(true),
  showOnArticlesPage: z.boolean().default(false),
  primaryTopic: articlePrimaryTopicSchema.optional(),
  subtopics: z.array(articleSubtopicSchema).optional(),
  insightTopic: insightTopicSchema.optional(),
  insightSubtopics: z.array(insightSubtopicSchema).optional(),
  sources: z.array(articleSourceSchema).optional(),
  body: z.array(programmeSectionSchema).min(1),
});

export type NavigationLink = z.infer<typeof navigationLinkSchema>;
export type NavigationGroup = z.infer<typeof navigationGroupSchema>;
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
export type ProgrammeSection = z.infer<typeof programmeSectionSchema>;
export type ProgrammePage = z.infer<typeof programmePageSchema>;
export type ArticleCategory = z.infer<typeof articleCategorySchema>;
export type ArticlePrimaryTopic = z.infer<typeof articlePrimaryTopicSchema>;
export type ArticleSubtopic = z.infer<typeof articleSubtopicSchema>;
export type InsightTopic = z.infer<typeof insightTopicSchema>;
export type InsightSubtopic = z.infer<typeof insightSubtopicSchema>;
export type ArticleSource = z.infer<typeof articleSourceSchema>;
export type Article = z.infer<typeof articleSchema>;

const fellowshipSectionBlockSchema = z.discriminatedUnion("type", [
  z.object({ type: z.literal("paragraph"), text: z.string().min(1) }),
  z.object({ type: z.literal("subheading"), text: z.string().min(1) }),
  z.object({ type: z.literal("quote"), text: z.string().min(1) }),
  z.object({ type: z.literal("list"), items: z.array(z.string().min(1)).min(1) }),
]);

const fellowshipDocumentSectionSchema = z.object({
  heading: z.string().min(1),
  blocks: z.array(fellowshipSectionBlockSchema).min(1),
});

export const fellowshipTypeSchema = z.object({
  id: slugSchema,
  slug: slugSchema,
  title: z.string().min(1),
  tagline: z.string().min(1),
  description: z.string().min(1),
  intro: z.array(z.string().min(1)).min(1),
  actionLabel: z.string().min(1),
  isOverview: z.boolean(),
  sections: z.array(fellowshipDocumentSectionSchema),
});

export type FellowshipSectionBlock = z.infer<typeof fellowshipSectionBlockSchema>;
export type FellowshipDocumentSection = z.infer<typeof fellowshipDocumentSectionSchema>;
export type FellowshipType = z.infer<typeof fellowshipTypeSchema>;
