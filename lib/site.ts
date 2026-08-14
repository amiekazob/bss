const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://bdsemiconductor.org";

export const siteConfig = {
  name: "Bangladesh Semiconductor Society",
  shortName: "BSS",
  url: siteUrl,
  description:
    "The national professional society advancing semiconductor research, education, workforce development, industry and innovation in Bangladesh.",
  tagline: "Advancing Bangladesh's semiconductor future",
  contact: {
    email: "info@bdsemiconductor.org",
  },
  links: {} as Record<string, string>,
} as const;

export type SiteConfig = typeof siteConfig;
