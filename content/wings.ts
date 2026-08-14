import { wingSchema } from "@/content/schema";

export const getWingHref = (wingId: string) => `/wings/${wingId}` as const;

export const getDivisionHref = (wingId: string, divisionId: string) =>
  `/wings/${wingId}/${divisionId}` as const;

export const wings = wingSchema.array().parse([
  {
    id: "research-technology",
    title: "Research & Technology Wing",
    deanTitle: "Dean, Research & Technology",
    description:
      "Coordinates frontier semiconductor research, technology development and technical collaboration across the society.",
    divisions: [
      {
        id: "semiconductor-research-advanced-technologies",
        title: "Division of Semiconductor Research & Advanced Technologies",
        description:
          "Advances research programmes in semiconductor devices, architectures and emerging technologies.",
        focusAreas: ["Advanced device research", "Emerging semiconductor technologies"],
      },
      {
        id: "integrated-circuit-vlsi-design",
        title: "Division of Integrated Circuit & VLSI Design",
        description:
          "Builds capability in integrated circuit architecture, digital design and VLSI implementation.",
        focusAreas: ["IC architecture", "Digital and analog VLSI design"],
      },
      {
        id: "eda-verification-semiconductor-ip",
        title: "Division of EDA, Verification & Semiconductor IP",
        description:
          "Develops expertise in electronic design automation, verification methodologies and reusable IP.",
        focusAreas: ["EDA workflows", "Verification and semiconductor IP"],
      },
      {
        id: "semiconductor-manufacturing-fabrication",
        title: "Division of Semiconductor Manufacturing & Fabrication",
        description:
          "Supports knowledge exchange on fabrication processes, manufacturing capability and facilities.",
        focusAreas: ["Fabrication processes", "Manufacturing capability"],
      },
      {
        id: "semiconductor-packaging-assembly-testing",
        title: "Division of Semiconductor Packaging, Assembly & Testing",
        description:
          "Strengthens capability in advanced packaging, assembly operations and semiconductor test.",
        focusAreas: ["Advanced packaging", "Assembly and test engineering"],
      },
      {
        id: "semiconductor-materials-equipment-supply-chain",
        title: "Division of Semiconductor Materials, Equipment & Supply Chain",
        description:
          "Connects research and industry around materials, equipment and resilient semiconductor supply chains.",
        focusAreas: ["Materials and equipment", "Supply chain resilience"],
      },
      {
        id: "embedded-systems-electronics-semiconductor-applications",
        title: "Division of Embedded Systems, Electronics & Semiconductor Applications",
        description:
          "Translates semiconductor capability into embedded systems, electronics and applied solutions.",
        focusAreas: ["Embedded systems", "Applied electronics and systems"],
      },
    ],
  },
  {
    id: "education-workforce-professional-development",
    title: "Education, Workforce & Professional Development Wing",
    deanTitle: "Dean, Education, Workforce & Professional Development",
    description:
      "Builds the education, skills and professional pathways needed for a competitive semiconductor workforce.",
    divisions: [
      {
        id: "semiconductor-education-training-talent-development",
        title: "Division of Semiconductor Education, Training & Talent Development",
        description:
          "Designs education and training pathways that prepare learners for semiconductor careers.",
        focusAreas: ["Semiconductor curricula", "Training and talent pipelines"],
      },
      {
        id: "semiconductor-workforce-skills-professional-development",
        title: "Division of Semiconductor Workforce, Skills & Professional Development",
        description:
          "Supports continuing skills development and professional growth across the semiconductor ecosystem.",
        focusAreas: ["Workforce skills", "Continuing professional development"],
      },
      {
        id: "semiconductor-student-young-professionals-development",
        title: "Division of Semiconductor Student & Young Professionals Development",
        description:
          "Creates networks, programmes and opportunities for students and early-career professionals.",
        focusAreas: ["Student engagement", "Young professional networks"],
      },
    ],
  },
  {
    id: "industry-innovation-commercialization",
    title: "Industry, Innovation & Commercialization Wing",
    deanTitle: "Dean, Industry, Innovation & Commercialization",
    description:
      "Connects research, investment and entrepreneurship to accelerate semiconductor innovation and commercialization.",
    divisions: [
      {
        id: "industry-investment-technology-commercialization",
        title: "Division of Industry, Investment & Technology Commercialization",
        description:
          "Builds connections between industry needs, investment opportunities and deployable technologies.",
        focusAreas: ["Industry engagement", "Technology commercialization"],
      },
      {
        id: "entrepreneurship-startups-semiconductor-innovation",
        title: "Division of Entrepreneurship, Startups & Semiconductor Innovation",
        description:
          "Nurtures founders and ventures building products, services and technologies for the semiconductor sector.",
        focusAreas: ["Startup development", "Semiconductor innovation"],
      },
      {
        id: "semiconductor-investment-finance-economic-development",
        title: "Division of Semiconductor Investment, Finance & Economic Development",
        description:
          "Encourages informed investment and economic development across the semiconductor value chain.",
        focusAreas: ["Investment readiness", "Finance and economic impact"],
      },
      {
        id: "semiconductor-technology-transfer-ip-commercialization",
        title: "Division of Semiconductor Technology Transfer, IP & Commercialization",
        description:
          "Supports responsible technology transfer, intellectual property development and market adoption.",
        focusAreas: ["Technology transfer", "Intellectual property and licensing"],
      },
    ],
  },
  {
    id: "policy-standards-international-affairs",
    title: "Policy, Standards & International Affairs Wing",
    deanTitle: "Dean, Policy, Standards & International Affairs",
    description:
      "Shapes evidence-based policy, quality frameworks and international collaboration for the semiconductor sector.",
    divisions: [
      {
        id: "semiconductor-policy-strategy-industry-development",
        title: "Division of Semiconductor Policy, Strategy & Industry Development",
        description:
          "Contributes research and dialogue to long-term semiconductor policy and industry strategy.",
        focusAreas: ["Policy research", "Industry development strategy"],
      },
      {
        id: "academia-research-collaboration-international-affairs",
        title: "Division of Academia, Research Collaboration & International Affairs",
        description:
          "Expands academic partnerships, collaborative research and international engagement.",
        focusAreas: ["Academic collaboration", "International research partnerships"],
      },
      {
        id: "semiconductor-standards-certification-quality",
        title: "Division of Semiconductor Standards, Certification & Quality",
        description:
          "Promotes standards, certification practices and quality culture throughout the ecosystem.",
        focusAreas: ["Standards and certification", "Quality systems"],
      },
    ],
  },
  {
    id: "knowledge-events-ecosystem",
    title: "Knowledge, Events & Ecosystem Wing",
    deanTitle: "Dean, Knowledge, Events & Ecosystem",
    description:
      "Makes semiconductor knowledge accessible and brings the national ecosystem together through trusted platforms.",
    divisions: [
      {
        id: "semiconductor-publications-knowledge-technical-communications",
        title: "Division of Semiconductor Publications, Knowledge & Technical Communications",
        description:
          "Publishes and communicates reliable technical knowledge for practitioners, researchers and learners.",
        focusAreas: ["Technical publications", "Knowledge and communications"],
      },
      {
        id: "conferences-summits-competitions-technical-events",
        title: "Division of Conferences, Summits, Competitions & Technical Events",
        description:
          "Plans high-value forums, competitions and technical events that enable meaningful exchange.",
        focusAreas: ["Conferences and summits", "Competitions and technical events"],
      },
      {
        id: "semiconductor-ecosystem-partnerships-corporate-affairs",
        title: "Division of Semiconductor Ecosystem, Partnerships & Corporate Affairs",
        description:
          "Builds trusted partnerships and coordinates corporate engagement across the semiconductor ecosystem.",
        focusAreas: ["Ecosystem partnerships", "Corporate affairs"],
      },
    ],
  },
]);
