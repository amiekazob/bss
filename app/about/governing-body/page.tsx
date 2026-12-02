import type { Metadata } from "next";
import { AboutPage, GoverningBodyList } from "@/components/site/about-page";
import { aboutContent } from "@/content/about";
import { withSeoMetadata } from "@/lib/seo";

export const metadata: Metadata = withSeoMetadata({ title: "Governing Body", description: "The governing body of the Bangladesh Semiconductor Society.", alternates: { canonical: "/about/governing-body" } });

export default function GoverningBodyPage() {
  return (
    <AboutPage
      title="Governing Body"
      description="The leadership team guiding the Bangladesh Semiconductor Society."
      referenceStyle
    >
      <GoverningBodyList members={aboutContent.governingBody} />
    </AboutPage>
  );
}
