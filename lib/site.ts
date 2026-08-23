const fallbackSiteUrl = "https://bdsemiconductor.org";

function resolveSiteUrl(): string {
  const candidates = [
    process.env.NEXT_PUBLIC_SITE_URL,
    process.env.NEXT_PUBLIC_VERCEL_URL
      ? `https://${process.env.NEXT_PUBLIC_VERCEL_URL}`
      : undefined,
  ];

  for (const candidate of candidates) {
    const trimmed = candidate?.trim();
    if (!trimmed) continue;
    try {
      return new URL(trimmed).toString().replace(/\/+$/, "");
    } catch {
      continue;
    }
  }

  return fallbackSiteUrl;
}

const siteUrl = resolveSiteUrl();

export const siteConfig = {
  name: "Bangladesh Semiconductor Society",
  shortName: "BSS",
  url: siteUrl,
  description:
    "The national professional society advancing semiconductor research, education, workforce development, industry and innovation in Bangladesh.",
  tagline: "Advancing Bangladesh's semiconductor future",
  contact: {
    email: "info@bdsemiconductor.org",
    phone: "+880 1700-000000",
  },
  links: {} as Record<string, string>,
} as const;

export type SiteConfig = typeof siteConfig;
