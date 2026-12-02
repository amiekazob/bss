import type { Metadata } from "next";
import { Container } from "@/components/site/container";
import { ProfessionalFellowshipHero } from "@/components/site/professional-fellowship-hero";
import { ButtonLink } from "@/components/ui/button";
import { withSeoMetadata } from "@/lib/seo";

const description =
  "Professional Fellowship applications are accepted during Open Calls announced by the Bangladesh Semiconductor Society.";

export const metadata: Metadata = withSeoMetadata({
  title: "Eligibility & Criteria | Professional Fellowship",
  description,
  alternates: {
    canonical: "/fellowship/professional-fellowship/eligibility-criteria",
  },
});

export default function ProfessionalFellowshipEligibilityPage() {
  return (
    <>
      <ProfessionalFellowshipHero
        title="Professional Fellowship"
        layout="immersive"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Fellowship", href: "/fellowship" },
          {
            label: "Professional Fellowship",
            href: "/fellowship/professional-fellowship",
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
                Application schedule
              </p>
              <h3 className="mt-3 text-xl font-extrabold tracking-tight text-foreground sm:text-2xl">
                Applications open during BSS Open Calls
              </h3>
              <div className="mt-5 space-y-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                <p>
                  The Professional Fellowship is not open for applications throughout the year. The
                  Bangladesh Semiconductor Society (BSS) will announce an Open Call when applications
                  are invited.
                </p>
                <p>
                  When BSS publishes an Open Call, professionals whose experience and background
                  match the eligibility criteria announced for that call may apply within the stated
                  application period.
                </p>
                <p>
                  The applicable criteria, dates, and submission instructions will be shared with
                  each Open Call.
                </p>
              </div>
              <div className="mt-7 border-t border-border pt-6">
                <ButtonLink href="/fellowship/professional-fellowship/apply-now" size="lg">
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