import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { StructuredDetailPage } from "@/components/site/structured-detail-page";
import { getStructuredDetail, getStructuredParams, structuredSections } from "@/content/structured-sections";

export function generateStaticParams() { return getStructuredParams("research"); }
export async function generateMetadata({ params }: PageProps<"/research/[slug]">): Promise<Metadata> { const { slug } = await params; const detail = getStructuredDetail("research", slug); return detail ? { title: detail.title, description: structuredSections.research.description, alternates: { canonical: `/research/${slug}` } } : {}; }
export default async function ResearchDetailPage({ params }: PageProps<"/research/[slug]">) { const { slug } = await params; const detail = getStructuredDetail("research", slug); if (!detail) notFound(); return <StructuredDetailPage title={detail.title} items={detail.items} description={structuredSections.research.description} />; }
