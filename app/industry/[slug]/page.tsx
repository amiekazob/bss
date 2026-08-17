import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { StructuredDetailPage } from "@/components/site/structured-detail-page";
import { getStructuredDetail, getStructuredParams, structuredSections } from "@/content/structured-sections";

export function generateStaticParams() { return getStructuredParams("industry"); }
export async function generateMetadata({ params }: PageProps<"/industry/[slug]">): Promise<Metadata> { const { slug } = await params; const detail = getStructuredDetail("industry", slug); return detail ? { title: detail.title, description: structuredSections.industry.description, alternates: { canonical: `/industry/${slug}` } } : {}; }
export default async function IndustryDetailPage({ params }: PageProps<"/industry/[slug]">) { const { slug } = await params; const detail = getStructuredDetail("industry", slug); if (!detail) notFound(); return <StructuredDetailPage title={detail.title} items={detail.items} description={structuredSections.industry.description} />; }
