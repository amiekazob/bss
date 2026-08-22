import type { Metadata } from "next";
import { ComingSoonPage } from "@/components/site/coming-soon-page";

export const metadata: Metadata = {
  title: "Advisory Council",
  description: "The Advisory Council of the Bangladesh Semiconductor Society.",
  alternates: { canonical: "/about/advisory-council" },
};

export default function AdvisoryCouncilPage() {
  return (
    <ComingSoonPage
      eyebrow="About BSS"
      title="Advisory Council"
      description="The Advisory Council provides strategic guidance and expertise to the Bangladesh Semiconductor Society."
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "About BSS", href: "/about" },
        { label: "Advisory Council" },
      ]}
    />
  );
}
