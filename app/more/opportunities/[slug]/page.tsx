import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { StructuredDetailPage } from "@/components/site/structured-detail-page";
import { getStructuredDetail, getStructuredParams, structuredSections } from "@/content/structured-sections";

export function generateStaticParams() { return getStructuredParams("opportunities"); }
export async function generateMetadata({ params }: PageProps<"/more/opportunities/[slug]">): Promise<Metadata> { const { slug } = await params; const detail = getStructuredDetail("opportunities", slug); return detail ? { title: detail.title, description: structuredSections.opportunities.description, alternates: { canonical: `/more/opportunities/${slug}` } } : {}; }
export default async function OpportunityDetailPage({ params }: PageProps<"/more/opportunities/[slug]">) { const { slug } = await params; const detail = getStructuredDetail("opportunities", slug); if (!detail) notFound(); return <StructuredDetailPage title={detail.title} items={detail.items} description={structuredSections.opportunities.description} />; }
