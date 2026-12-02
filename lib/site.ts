const fallbackSiteUrl = "https://semiconductorsociety-bd.org";

function resolveSiteUrl(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configured) {
    try {
      return new URL(configured).toString().replace(/\/+$/, "");
    } catch {
      // Use the verified public domain if an override is malformed.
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
    email: "info@semiconductorsociety-bd.org",
    address: {
      streetAddress:
        "3/D, Kabbokosh Building, Kawran Bazar, Opposite the Directorate General of Family Planning (DGFP), Ministry of Health and Family Welfare",
      addressLocality: "Dhaka",
      postalCode: "1215",
      addressCountry: "BD",
    },
  },
  links: {} as Record<string, string>,
} as const;

export type SiteConfig = typeof siteConfig;
