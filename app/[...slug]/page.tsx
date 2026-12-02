import type { Metadata } from "next";
import Link from "next/link";
import type { Route } from "next";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { AboutReferenceLayout } from "@/components/site/about-page";
import { ReferencePageHero } from "@/components/site/reference-page-hero";
import { Reveal } from "@/components/site/reveal";
import { getAllContentPaths, getContentPageByPath } from "@/lib/content";
import { siteConfig } from "@/lib/site";
import { withSeoMetadata } from "@/lib/seo";

const publishedSoonDescription = "Content will be published soon.";
const pressMediaDescription = "Find BSS press statements, media coverage and press contact information.";
const newsletterPageDescription = "Explore newsletter updates and announcements from the Society.";

const dedicatedRoutes = new Set([
  "/",
  "/about/governance",
  "/get-involved",
  "/get-involved/contact-us",
  "/get-involved/careers",
  "/get-involved/internship",
  "/get-involved/partner-with-us",
  "/stay-informed/events",
  "/search",
]);

export function generateStaticParams() {
  return getAllContentPaths()
    .filter((path) => !dedicatedRoutes.has(path))
    .filter((path) => !path.startsWith("/stay-informed/events/"))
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
    pathname === "/stay-informed/newsletter"
      ? `${newsletterPageDescription} ${publishedSoonDescription}`
      : pathname === "/stay-informed/press-and-media"
        ? `${pressMediaDescription} ${publishedSoonDescription}`
      : page.kind === "section"
        ? page.section.description
        : page.item.description;

  return withSeoMetadata({
    title,
    description: description ?? page.section.description,
    alternates: { canonical: pathname },
    ...(pathname === "/stay-informed/newsletter" ||
    pathname === "/stay-informed/press-and-media" ||
    pathname.startsWith("/about/advisory-council/")
      ? { robots: { index: false, follow: true } }
      : {}),
    openGraph: {
      title: `${title} | ${siteConfig.name}`,
      description: description ?? page.section.description,
      url: pathname,
    },
  });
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

  const title = page.kind === "section" ? page.section.title : page.item.title;
  const description =
    pathname === "/stay-informed/newsletter"
      ? newsletterPageDescription
      : pathname === "/stay-informed/press-and-media"
        ? pressMediaDescription
      : page.kind === "section"
        ? page.section.description
        : page.item.description ?? `Part of the ${page.section.title} programme of the society.`;
  const items = page.kind === "section" ? page.items : page.siblings;

  if (pathname === "/stay-informed/newsletter" || pathname === "/stay-informed/press-and-media") {
    return (
      <ReferencePageHero
        title={title}
        description={description}
        notice={publishedSoonDescription}
        breadcrumbs={breadcrumbs}
        className="about-reference-page-hero"
      />
    );
  }

  return (
    <AboutReferenceLayout title={title} description={description} breadcrumbs={breadcrumbs}>
      <div className="grid grid-cols-1 gap-x-16 md:grid-cols-2">
        {items.map((item, index) => (
          <Reveal
            key={item.id}
            delay={(index % 2) * 0.06}
            className={index === items.length - 1 ? "md:col-span-2 md:max-w-[760px]" : undefined}
          >
            <article className="border-t border-[#e4ded7] py-7 sm:py-9">
              <h2 className="font-serif text-[23px] leading-[1.12] font-medium tracking-[-0.035em] text-[#171b27] md:text-[30px]">
                <Link href={item.href as Route} className="transition-colors hover:text-orange-700">
                  {item.title}
                </Link>
              </h2>
              <p className="mt-4 max-w-[520px] text-[15px] leading-[27px] text-[#657188]">
                {item.description ?? `Part of the ${page.section.title} programme of the society.`}
              </p>
              <Link
                href={item.href as Route}
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-orange-700 hover:text-orange-600"
              >
                Learn more
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </article>
          </Reveal>
        ))}
      </div>
      <Reveal delay={0.1}>
        <div className="border-y border-[#e4ded7] py-7 text-center sm:py-8">
          <p className="mx-auto max-w-xl text-sm leading-relaxed text-[#657188]">
            Questions about this area? Contact the society at{" "}
            <a href={`mailto:${siteConfig.contact.email}`} className="font-semibold text-orange-700 hover:underline">
              {siteConfig.contact.email}
            </a>{" "}
            or become a member to get involved.
          </p>
        </div>
      </Reveal>
    </AboutReferenceLayout>
  );
}
