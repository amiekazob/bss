import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/site/container";
import { FellowshipDocument } from "@/components/site/fellowship-document";
import { ProfessionalFellowshipHero } from "@/components/site/professional-fellowship-hero";
import { ButtonLink } from "@/components/ui/button";
import { fellowshipTypes } from "@/content/fellowship";
import { getFellowshipTypeBySlug } from "@/lib/content";
import { siteConfig } from "@/lib/site";
import { withSeoMetadata } from "@/lib/seo";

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

  return withSeoMetadata({
    title: type.title,
    description: type.description,
    alternates: { canonical: `/fellowship/${type.slug}` },
    openGraph: {
      title: `${type.title} | ${siteConfig.name}`,
      description: type.description,
      url: `/fellowship/${type.slug}`,
    },
  });
}

export default async function FellowshipTypePage({
  params,
}: PageProps<"/fellowship/[slug]">) {
  const { slug } = await params;
  const type = await getFellowshipTypeBySlug(slug);
  if (!type || type.isOverview) notFound();
  const hasApplicationRoutes =
    type.slug === "professional-fellowship" ||
    type.slug === "research-fellowship" ||
    type.slug === "distinguished-fellowship" ||
    type.slug === "honorary-fellowship" ||
    type.slug === "student-fellowship";
  const isImmersiveHero = hasApplicationRoutes;
  return (
    <>
      <ProfessionalFellowshipHero
        title={type.title}
        layout={isImmersiveHero ? "immersive" : "reference"}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Fellowship", href: "/fellowship" },
          { label: type.title },
        ]}
      />
      <section
        className={
          isImmersiveHero
            ? "relative z-10 -mt-10 rounded-t-[2rem] bg-white py-8 sm:py-10"
            : "bg-white pb-8 pt-3 sm:pb-10 sm:pt-4"
        }
      >
        <Container>
          <div className="mx-auto max-w-3xl">
            <FellowshipDocument type={type} />
            {hasApplicationRoutes && (
              <div className="mt-8 flex flex-wrap gap-3 border-t border-border pt-6">
                <ButtonLink
                  href={
                    type.slug === "research-fellowship"
                      ? "/fellowship/research-fellowship/eligibility-criteria"
                      : type.slug === "distinguished-fellowship"
                        ? "/fellowship/distinguished-fellowship/eligibility-criteria"
                        : type.slug === "honorary-fellowship"
                          ? "/fellowship/honorary-fellowship/eligibility-criteria"
                        : type.slug === "student-fellowship"
                          ? "/fellowship/student-fellowship/eligibility-criteria"
                          : "/fellowship/professional-fellowship/eligibility-criteria"
                  }
                  variant="outline"
                  size="lg"
                >
                  Eligibility &amp; Criteria
                </ButtonLink>
                <ButtonLink
                  href={
                    type.slug === "research-fellowship"
                      ? "/fellowship/research-fellowship/apply-now"
                      : type.slug === "distinguished-fellowship"
                        ? "/fellowship/distinguished-fellowship/apply-now"
                        : type.slug === "honorary-fellowship"
                          ? "/fellowship/honorary-fellowship/apply-now"
                        : type.slug === "student-fellowship"
                          ? "/fellowship/student-fellowship/apply-now"
                          : "/fellowship/professional-fellowship/apply-now"
                  }
                  size="lg"
                >
                  Apply Now
                </ButtonLink>
              </div>
            )}
          </div>
        </Container>
      </section>
    </>
  );
}
