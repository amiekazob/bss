import type { Metadata } from "next";
import { ComingSoonPage } from "@/components/site/coming-soon-page";
import { withSeoMetadata } from "@/lib/seo";

export const metadata: Metadata = withSeoMetadata({
  title: "Advisory Council",
  description: "Information about the Bangladesh Semiconductor Society's Advisory Council will be published soon.",
  alternates: { canonical: "/about/advisory-council" },
  robots: { index: false, follow: true },
});

export default function AdvisoryCouncilPage() {
  return (
    <ComingSoonPage
      eyebrow="About BSS"
      title="Advisory Council"
      description="Information about the Bangladesh Semiconductor Society's Advisory Council will be published soon."
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "About BSS", href: "/about" },
        { label: "Advisory Council" },
      ]}
      referenceStyle
    />
  );
}
