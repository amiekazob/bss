import type { Metadata } from "next";
import { Container } from "@/components/site/container";
import { ProfessionalFellowshipHero } from "@/components/site/professional-fellowship-hero";
import { ButtonLink } from "@/components/ui/button";
import { withSeoMetadata } from "@/lib/seo";

const description =
  "Research Fellowship eligibility and application details are published during Open Calls announced by BSS.";

export const metadata: Metadata = withSeoMetadata({
  title: "Eligibility & Criteria | Research Fellowship",
  description,
  alternates: {
    canonical: "/fellowship/research-fellowship/eligibility-criteria",
  },
});

export default function ResearchFellowshipEligibilityPage() {
  return (
    <>
      <ProfessionalFellowshipHero
        title="Research Fellowship"
        layout="immersive"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Fellowship", href: "/fellowship" },
          {
            label: "Research Fellowship",
            href: "/fellowship/research-fellowship",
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
                  The Research Fellowship recognises researchers, academics, scientists and research
                  professionals engaged in semiconductor-related scientific research, academic
                  inquiry and technology development. BSS invites applications through official
                  Open Calls; there is no year-round application window.
                </p>
                <p>
                  When an Open Call is announced, researchers and academics whose semiconductor-related
                  work matches its published eligibility criteria may apply during the stated period.
                  Each call will include the requirements, dates and submission instructions.
                </p>
              </div>
              <div className="mt-7 border-t border-border pt-6">
                <ButtonLink href="/fellowship/research-fellowship/apply-now" size="lg">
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