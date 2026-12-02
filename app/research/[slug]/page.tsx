import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ResearchAreasPage } from "@/components/research/research-areas-page";
import { withSeoMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return [{ slug: "research-areas" }];
}

export async function generateMetadata({
  params,
}: PageProps<"/research/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  if (slug !== "research-areas") notFound();

  return withSeoMetadata({
    title: "Research Areas",
    description:
      "Semiconductor technology is entering an era where progress will depend not only on scaling, but on new materials, devices, architectures, integration approaches and computing paradigms.",
    alternates: { canonical: "/research/research-areas" },
  });
}

export default async function ResearchDetailPage({
  params,
}: PageProps<"/research/[slug]">) {
  const { slug } = await params;
  if (slug !== "research-areas") notFound();
  return <ResearchAreasPage />;
}
