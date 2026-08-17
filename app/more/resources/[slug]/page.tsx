import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { StructuredDetailPage } from "@/components/site/structured-detail-page";
import { getStructuredDetail, getStructuredParams, structuredSections } from "@/content/structured-sections";

export function generateStaticParams() { return getStructuredParams("resources"); }
export async function generateMetadata({ params }: PageProps<"/more/resources/[slug]">): Promise<Metadata> { const { slug } = await params; const detail = getStructuredDetail("resources", slug); return detail ? { title: detail.title, description: structuredSections.resources.description, alternates: { canonical: `/more/resources/${slug}` } } : {}; }
export default async function ResourceDetailPage({ params }: PageProps<"/more/resources/[slug]">) { const { slug } = await params; const detail = getStructuredDetail("resources", slug); if (!detail) notFound(); return <StructuredDetailPage title={detail.title} items={detail.items} description={structuredSections.resources.description} />; }
