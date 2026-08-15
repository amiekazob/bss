import type { Metadata } from "next";
import Link from "next/link";
import type { Route } from "next";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { Container } from "@/components/site/container";
import { PageHeader } from "@/components/site/page-header";
import { Reveal } from "@/components/site/reveal";
import { getAllContentPaths, getContentPageByPath } from "@/lib/content";
import { siteConfig } from "@/lib/site";

const dedicatedRoutes = new Set([
  "/",
  "/contact",
  "/events",
  "/membership",
  "/publications",
  "/search",
  "/wings",
]);

export function generateStaticParams() {
  return getAllContentPaths()
    .filter((path) => !dedicatedRoutes.has(path))
    .filter((path) => !path.startsWith("/wings/"))
    .filter((path) => !path.startsWith("/events/"))
    .filter((path) => !path.startsWith("/publications/"))
    .map((path) => ({ slug: path.split("/").filter(Boolean) }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[...slug]">): Promise<Metadata> {
  const { slug } = await params;
  const pathname = `/${slug.join("/")}`;
  const page = await getContentPageByPath(pathname);
  if (!page) return {};

  const title = page.kind === "section" ? page.section.title : page.item.title;
  const description =
    page.kind === "section" ? page.section.description : page.item.description;

  return {
    title,
    description: description ?? page.section.description,
    alternates: { canonical: pathname },
    openGraph: {
      title: `${title} | ${siteConfig.name}`,
      description: description ?? page.section.description,
      url: pathname,
    },
  };
}

export default async function ContentPage({ params }: PageProps<"/[...slug]">) {
  const { slug } = await params;
  const pathname = `/${slug.join("/")}`;
  const page = await getContentPageByPath(pathname);
  if (!page) notFound();

  const breadcrumbs =
    page.kind === "section"
      ? [{ label: "Home", href: "/" }, { label: page.section.title }]
      : [
          { label: "Home", href: "/" },
          { label: page.section.title, href: page.section.href },
          { label: page.item.title },
        ];

  return (
    <>
      <PageHeader
        eyebrow={page.kind === "section" ? "Bangladesh Semiconductor Society" : page.section.title}
        title={page.kind === "section" ? page.section.title : page.item.title}
        description={
          page.kind === "section" ? page.section.description : page.item.description
        }
      />
      <section className="relative overflow-hidden bg-background py-14 sm:py-16 dark:bg-[#0d0315]">
        <div aria-hidden="true" className="bss-glow-violet pointer-events-none absolute bottom-[-16rem] left-1/2 size-[34rem] -translate-x-1/2 blur-3xl" />
        <Container className="relative">
          <Breadcrumbs items={breadcrumbs} />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {(page.kind === "section" ? page.items : page.siblings).map((item, index) => (
              <Reveal key={item.id} delay={(index % 3) * 0.05}>
                <Link
                  href={item.href as Route}
                  className="group bss-glass flex h-full flex-col rounded-[1.25rem] p-6 transition-all hover:-translate-y-0.5 hover:border-violet-300/25"
                >
                  <h2 className="text-base leading-snug font-bold text-foreground dark:text-slate-100">
                    {item.title}
                  </h2>
                  {item.description ? (
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground dark:text-slate-500">
                      {item.description}
                    </p>
                  ) : (
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground dark:text-slate-500">
                      Part of the {page.section.title} programme of the society.
                    </p>
                  )}
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-violet-700 dark:text-violet-300">
                    Learn more
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.1}>
            <div className="bss-glass mt-10 rounded-[1.5rem] p-8 text-center">
              <p className="mx-auto max-w-xl text-sm leading-relaxed text-muted-foreground dark:text-slate-400">
                Questions about this area? Contact the society at{" "}
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="font-semibold text-violet-700 hover:underline dark:text-violet-300"
                >
                  {siteConfig.contact.email}
                </a>{" "}
                or become a member to get involved.
              </p>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
