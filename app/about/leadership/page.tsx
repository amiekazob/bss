import type { Metadata } from "next";
import { ComingSoonPage } from "@/components/site/coming-soon-page";

export const metadata: Metadata = {
  title: "Leadership",
  description: "Leadership of the Bangladesh Semiconductor Society.",
  alternates: { canonical: "/about/leadership" },
};

export default function LeadershipPage() {
  return (
    <ComingSoonPage
      eyebrow="About BSS"
      title="Leadership"
      description="The leadership of the Bangladesh Semiconductor Society guides its vision, programmes and community."
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "About BSS", href: "/about" },
        { label: "Leadership" },
      ]}
    />
  );
}
