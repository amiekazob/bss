import type { Metadata } from "next";
import { Container } from "@/components/site/container";
import { ProfessionalFellowshipHero } from "@/components/site/professional-fellowship-hero";
import { ButtonLink } from "@/components/ui/button";
import { withSeoMetadata } from "@/lib/seo";

const description =
  "Honorary Fellowship applications are accepted during Open Calls announced by the Bangladesh Semiconductor Society.";

export const metadata: Metadata = withSeoMetadata({
  title: "Apply Now | Honorary Fellowship",
  description,
  alternates: {
    canonical: "/fellowship/honorary-fellowship/apply-now",
  },
  robots: { index: false, follow: true },
});

export default function ApplyForHonoraryFellowshipPage() {
  return (
    <>
      <ProfessionalFellowshipHero
        title="Honorary Fellowship"
        layout="immersive"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Fellowship", href: "/fellowship" },
          {
            label: "Honorary Fellowship",
            href: "/fellowship/honorary-fellowship",
          },
          { label: "Apply Now" },
        ]}
      />
      <section className="relative z-10 -mt-10 rounded-t-[2rem] bg-white py-8 sm:py-10">
        <Container>
          <div className="mx-auto mt-8 max-w-3xl">
            <h2
              className="text-center text-[39px] leading-[1.08] font-normal tracking-[-0.045em] text-[#292922] uppercase md:text-[76.8px]"
              style={{ fontFamily: '"Segoe UI", Arial, sans-serif' }}
            >
              Apply Now
            </h2>
            <article className="bss-glass mt-5 rounded-[1.5rem] p-6 sm:p-8">
              <p className="text-xs font-bold tracking-[0.16em] text-orange-700 uppercase">
                Open Call applications
              </p>
              <h3 className="mt-3 text-xl font-extrabold tracking-tight text-foreground sm:text-2xl">
                Applications are accepted during announced calls
              </h3>
              <div className="mt-5 space-y-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                <p>
                  The Honorary Fellowship does not have a year-round application window. BSS invites
                  applications through an official Open Call.
                </p>
                <p>
                  When an Open Call is announced, candidates whose service, leadership or
                  contributions meet its published eligibility criteria may apply during the stated
                  application period. The call will include the application instructions and
                  submission details.
                </p>
              </div>
              <div className="mt-7 border-t border-border pt-6">
                <ButtonLink
                  href="/fellowship/honorary-fellowship/eligibility-criteria"
                  variant="outline"
                  size="lg"
                >
                  Eligibility &amp; Criteria
                </ButtonLink>
              </div>
            </article>
          </div>
        </Container>
      </section>
    </>
  );
}
