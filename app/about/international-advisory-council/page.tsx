import type { Metadata } from "next";
import { ComingSoonPage } from "@/components/site/coming-soon-page";
import { withSeoMetadata } from "@/lib/seo";

const description =
  "Information about the Bangladesh Semiconductor Society's International Advisory Council will be published soon.";

export const metadata: Metadata = withSeoMetadata({
  title: "International Advisory Council",
  description,
  alternates: { canonical: "/about/international-advisory-council" },
  robots: { index: false, follow: true },
});

export default function InternationalAdvisoryCouncilPage() {
  return (
    <ComingSoonPage
      eyebrow="About BSS"
      title="International Advisory Council"
      description={description}
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "About BSS", href: "/about" },
        { label: "International Advisory Council" },
      ]}
      referenceStyle
    />
  );
}
