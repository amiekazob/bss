import { sectionSchema, navigationLinkSchema } from "@/content/schema";

const link = (id: string, title: string, href: string, description?: string) => ({
  id,
  title,
  href,
  ...(description ? { description } : {}),
});

export const navigationSections = sectionSchema.array().parse([
  {
    id: "about",
    title: "About BSS",
    href: "/about",
    description: "Learn about the Bangladesh Semiconductor Society, its founder, vision, mission, objectives and governance.",
    items: [],
    groups: [
      {
        title: "The Society",
        items: [
          link("about-the-society", "About the Society", "/about/society"),
          link("our-founder", "A Visionary Pragmatist: Our Founder", "/about/founder"),
          link("vision-mission", "Vision & Mission", "/about/vision-mission"),
          link("objectives", "Objectives", "/about/objectives"),
        ],
      },
      {
        title: "Boards & Councils",
        items: [
          link("global-board", "Global Board", "/about/global-board"),
          link("advisors", "Advisors", "/about/advisors"),
          link("advisory-council", "Advisory Council", "/about/advisory-council"),
          link("international-advisory-council", "International Advisory Council", "/about/international-advisory-council"),
        ],
      },
      {
        title: "Boards & Governance",
        items: [
          link("governing-body", "Governing Body", "/about/governing-body"),
          link("governance", "Governance", "/about/governance"),
        ],
      },
    ],
  },
  {
    id: "research-areas",
    title: "Research Areas",
    href: "/research/research-areas",
    description: "Explore the semiconductor technologies and disciplines that BSS advances through research.",
    items: [],
  },
  {
    id: "stay-informed",
    title: "Stay Informed",
    href: "/stay-informed",
    description: "News, articles, announcements, events, press and media coverage, and newsletters from the Bangladesh Semiconductor Society.",
    items: [],
    groups: [
      {
        title: "News & Insights",
        items: [
          link("news", "News", "/stay-informed/news-updates"),
          link("semiconductor-insights", "Semiconductor Insights", "/stay-informed/semiconductor-insights"),
          link("articles", "Articles", "/stay-informed/articles"),
        ],
      },
      {
        title: "Press Releases & Events",
        items: [
          link("press-release", "Press Release", "/stay-informed/press-releases"),
          link("events", "Events", "/stay-informed/events"),
        ],
      },
      {
        title: "Media & Newsletter",
        items: [
          link("press-and-media", "Press and Media", "/stay-informed/press-and-media", "Find BSS press statements, media coverage and press contact information."),
          link("newsletter", "Newsletter", "/stay-informed/newsletter", "Explore newsletter updates and announcements from the Society."),
        ],
      },
    ],
  },
  {
    id: "get-involved",
    title: "Get Involved",
    href: "/get-involved",
    description: "Explore careers, internships, partnerships and ways to connect with the Bangladesh Semiconductor Society.",
    items: [],
    groups: [
      {
        title: "Contribute",
        items: [
          link("career", "Career", "/get-involved/careers", "Explore career pathways connected to Bangladesh’s semiconductor ecosystem."),
          link("internship", "Internship", "/get-involved/internship", "Explore practical learning pathways for students and early-career professionals."),
          link("partner-with-us", "Partner with Us", "/get-involved/partner-with-us", "Collaborate with BSS across research, education, workforce development and industry engagement."),
        ],
      },
      {
        title: "Get in Touch",
        items: [link("contact-us", "Contact Us", "/get-involved/contact-us", "Contact the Society about membership, partnerships, events or general enquiries.")],
      },
    ],
  },
  {
    id: "fellowship",
    title: "Fellowship",
    href: "/fellowship",
    description: "Professional recognition pathways for individuals contributing to Bangladesh's semiconductor ecosystem.",
    items: [],
    groups: [
      {
        title: "Overview",
        items: [link("fellowship", "Fellowship", "/fellowship")],
      },
      {
        title: "Fellowship Pathways",
        items: [
          link("professional-fellowship", "Professional Fellowship", "/fellowship/professional-fellowship"),
          link("research-fellowship", "Research Fellowship", "/fellowship/research-fellowship"),
          link("student-fellowship", "Student Fellowship", "/fellowship/student-fellowship"),
        ],
      },
      {
        title: "Distinguished Recognition",
        items: [
          link("honorary-fellowship", "Honorary Fellowship", "/fellowship/honorary-fellowship"),
          link("distinguished-fellowship", "Distinguished Fellowship", "/fellowship/distinguished-fellowship"),
        ],
      },
    ],
  },
  {
    id: "advisory-council",
    title: "Advisory Council",
    href: "/about/advisory-council",
    description: "Connect with the advisory councils guiding BSS across policy, technology, industry, finance and global affairs.",
    items: [],
    groups: [
      {
        title: "Policy & Technology",
        items: [
          link("government-affairs-advisory-council", "Government Affairs Advisory Council", "/about/advisory-council/government-affairs-advisory-council"),
          link("policy-regulatory-advisory-council", "Policy & Regulatory Advisory Council", "/about/advisory-council/policy-regulatory-advisory-council"),
          link("technology-semiconductor-advisory-council", "Technology & Semiconductor Advisory Council", "/about/advisory-council/technology-semiconductor-advisory-council"),
        ],
      },
      {
        title: "Industry, Research & Investment",
        items: [
          link("industry-manufacturing-advisory-council", "Industry & Manufacturing Advisory Council", "/about/advisory-council/industry-manufacturing-advisory-council"),
          link("academic-research-advisory-council", "Academic & Research Advisory Council", "/about/advisory-council/academic-research-advisory-council"),
          link("investment-venture-capital-advisory-council", "Investment & Venture Capital Advisory Council", "/about/advisory-council/investment-venture-capital-advisory-council"),
        ],
      },
      {
        title: "Finance & Global Affairs",
        items: [
          link("banking-finance-advisory-council", "Banking & Finance Advisory Council", "/about/advisory-council/banking-finance-advisory-council"),
          link("legal-ip-compliance-advisory-council", "Legal, IP & Compliance Advisory Council", "/about/advisory-council/legal-ip-compliance-advisory-council"),
          link("international-global-affairs-advisory-council", "International & Global Affairs Advisory Council", "/about/advisory-council/international-global-affairs-advisory-council"),
        ],
      },
      {
        title: "Engagement",
        items: [
          link("special-invitees", "Special Invitees", "/about/advisory-council/engagement/special-invitees"),
          link("policy-dialogues", "Policy Dialogues", "/about/advisory-council/engagement/policy-dialogues"),
          link("government-industry-engagement", "Government & Industry Engagement", "/about/advisory-council/engagement/government-industry-engagement"),
          link("strategic-consultations", "Strategic Consultations", "/about/advisory-council/engagement/strategic-consultations"),
        ],
      },
    ],
  },
  {
    id: "more",
    title: "More",
    href: "/more",
    description: "Policy, standards and international affairs from the society.",
    items: [],
    groups: [
      {
        title: "Policy & Standards",
        items: [link("policy-standards-international-affairs", "Policy, Standards & International Affairs", "/more/policy-standards-international-affairs")],
      },
    ],
  },
]);

export const utilityNavigation = navigationLinkSchema.array().parse([
  link("search", "Search", "/search"),
  link("become-a-fellow", "Become a Fellow", "/fellowship"),
]);
