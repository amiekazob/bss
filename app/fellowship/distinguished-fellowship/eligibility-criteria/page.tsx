import type { Metadata } from "next";
import { Container } from "@/components/site/container";
import { ProfessionalFellowshipHero } from "@/components/site/professional-fellowship-hero";
import { ButtonLink } from "@/components/ui/button";
import { withSeoMetadata } from "@/lib/seo";

const description =
  "Distinguished Fellowship eligibility and application details are published during Open Calls announced by BSS.";

export const metadata: Metadata = withSeoMetadata({
  title: "Eligibility & Criteria | Distinguished Fellowship",
  description,
  alternates: {
    canonical: "/fellowship/distinguished-fellowship/eligibility-criteria",
  },
});

export default function DistinguishedFellowshipEligibilityPage() {
  return (
    <>
      <ProfessionalFellowshipHero
        title="Distinguished Fellowship"
        layout="immersive"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Fellowship", href: "/fellowship" },
          {
            label: "Distinguished Fellowship",
            href: "/fellowship/distinguished-fellowship",
          },
          { label: "Eligibility & Criteria" },
        ]}
      />
      <section className="relative z-10 -mt-10 rounded-t-[2rem] bg-white py-8 sm:py-10">
        <Container>
          <div className="mx-auto mt-8 max-w-3xl">
            <h2
              className="text-center text-[39px] leading-[1.08] font-normal tracking-[-0.045em] text-[#292922] uppercase md:text-[76.8px]"
              style={{ fontFamily: '"Segoe UI", Arial, sans-serif' }}
            >
              Eligibility &amp; Criteria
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
                  The Distinguished Fellowship honours individuals with exceptional and sustained
                  contributions to semiconductor science, engineering, technology, research,
                  education or the broader ecosystem. BSS invites applications through official
                  Open Calls; there is no year-round application window.
                </p>
                <p>
                  When an Open Call is announced, individuals whose achievements match its published
                  eligibility criteria may apply during the stated period. Each call will include
                  the requirements, dates and submission instructions.
                </p>
              </div>
              <div className="mt-7 border-t border-border pt-6">
                <ButtonLink href="/fellowship/distinguished-fellowship/apply-now" size="lg">
                  Apply Now
                </ButtonLink>
              </div>
            </article>
          </div>
        </Container>
      </section>
    </>
  );
}