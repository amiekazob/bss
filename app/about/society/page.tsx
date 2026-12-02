import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { Container } from "@/components/site/container";
import { withSeoMetadata } from "@/lib/seo";

export const metadata: Metadata = withSeoMetadata({
  title: "About the Society",
  description:
    "The Bangladesh Semiconductor Society is dedicated to advancing semiconductor science, engineering, technology, research, education and professional development.",
  alternates: { canonical: "/about/society" },
});

const sectionHeadingClass =
  "font-serif text-[26px] leading-tight font-medium tracking-[-0.03em] text-[#171b27] sm:text-[30px]";

const paragraphClass = "text-[16px] leading-[1.85] text-[#59677b]";

export default function AboutSocietyPage() {
  return (
    <main className="bg-white">
      <div className="border-b border-[#ece8df] py-3 sm:py-4">
        <Container>
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "About BSS", href: "/about" },
              { label: "About the Society" },
            ]}
          />
        </Container>
      </div>

      <Container className="max-w-[1056px] px-[19px] py-12 sm:py-16 md:py-20">
        <article className="mx-auto max-w-[860px]">
          <h1 className="font-serif text-[40px] leading-[1.08] font-medium tracking-[-0.04em] text-[#122a4d] sm:text-[52px]">
            About the Society
          </h1>

          <section className="mt-8 sm:mt-10">
            <h2 className={sectionHeadingClass}>
              Advancing Semiconductor Science, Technology and Professional Excellence
            </h2>
            <div className="mt-5 space-y-5">
              <p className={paragraphClass}>
                The <strong>Bangladesh Semiconductor Society (BSS)</strong> is a
                professional and scientific society dedicated to advancing
                semiconductor science, engineering, technology, research,
                education and professional development. The Society seeks to
                contribute to the advancement of the semiconductor ecosystem by
                connecting professionals, researchers, academics, students,
                industry stakeholders and institutions across disciplines and
                geographical boundaries.
              </p>
              <p className={paragraphClass}>
                Recognising the strategic importance of semiconductors in the
                modern technological landscape, BSS works to promote knowledge
                exchange, scientific research, technological innovation,
                professional excellence and meaningful collaboration across the
                global semiconductor community.
              </p>
              <p className={paragraphClass}>
                Through its activities, specialised initiatives and
                institutional programmes, the Society aims to support the
                development of knowledge, capabilities and professional networks
                required to advance semiconductor technologies and strengthen
                participation in the global semiconductor ecosystem.
              </p>
            </div>
          </section>

          <section className="mt-10 border-t border-[#e7e2d7] pt-8 sm:mt-12 sm:pt-10">
            <h2 className={sectionHeadingClass}>Our Purpose</h2>
            <p className={`${paragraphClass} mt-5`}>
              BSS seeks to foster an environment where semiconductor knowledge,
              scientific inquiry, engineering excellence and professional
              collaboration can thrive. It works to encourage interdisciplinary
              engagement, support emerging talent, promote research and
              innovation, facilitate industry–academia cooperation and
              contribute to informed discussions on semiconductor technology,
              policy and development.
            </p>
          </section>

          <section className="mt-10 border-t border-[#e7e2d7] pt-8 sm:mt-12 sm:pt-10">
            <h2 className={sectionHeadingClass}>Our Approach</h2>
            <div className="mt-5 space-y-5">
              <p className={paragraphClass}>
                BSS advances its mission through professional engagement,
                scientific and technical activities, research initiatives,
                educational programmes, knowledge dissemination, institutional
                collaboration and international engagement.
              </p>
              <p className={paragraphClass}>
                The Society also seeks to establish specialised centres,
                institutes, laboratories, academies and other internal units to
                address specific areas of semiconductor science, technology,
                research and professional development.
              </p>
            </div>
          </section>

          <section className="mt-10 border-t border-[#e7e2d7] pt-8 sm:mt-12 sm:pt-10">
            <h2 className={sectionHeadingClass}>A Global Professional Community</h2>
            <p className={`${paragraphClass} mt-5`}>
              BSS seeks to connect semiconductor professionals, researchers,
              academics, students and organisations through a collaborative
              professional network. Through its Fellowship programme and other
              professional engagement opportunities, the Society encourages the
              exchange of expertise, recognition of professional contributions
              and the development of meaningful connections across the
              semiconductor ecosystem.
            </p>
          </section>

          <section className="mt-10 border-t border-[#e7e2d7] pt-8 sm:mt-12 sm:pt-10">
            <h2 className={sectionHeadingClass}>Our Commitment</h2>
            <p className={`${paragraphClass} mt-5`}>
              The Bangladesh Semiconductor Society is committed to supporting
              the advancement of semiconductor knowledge, strengthening
              professional capabilities, encouraging innovation and
              contributing to the development of a globally connected
              semiconductor ecosystem.
            </p>
          </section>
        </article>
      </Container>
    </main>
  );
}
