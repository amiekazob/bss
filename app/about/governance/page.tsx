import type { Metadata } from "next";
import Link from "next/link";
import type { Route } from "next";
import { ArrowRight, Building2, ClipboardList, Landmark, Network, ShieldCheck, Sparkles } from "lucide-react";
import { Container } from "@/components/site/container";
import { ReferencePageHero } from "@/components/site/reference-page-hero";
import { Reveal } from "@/components/site/reveal";
import { aboutContent } from "@/content/about";
import { withSeoMetadata } from "@/lib/seo";

export const metadata: Metadata = withSeoMetadata({
  title: "Governance",
  description:
    "Learn how Bangladesh Semiconductor Society brings together leadership, its Governing Body, executive administration and advisory expertise to support accountable institutional work.",
  alternates: { canonical: "/about/governance" },
});

const sections = [
  {
    id: "institutional-framework",
    number: "01",
    title: "Institutional governance framework",
    icon: Landmark,
    paragraphs: [
      "Its governance framework provides the foundation for institutional decision-making, policy oversight, administrative management and the establishment and operation of specialised entities. It is structured to support the Society’s long-term development while maintaining consistency across its programmes and activities.",
    ],
  },
  {
    id: "leadership",
    number: "02",
    title: "Institutional leadership",
    icon: Landmark,
    paragraphs: [
      "The institutional leadership provides strategic direction, policy guidance and overall leadership to Bangladesh Semiconductor Society. It is responsible for safeguarding the Society’s founding principles, institutional objectives and long-term priorities.",
      "The Founder and President provides the highest level of institutional leadership and strategic oversight, ensuring continuity of institutional direction and adherence to BSS’s governing framework.",
      "The Society’s published leadership information identifies Samiul Alam Shajal as Founder and President. The Governing Body listing also records his role as Chairman.",
    ],
  },
  {
    id: "governing-body",
    number: "03",
    title: "The Governing Body",
    icon: ShieldCheck,
    paragraphs: [
      "The Governing Body serves as the principal institutional governance and oversight authority, operating in accordance with the Society’s governing framework.",
      "Its responsibilities may include:",
    ],
  },
  {
    id: "executive-administration",
    number: "04",
    title: "Executive administration",
    icon: ClipboardList,
    paragraphs: [
      "The executive administration is responsible for the day-to-day management and implementation of the Society’s activities.",
      "It coordinates administrative functions, institutional programmes, operational activities, resource management and the implementation of decisions taken by the appropriate governing authorities. Administrative responsibilities may be delegated to designated officeholders and executives in accordance with BSS’s governance framework.",
    ],
  },
  {
    id: "advisory-councils",
    number: "05",
    title: "Advisory bodies and expert engagement",
    icon: Network,
    paragraphs: [
      "Bangladesh Semiconductor Society may establish advisory bodies, expert panels, committees and working groups to provide specialised knowledge, professional guidance and technical recommendations on matters relevant to its activities.",
      "These bodies may bring together semiconductor professionals, academics, researchers, industry representatives and other relevant experts to support institutional decision-making and development.",
    ],
  },
  {
    id: "institutional-entities",
    number: "06",
    title: "Specialised institutional entities and structures",
    icon: Building2,
    paragraphs: [
      "To advance its objectives and expand its areas of engagement, Bangladesh Semiconductor Society may establish, develop and maintain specialised institutional entities under its institutional framework.",
      "Each structure may operate under a designated mandate, leadership, administrative arrangement and terms of reference, subject to the overall BSS governance framework and applicable institutional policies.",
    ],
  },
  {
    id: "oversight-accountability",
    number: "07",
    title: "Oversight and accountability",
    icon: ShieldCheck,
    paragraphs: [
      "Bangladesh Semiconductor Society places importance on responsible leadership, institutional accountability and effective oversight.",
      "Its governance framework provides mechanisms for reviewing BSS activities, monitoring organisational performance, maintaining administrative discipline and ensuring that specialised entities operate within their approved mandates.",
      "All affiliated structures and designated officeholders are expected to operate in accordance with the Society’s governing documents, approved policies and applicable requirements.",
    ],
  },
  {
    id: "institutional-development",
    number: "08",
    title: "Institutional development",
    icon: Sparkles,
    paragraphs: [
      "The governance framework is designed to accommodate the Society’s evolving needs and expanding areas of engagement.",
      "As the semiconductor landscape develops, Bangladesh Semiconductor Society may introduce new organisational structures, specialised entities and administrative arrangements to address emerging challenges, facilitate collaboration and strengthen its institutional capabilities.",
      "Through this adaptable governance framework, the Society seeks to maintain organisational coherence while creating opportunities for specialised development, professional engagement and institutional growth.",
    ],
  },
] as const;

const governingBodyResponsibilities = [
  "Providing institutional policy direction and strategic oversight.",
  "Approving major institutional plans and priorities.",
  "Overseeing organisational development and administration.",
  "Reviewing institutional performance and activities.",
  "Approving the establishment of specialised institutional entities.",
  "Ensuring accountability and compliance with applicable regulations.",
] as const;

const institutionalEntities = [
  ["Centre", "Specialised activities and initiatives focusing on particular areas of semiconductors."],
  ["Institute", "Broader research, specialised knowledge development and institutional activities."],
  ["Academy", "Professional education, training and capacity development."],
  ["Laboratory", "Experimental research, technical testing and technology development."],
  ["Observatory", "Monitoring, analysis, assessment and reporting on semiconductor developments."],
  ["Council", "Professional coordination, expert engagement and institutional cooperation."],
  ["Forum", "Discussion, knowledge exchange and stakeholder engagement."],
  ["Network", "Connections among professionals, organisations and institutions for collaboration."],
  ["Consortium", "Joint research and collaborative initiatives involving multiple organisations."],
  ["Commission", "Specialised reviews, assessments, recommendations and designated institutional responsibilities."],
  ["Bureau", "Technical, administrative and operational coordination in a designated area."],
  ["Chapter", "Regional structures that facilitate BSS activities and engagement across locations."],
] as const;

const advisoryLinks = [
  ["Global Board", "/about/global-board"],
  ["Advisors", "/about/advisors"],
  ["Advisory Council", "/about/advisory-council"],
  ["International Advisory Council", "/about/international-advisory-council"],
] as const;

function SectionHeading({ number, title }: { number: string; title: string }) {
  return (
    <h2 className="grid grid-cols-[42px_minmax(0,1fr)] gap-3 font-serif text-[25px] leading-tight font-medium tracking-[-0.035em] text-[#122a4d] sm:text-[30px]">
      <span className="pt-1 text-xs font-bold tracking-[0.14em] text-[#b8893d]">{number}</span>
      <span>{title}</span>
    </h2>
  );
}

export default async function GovernancePage() {
  const [founderName, founderBodyRole] = aboutContent.governingBody[0];

  return (
    <>
      <ReferencePageHero
        title="Governance"
        description="How Bangladesh Semiconductor Society brings leadership, expertise and accountability together to advance the semiconductor ecosystem."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "About BSS", href: "/about" },
          { label: "Governance" },
        ]}
        className="about-reference-page-hero"
      />
      <section className="bg-white py-7 sm:py-9">
        <Container className="max-w-[1056px] px-[19px] md:px-0 lg:px-0">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_250px] lg:gap-14">
        <div className="min-w-0">
          <Reveal>
            <section className="border-y border-[#e4ded7] py-7 sm:py-9">
              <p className="text-[11px] font-bold tracking-[0.18em] text-[#b8893d] uppercase">
                Governance at BSS
              </p>
              <h2 className="mt-3 max-w-[760px] font-serif text-[27px] leading-tight font-medium tracking-[-0.035em] text-[#122a4d] sm:text-[36px]">
                Strong oversight supports trust, integrity and responsible data stewardship.
              </h2>
              <p className="mt-5 max-w-[760px] text-[15px] leading-[1.85] text-[#657188] sm:text-base">
                Bangladesh Semiconductor Society operates through an institutional governance framework designed to ensure effective leadership, strategic direction, organisational accountability and coordinated administration.
              </p>
            </section>
          </Reveal>

          {sections.map(({ id, number, title, icon: Icon, paragraphs }) => (
            <Reveal key={id}>
              <section id={id} className="scroll-mt-28 border-b border-[#e4ded7] py-8 sm:py-10">
                <div className="flex items-start gap-4">
                  <span className="mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-full border border-[#e4ded7] bg-[#fbfaf7] text-[#122a4d]">
                    <Icon className="size-[18px]" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <SectionHeading number={number} title={title} />
                    <div className="mt-5 max-w-[690px] space-y-4 text-[15px] leading-[1.8] text-[#657188]">
                      {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                    </div>
                  </div>
                </div>

                {id === "leadership" ? (
                  <div className="ml-14 mt-6 max-w-[690px] rounded-xl border border-[#e4ded7] bg-[#fbfaf7] p-5 sm:p-6">
                    <p className="text-[10px] font-bold tracking-[0.16em] text-[#b8893d] uppercase">Founder and President</p>
                    <p className="mt-2 font-serif text-xl font-medium text-[#122a4d]">{founderName}</p>
                  </div>
                ) : null}

                {id === "governing-body" ? (
                  <>
                    <ul className="ml-14 mt-6 max-w-[690px] space-y-2 text-sm leading-relaxed text-[#53627a]">
                      {governingBodyResponsibilities.map((responsibility) => (
                        <li key={responsibility} className="flex gap-3">
                          <span className="text-[#b8893d]" aria-hidden="true">•</span>
                          <span>{responsibility}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="ml-14 mt-8 grid max-w-[760px] gap-0 sm:grid-cols-2 sm:gap-x-8">
                      {aboutContent.governingBody.map(([name, role], index) => (
                        <div key={name} className="flex items-baseline justify-between gap-4 border-t border-[#e4ded7] py-3.5">
                          <span className="text-sm font-semibold text-[#122a4d]">{name}</span>
                          <span className="shrink-0 text-xs text-[#657188]">{index === 0 ? founderBodyRole : role}</span>
                        </div>
                      ))}
                    </div>
                  </>
                ) : null}

                {id === "advisory-councils" ? (
                  <div className="ml-14 mt-6 grid max-w-[760px] gap-3 sm:grid-cols-2">
                    {advisoryLinks.map(([label, href]) => (
                      <Link key={href} href={href as Route} className="group flex items-center justify-between gap-3 border-t border-[#e4ded7] py-3 text-sm font-semibold text-[#122a4d] transition-colors hover:text-orange-700">
                        {label}
                        <ArrowRight className="size-4 shrink-0 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                      </Link>
                    ))}
                  </div>
                ) : null}

                {id === "institutional-entities" ? (
                  <div className="ml-14 mt-6 grid max-w-[760px] gap-x-8 sm:grid-cols-2">
                    {institutionalEntities.map(([name, description]) => (
                      <div key={name} className="border-t border-[#e4ded7] py-3.5">
                        <p className="text-sm font-semibold text-[#122a4d]">{name}</p>
                        <p className="mt-1 text-xs leading-relaxed text-[#657188]">{description}</p>
                      </div>
                    ))}
                  </div>
                ) : null}
              </section>
            </Reveal>
          ))}
        </div>

        <aside className="h-fit border-t border-[#e4ded7] pt-5 lg:sticky lg:top-28 lg:border-t-0 lg:border-l lg:pl-6 lg:pt-0">
          <p className="text-[10px] font-bold tracking-[0.16em] text-orange-700 uppercase">On this page</p>
          <nav aria-label="Governance sections" className="mt-4 space-y-3">
            {sections.map(({ id, number, title }) => (
              <a key={id} href={`#${id}`} className="block text-sm leading-snug text-[#53627a] transition-colors hover:text-orange-700">
                <span className="mr-2 text-[10px] font-bold tracking-wider text-[#b8893d]">{number}</span>{title}
              </a>
            ))}
          </nav>
          <Link href="/about/governing-body" className="group mt-7 inline-flex items-center gap-2 border-t border-[#e4ded7] pt-4 text-sm font-semibold text-[#122a4d] transition-colors hover:text-orange-700">
            View the Governing Body
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </aside>
          </div>
        </Container>
      </section>
    </>
  );
}
