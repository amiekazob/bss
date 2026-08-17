import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { StructuredDetailPage } from "@/components/site/structured-detail-page";
import { getStructuredDetail, getStructuredParams, structuredSections } from "@/content/structured-sections";

export function generateStaticParams() { return getStructuredParams("education"); }
export async function generateMetadata({ params }: PageProps<"/education/[slug]">): Promise<Metadata> { const { slug } = await params; const detail = getStructuredDetail("education", slug); return detail ? { title: detail.title, description: structuredSections.education.description, alternates: { canonical: `/education/${slug}` } } : {}; }
export default async function EducationDetailPage({ params }: PageProps<"/education/[slug]">) { const { slug } = await params; const detail = getStructuredDetail("education", slug); if (!detail) notFound(); return <StructuredDetailPage title={detail.title} items={detail.items} description={structuredSections.education.description} />; }
