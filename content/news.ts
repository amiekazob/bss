import { newsSchema } from "@/content/schema";

export type PressReleaseRecord = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  publishedAt: string;
  category: string;
  href: string;
  featured: boolean;
  releaseNumber: string;
  dateline: string;
  sections: {
    heading: string;
    paragraphs: string[];
  }[];
};

export const pressReleaseContent: PressReleaseRecord[] = [
  {
    id: "bss-capability-first-semiconductor-strategy",
    slug: "bss-capability-first-semiconductor-strategy",
    title: "Bangladesh Semiconductor Society Calls for a Capability-First Semiconductor Strategy",
    excerpt:
      "BSS sets out practical priorities for strengthening Bangladesh’s participation in the global semiconductor value chain through skills, research, industry collaboration and measurable progress.",
    publishedAt: "2026-11-29",
    category: "Official Statement",
    href: "/stay-informed/press-releases/bss-capability-first-semiconductor-strategy",
    featured: true,
    releaseNumber: "BSS-PR-2026-001",
    dateline: "Dhaka, Bangladesh",
    sections: [
      {
        heading: "A capability-first approach",
        paragraphs: [
          "Dhaka, 29 November 2026 — The Bangladesh Semiconductor Society (BSS) is calling for a capability-first approach to developing Bangladesh’s participation in the semiconductor sector. The Society says long-term progress will depend on building expertise, research capacity and trusted industry relationships around clearly chosen areas of opportunity.",
          "Semiconductors are produced through a highly specialised international value chain. For Bangladesh, a credible strategy should identify where local institutions and companies can build durable strengths, set realistic milestones and connect investment decisions to skills, infrastructure and market demand.",
        ],
      },
      {
        heading: "Build from focused areas of capability",
        paragraphs: [
          "Potential areas for sustained development include chip design and verification, electronic design automation, embedded systems, hardware security, testing and advanced packaging. These fields require different facilities, skills and capital commitments; progress should be assessed on the needs of each area rather than through a single measure of industrial growth.",
          "A phased approach can help universities, research organisations, companies and public institutions identify practical starting points, develop specialist teams and establish the partnerships needed to serve regional and global customers.",
        ],
      },
      {
        heading: "Connect education, research and industry",
        paragraphs: [
          "Workforce development should combine strong engineering fundamentals with hands-on projects, access to current tools and opportunities to learn from industry. Research institutions and universities can contribute by supporting applied research, faculty development and collaboration across electronics, computing and materials science.",
          "BSS emphasises that these efforts are most effective when education and research pathways are connected to real technical problems and when industry partners can contribute feedback, mentorship and opportunities for practical experience.",
        ],
      },
      {
        heading: "Measure progress transparently",
        paragraphs: [
          "The Society encourages stakeholders to define phased and measurable goals for talent development, research output, company readiness and international collaboration. Regular reviews can help decision-makers compare progress with the original objectives and adjust priorities as capabilities and market conditions evolve.",
          "BSS will continue to support informed dialogue among researchers, students, professionals, industry and public institutions as Bangladesh develops its semiconductor ecosystem.",
        ],
      },
      {
        heading: "About Bangladesh Semiconductor Society",
        paragraphs: [
          "Bangladesh Semiconductor Society connects researchers, students, professionals and industry to advance semiconductor research, skills and collaboration in Bangladesh.",
        ],
      },
    ],
  },
  {
    id: "bss-industry-linked-semiconductor-skills-pathways",
    slug: "bss-industry-linked-semiconductor-skills-pathways",
    title: "Bangladesh Semiconductor Society Calls for Industry-Linked Skills Pathways",
    excerpt:
      "BSS urges universities, research institutions and employers to connect semiconductor education with practical engineering work, mentorship and measurable career pathways.",
    publishedAt: "2026-11-29",
    category: "Policy Statement",
    href: "/stay-informed/press-releases/bss-industry-linked-semiconductor-skills-pathways",
    featured: false,
    releaseNumber: "BSS-PR-2026-002",
    dateline: "Dhaka, Bangladesh",
    sections: [
      {
        heading: "Connect learning with engineering practice",
        paragraphs: [
          "Dhaka, 29 November 2026 — The Bangladesh Semiconductor Society (BSS) is calling for closer alignment between semiconductor education and the practical work carried out across the industry. The Society says students need opportunities to apply engineering fundamentals to real design, verification, testing and manufacturing challenges.",
          "Semiconductor careers span a wide range of roles. Clear pathways can help learners understand the skills expected in chip design, electronic design automation, embedded systems, hardware validation, testing and advanced packaging.",
        ],
      },
      {
        heading: "Build durable university–industry links",
        paragraphs: [
          "BSS encourages universities, research organisations and employers to develop sustained channels for curriculum feedback, project mentorship, technical talks and supervised practical experience. Collaboration should give students meaningful exposure to current tools and methods while helping employers communicate the capabilities their teams need.",
          "Where access to specialised equipment or commercial software is limited, shared facilities, research partnerships and carefully designed academic projects can help learners gain relevant experience without overstating what a short course alone can achieve.",
        ],
      },
      {
        heading: "Track outcomes and widen access",
        paragraphs: [
          "The Society recommends measuring progress through practical indicators such as completed engineering projects, research participation, internship quality, faculty development and graduate readiness for relevant roles. These measures can help institutions improve programmes over time and show where additional support is needed.",
          "BSS supports inclusive pathways that welcome learners from different engineering and computing backgrounds and connect them with mentors, research opportunities and the wider semiconductor community.",
        ],
      },
      {
        heading: "About Bangladesh Semiconductor Society",
        paragraphs: [
          "Bangladesh Semiconductor Society connects researchers, students, professionals and industry to advance semiconductor research, skills and collaboration in Bangladesh.",
        ],
      },
    ],
  },
];

export const news = newsSchema.array().parse([]);
