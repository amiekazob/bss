import type { Metadata } from "next";
import Link from "next/link";
import type { Route } from "next";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { Container } from "@/components/site/container";
import { FellowshipDocument } from "@/components/site/fellowship-document";
import { PageHeader } from "@/components/site/page-header";
import { Reveal } from "@/components/site/reveal";
import { Button } from "@/components/ui/button";
import { fellowshipTypes } from "@/content/fellowship";
import { getFellowshipTypeBySlug } from "@/lib/content";
import { siteConfig } from "@/lib/site";

export function generateStaticParams() {
  return fellowshipTypes
    .filter((type) => !type.isOverview)
    .map((type) => ({ slug: type.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/fellowship/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const type = await getFellowshipTypeBySlug(slug);
  if (!type || type.isOverview) return {};

  return {
    title: type.title,
    description: type.description,
    alternates: { canonical: `/fellowship/${type.slug}` },
    openGraph: {
      title: `${type.title} | ${siteConfig.name}`,
      description: type.description,
      url: `/fellowship/${type.slug}`,
    },
  };
}

export default async function FellowshipTypePage({
  params,
}: PageProps<"/fellowship/[slug]">) {
  const { slug } = await params;
  const type = await getFellowshipTypeBySlug(slug);
  if (!type || type.isOverview) notFound();

  return (
    <>
      <PageHeader
        eyebrow="Fellowship & Professional Recognition"
        title={type.title}
        description={type.description}
      />
      <section className="bg-white py-14 sm:py-16">
        <Container>
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Fellowship", href: "/fellowship" },
              { label: type.title },
            ]}
          />
          <FellowshipDocument type={type} />
          <Reveal delay={0.08}>
            <div className="bss-glass mt-10 flex flex-col items-center gap-5 rounded-[1.5rem] p-8 text-center sm:p-10">
              <div>
                <h2 className="text-xl font-extrabold tracking-tight text-foreground">
                  Continue the conversation
                </h2>
                <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">
                  Contact BSS to discuss the application or nomination process and the supporting
                  information required for this fellowship.
                </p>
              </div>
              <Button
                render={<Link href={"/contact" as Route} />}
                className="h-11 rounded-lg bg-orange-500 px-5 text-white hover:bg-orange-400"
              >
                {type.actionLabel}
                <ArrowRight data-icon="inline-end" className="size-4" aria-hidden="true" />
              </Button>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
