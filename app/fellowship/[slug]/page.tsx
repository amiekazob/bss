import type { Metadata } from "next";
import Link from "next/link";
import type { Route } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowRight, BadgeCheck, CheckCircle2, UserRound } from "lucide-react";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { Container } from "@/components/site/container";
import { PageHeader } from "@/components/site/page-header";
import { Reveal } from "@/components/site/reveal";
import { Button } from "@/components/ui/button";
import { fellowshipTypes } from "@/content/fellowship";
import { getFellowshipTypeBySlug } from "@/lib/content";
import { siteConfig } from "@/lib/site";

export function generateStaticParams() {
  return fellowshipTypes.map((type) => ({ slug: type.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/fellowship/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const type = await getFellowshipTypeBySlug(slug);
  if (!type) return {};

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

export default function FellowshipTypePage({ params }: PageProps<"/fellowship/[slug]">) {
  return (
    <Suspense fallback={<div className="bg-white py-14"><div className="bss-glass h-40 animate-pulse rounded-[1.5rem]" /></div>}>
      <FellowshipTypeContent params={params} />
    </Suspense>
  );
}

async function FellowshipTypeContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const type = await getFellowshipTypeBySlug(slug);
  if (!type) notFound();

  return (
    <>
      <PageHeader eyebrow="Fellowship & Professional Recognition" title={type.title} description={type.description} />
      <section className="bg-white py-14 sm:py-16">
        <Container>
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Fellowship", href: "/fellowship" },
              { label: type.title },
            ]}
          />
          <div className="mt-8 grid gap-6 lg:grid-cols-[1.6fr_1fr]">
            <Reveal>
              <article className="bss-glass rounded-[1.5rem] p-6 sm:p-8">
                <h2 className="text-lg font-bold text-foreground">About this fellowship</h2>
                <div className="mt-3 space-y-4">
                  {type.paragraphs.map((paragraph) => (
                    <p key={paragraph} className="text-sm leading-relaxed text-muted-foreground">
                      {paragraph}
                    </p>
                  ))}
                </div>
                <div className="mt-6 border-t border-border pt-6">
                  <h2 className="text-lg font-bold text-foreground">Benefits</h2>
                  <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                    {type.benefits.map((benefit) => (
                      <li
                        key={benefit}
                        className="flex items-start gap-2.5 rounded-lg border border-border bg-slate-50/60 p-3 text-sm leading-snug text-slate-700"
                      >
                        <BadgeCheck className="mt-0.5 size-4 shrink-0 text-orange-600" aria-hidden="true" />
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
            <Reveal delay={0.08}>
              <aside className="bss-glass flex h-full flex-col rounded-[1.5rem] p-6">
                <h2 className="flex items-center gap-2 text-lg font-bold text-foreground">
                  <UserRound className="size-5 text-orange-600" aria-hidden="true" />
                  Eligibility
                </h2>
                <ul className="mt-4 flex-1 space-y-3">
                  {type.eligibility.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-snug text-muted-foreground"
                    >
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-orange-600" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="mt-6 border-t border-border pt-6">
                  <Button
                    render={<Link href={"/contact" as Route} />}
                    className="w-full rounded-lg bg-orange-500 text-white hover:bg-orange-400"
                  >
                    Express interest
                    <ArrowRight data-icon="inline-end" className="size-4" aria-hidden="true" />
                  </Button>
                </div>
              </aside>
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}
