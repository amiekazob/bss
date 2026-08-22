import type { Metadata } from "next";
import { ComingSoonPage } from "@/components/site/coming-soon-page";

export const metadata: Metadata = {
  title: "Global Board",
  description: "The Global Board of the Bangladesh Semiconductor Society.",
  alternates: { canonical: "/about/global-board" },
};

export default function GlobalBoardPage() {
  return (
    <ComingSoonPage
      eyebrow="About BSS"
      title="Global Board"
      description="The Global Board connects the Bangladesh Semiconductor Society with international expertise, perspectives and partnerships."
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "About BSS", href: "/about" },
        { label: "Global Board" },
      ]}
    />
  );
}
