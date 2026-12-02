import type { Metadata } from "next";
import { ComingSoonPage } from "@/components/site/coming-soon-page";
import { withSeoMetadata } from "@/lib/seo";

const description =
  "Information about the Bangladesh Semiconductor Society's Advisors will be published soon.";

export const metadata: Metadata = withSeoMetadata({
  title: "Advisors",
  description,
  alternates: { canonical: "/about/advisors" },
  robots: { index: false, follow: true },
});

export default function AdvisorsPage() {
  return (
    <ComingSoonPage
      eyebrow="About BSS"
      title="Advisors"
      description={description}
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "About BSS", href: "/about" },
        { label: "Advisors" },
      ]}
      referenceStyle
    />
  );
}
