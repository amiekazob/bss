import { fellowshipTypeSchema } from "@/content/schema";

const sources = [
  {
    id: "fellowship",
    slug: "fellowship",
    actionLabel: "Apply for Fellowship",
    isOverview: true,
    input: String.raw`[Heading1] Fellowship
[Heading3] A professional community for the semiconductor ecosystem
[FirstParagraph] The Bangladesh Semiconductor Society Fellowship brings together professionals, researchers, students, and others contributing to semiconductor science, technology, and industry.
[BodyText] Explore the fellowship pathways below to see how each connects with BSS.`,
  },
  {
    id: "professional-fellowship",
    slug: "professional-fellowship",
    actionLabel: "Apply for Professional Fellowship",
    isOverview: false,
    input: String.raw`[Heading1] Professional Fellowship
[Heading3] Recognising Professional Excellence in Bangladesh’s Semiconductor Ecosystem
[FirstParagraph] A professional recognition programme for individuals actively engaged in semiconductor industry, engineering, technology, research, design and related fields.
[Heading2] What is Professional Fellowship?
[FirstParagraph] The Professional Fellowship of the Bangladesh Semiconductor Society (BSS) is a professional recognition programme for individuals who are actively engaged in the semiconductor industry, engineering, technology, research, design and related professional fields.
[BodyText] It recognises individuals who demonstrate professional competence, relevant experience, technical expertise and a commitment to advancing semiconductor science, technology and the broader semiconductor ecosystem.
[Heading2] Why Professional Fellowship?
[FirstParagraph] The Professional Fellowship aims to recognise professional contributions, encourage continuous development and strengthen a network of experienced individuals committed to the advancement of the semiconductor sector.
[FirstParagraph] Through this Fellowship, BSS seeks to:
[List] Recognise professional expertise and contributions in semiconductor-related fields.
[List] Encourage professional excellence and continuous learning.
[List] Promote knowledge exchange and collaboration among semiconductor professionals.
[List] Strengthen connections between industry practitioners, researchers and technology experts.
[List] Support the development of a globally connected semiconductor professional community.
[FirstParagraph] The Fellowship provides an opportunity for qualified professionals to become part of the BSS professional community and contribute to its mission of advancing semiconductor science, technology and innovation.`,
  },
  {
    id: "research-fellowship",
    slug: "research-fellowship",
    actionLabel: "Apply for Research Fellowship",
    isOverview: false,
    input: String.raw`[Heading1] Research Fellowship
[Heading3] Supporting research that advances semiconductor technology
[FirstParagraph] The Research Fellowship recognizes research and scientific work that advances semiconductor science, engineering, devices, design, or materials.
[BodyText] It connects researchers and academics who contribute knowledge and innovation to the semiconductor ecosystem.
[Heading2] What is Research Fellowship?
[FirstParagraph] The Research Fellowship of the Bangladesh Semiconductor Society (BSS) is a professional recognition programme for individuals engaged in semiconductor-related scientific research, academic inquiry, technological investigation and the advancement of research-based knowledge.
[BodyText] It recognises researchers, academics, scientists and research professionals who demonstrate research competence, scholarly commitment and meaningful contributions to semiconductor science, engineering and technology.
[Heading2] Why Research Fellowship?
[FirstParagraph] The Research Fellowship aims to recognise research excellence, encourage scientific inquiry and strengthen the research community dedicated to advancing semiconductor knowledge and innovation.
[FirstParagraph] Through this Fellowship, BSS seeks to:
[List] Recognise individuals contributing to semiconductor-related scientific and technological research.
[List] Encourage fundamental, applied and interdisciplinary research.
[List] Promote research excellence, academic integrity and responsible research practices.
[List] Facilitate knowledge exchange and collaboration among researchers, academics and scientific institutions.
[List] Strengthen connections between research, technological innovation and practical applications.
[List] Encourage emerging researchers and support the development of a strong semiconductor research community.
[FirstParagraph] The Fellowship provides a platform for qualified researchers and academics to engage with the BSS professional and scientific community, exchange knowledge and contribute to the advancement of semiconductor research and innovation.`,
  },
  {
    id: "student-fellowship",
    slug: "student-fellowship",
    actionLabel: "Apply for Student Fellowship",
    isOverview: false,
    input: String.raw`[Heading1] Student Fellowship
[Heading3] Encouraging the next generation of semiconductor talent
[FirstParagraph] The Student Fellowship recognizes and encourages students exploring semiconductor science, engineering, technology, and research.
[BodyText] It connects emerging talent with BSS’s professional and scientific community.
[Heading2] What is Student Fellowship?
[FirstParagraph] The Student Fellowship of the Bangladesh Semiconductor Society (BSS) is a student-focused recognition and engagement programme designed for individuals pursuing academic studies in semiconductor-related disciplines and other relevant fields.
[BodyText] It provides an opportunity for students to connect with the semiconductor community, develop their technical knowledge, explore research opportunities and engage with academic, scientific and professional activities related to semiconductor science, engineering and technology.
[Heading2] Why Student Fellowship?
[FirstParagraph] The Student Fellowship aims to encourage student participation, nurture emerging talent and support the development of future generations of semiconductor professionals, researchers and innovators.
[FirstParagraph] Through this Fellowship, BSS seeks to:
[List] Encourage students to explore semiconductor science, engineering and technology.
[List] Promote academic engagement, technical learning and research interests.
[List] Create opportunities for interaction with researchers, academics and industry professionals.
[List] Encourage participation in seminars, workshops, conferences, competitions and other professional activities.
[List] Support knowledge exchange, mentorship and collaboration among students and the wider semiconductor community.
[List] Inspire innovation, research curiosity and continuous learning among emerging talent.
[List] Strengthen the connection between academic learning and the global semiconductor ecosystem.
[FirstParagraph] The Fellowship provides students with an opportunity to become part of the BSS professional and scientific community, expand their knowledge, develop relevant capabilities and prepare for future contributions to semiconductor science, technology and innovation.`,
  },
  {
    id: "honorary-fellowship",
    slug: "honorary-fellowship",
    actionLabel: "Nominate a Candidate",
    isOverview: false,
    input: String.raw`[Heading1] Honorary Fellowship
[Heading3] Recognizing distinguished service to the semiconductor community
[FirstParagraph] Honorary Fellowship is BSS’s special recognition of individuals whose service, leadership, or contributions have meaningfully supported the semiconductor community.
[BodyText] It acknowledges lasting contributions to semiconductor science, education, innovation, and ecosystem development.
[Heading2] What is Honorary Fellowship?
[FirstParagraph] The Honorary Fellowship of the Bangladesh Semiconductor Society (BSS) is a special form of recognition conferred upon individuals who have made significant contributions to the advancement of semiconductor science, engineering, technology, education or the broader technological ecosystem.
[BodyText] It honours eminent personalities, distinguished leaders, academics, policymakers, institutional representatives and other individuals whose exceptional service, leadership, influence or support has contributed meaningfully to the development of the semiconductor sector and its related fields.
[Heading2] Why Honorary Fellowship?
[FirstParagraph] The Honorary Fellowship aims to recognise distinguished service, acknowledge meaningful contributions and honour individuals whose commitment, influence or support has helped advance semiconductor science, technology, research, education and institutional development.
[FirstParagraph] Through this Fellowship, BSS seeks to:
[List] Honour individuals for their significant contributions to semiconductor-related fields and technological advancement.
[List] Recognise distinguished service and leadership in supporting the semiconductor ecosystem.
[List] Acknowledge contributions to education, research, institutional development and technological cooperation.
[List] Recognise individuals who have facilitated meaningful collaboration between academia, industry, government and research institutions.
[List] Appreciate exceptional support for the advancement of semiconductor science, engineering and technology.
[List] Strengthen relationships with distinguished individuals who share a commitment to technological progress and the development of the global semiconductor community.
[FirstParagraph] The Honorary Fellowship represents a special recognition by BSS, acknowledging individuals whose service, influence and contributions have meaningfully supported the advancement of semiconductor science, technology and the broader ecosystem.`,
  },
  {
    id: "distinguished-fellowship",
    slug: "distinguished-fellowship",
    actionLabel: "Apply for Distinguished Fellowship",
    isOverview: false,
    input: String.raw`[Heading1] Distinguished Fellowship
[Heading3] Honoring exceptional achievement and lasting impact
[FirstParagraph] Distinguished Fellowship recognizes individuals whose exceptional achievements have advanced semiconductor science, technology, research, or industry.
[BodyText] It celebrates sustained contributions that help shape the semiconductor ecosystem in Bangladesh and beyond.
[Heading2] What is Distinguished Fellowship?
[FirstParagraph] The Distinguished Fellowship of the Bangladesh Semiconductor Society (BSS) is a prestigious recognition programme honouring individuals who have made exceptional and sustained contributions to semiconductor science, engineering, technology, research, education or the broader semiconductor ecosystem.
[BodyText] It recognises distinguished professionals, eminent academics, scientists, researchers, industry leaders and other accomplished individuals whose achievements, leadership and contributions have significantly advanced their respective fields and contributed to the development of the global semiconductor community.
[Heading2] Why Distinguished Fellowship?
[FirstParagraph] The Distinguished Fellowship aims to honour outstanding achievements, recognise lasting contributions and acknowledge individuals whose work, leadership and influence have made a significant impact on semiconductor science, technology and its related fields.
[FirstParagraph] Through this Fellowship, BSS seeks to:
[List] Honour individuals with exceptional achievements and distinguished contributions to semiconductor-related fields.
[List] Recognise outstanding leadership, professional excellence and sustained contributions.
[List] Acknowledge significant advancements in semiconductor science, engineering, research and technology.
[List] Celebrate contributions to education, institutional development, industry advancement and international cooperation.
[List] Recognise individuals who have influenced the growth and development of the global semiconductor ecosystem.
[List] Inspire future generations through the achievements and contributions of distinguished individuals.
[FirstParagraph] The Distinguished Fellowship represents a mark of professional and scientific recognition by BSS, honouring individuals whose achievements and contributions have left a meaningful and lasting impact on the semiconductor community.`,
  },
] as const;

const studentSectionHeadings = new Set([
  "About this Fellowship",
  "Eligibility & Criteria",
  "Assessment",
  "Benefits",
  "Selection Process",
  "Required Documents",
  "Responsibilities of Student Fellows",
  "Frequently Asked Questions",
  "Join the Next Generation of Semiconductor Talent",
]);

function cleanText(text: string) {
  return text
    .trim()
    .replace(/TheFellowship/g, "The Fellowship")
    .replace(/TheResearch Fellowship/g, "The Research Fellowship")
    .replace(/TheHonorary Fellowship/g, "The Honorary Fellowship")
    .replace(/TheDistinguished Fellowship/g, "The Distinguished Fellowship")
    .replace(/ABankerwho/g, "A banker who")
    .replace(/AnIndustrialistwho/g, "An industrialist who")
    .replace(/ATelecom Executivewho/g, "A telecom executive who")
    .replace(/APharma Executiveinterested/g, "A pharma executive interested")
    .replace(/AnAutomotive Leaderinterested/g, "An automotive leader interested")
    .replace(/APolicy Professionalworking/g, "A policy professional working")
    .replace(/AnInvestorinterested/g, "An investor interested")
    .replace(/ALawyerinterested/g, "A lawyer interested")
    .replace(/AMedia or Communications Leaderinterested/g, "A media or communications leader interested")
    .replace(/theBangladesh/g, "the Bangladesh")
    .replace(/Societyupon/g, "Society upon")
    .replace(/Societyand/g, "Society and")
    .replace(/asFellows/g, "as Fellows")
    .replace(/asProfessional Fellows/g, "as Professional Fellows")
    .replace(/asResearch Fellows/g, "as Research Fellows")
    .replace(/asDistinguished Fellows/g, "as Distinguished Fellows")
    .replace(/asCorporate Technology Fellows/g, "as Corporate Technology Fellows")
    .replace(/isnot/g, "is not")
    .replace(/thequality/g, "the quality")
    .replace(/impactof/g, "impact of")
    .replace(/insemiconductor/g, "in semiconductor")
    .replace(/ofsemiconductor/g, "of semiconductor")
    .replace(/developmentin/g, "development in")
    .replace(/andCorporate/g, "and Corporate")
    .replace(/Affiliationare/g, "Affiliation are")
    .replace(/ABanker/g, "A banker")
    .replace(/AnIndustrialist/g, "An industrialist")
    .replace(/ATelecom Executive/g, "A telecom executive")
    .replace(/APharma Executive/g, "A pharma executive")
    .replace(/AnAutomotive Leader/g, "An automotive leader")
    .replace(/APolicy Professional/g, "A policy professional")
    .replace(/AnInvestor/g, "An investor")
    .replace(/ALawyer/g, "A lawyer")
    .replace(/AMedia or Communications Leader/g, "A media or communications leader")
    .replace(/([a-z])(?=[A-Z])/g, "$1 ")
    .replace(/\)(?=[a-z])/g, ") ")
    .replace(/([a-z])\((?=(?:Mandatory|if applicable|where required))/g, "$1 (")
    .replace(/([.!?])(?=[A-Z])/g, "$1 ")
    .replace(/\s{2,}/g, " ");
}

function isCallToAction(text: string) {
  return text.startsWith("[") && text.endsWith("]");
}

function isBoldSubheading(text: string) {
  return /^\d{2}\./.test(text) || text.endsWith("?") || !/[.!]$/.test(text);
}

function createFellowshipType(source: (typeof sources)[number]) {
  let title = "";
  let tagline = "";
  const intro: string[] = [];
  const sections: Array<{
    heading: string;
    blocks: Array<
      | { type: "paragraph"; text: string }
      | { type: "subheading"; text: string }
      | { type: "quote"; text: string }
      | { type: "list"; items: string[] }
    >;
  }> = [];
  let currentSection: (typeof sections)[number] | undefined;
  let pendingList: string[] = [];

  const flushList = () => {
    if (!currentSection || pendingList.length === 0) return;
    currentSection.blocks.push({ type: "list", items: pendingList });
    pendingList = [];
  };

  for (const rawLine of source.input.split(/\r?\n/)) {
    const match = rawLine.match(/^\[([^\]]+)]\s*(.*)$/);
    const style = match?.[1] ?? "";
    const text = cleanText(match?.[2] ?? rawLine);
    if (!text || isCallToAction(text)) continue;

    if (style === "Heading1" || (!title && source.id === "student-fellowship" && text === "Student Fellowship")) {
      title = text;
      continue;
    }

    const isStudentHeading = source.id === "student-fellowship" && studentSectionHeadings.has(text);
    if (style === "Heading2" || isStudentHeading) {
      flushList();
      currentSection = { heading: text, blocks: [] };
      sections.push(currentSection);
      continue;
    }

    if (!currentSection) {
      if (!tagline && (style === "Heading3" || (source.id === "student-fellowship" && intro.length === 0))) {
        tagline = text;
      } else {
        intro.push(text);
      }
      continue;
    }

    if (style === "Compact" || style === "List") {
      pendingList.push(text);
      continue;
    }

    flushList();
    if (style === "BlockText") {
      currentSection.blocks.push({ type: "quote", text });
    } else if (style === "Heading3" || (style === "Bold" && isBoldSubheading(text))) {
      currentSection.blocks.push({ type: "subheading", text });
    } else {
      currentSection.blocks.push({ type: "paragraph", text });
    }
  }

  flushList();
  return {
    id: source.id,
    slug: source.slug,
    title,
    tagline,
    description: intro[0],
    intro,
    actionLabel: source.actionLabel,
    isOverview: source.isOverview,
    sections,
  };
}

export const fellowshipTypes = fellowshipTypeSchema.array().parse(sources.map(createFellowshipType));

export function getFellowshipTypeBySlug(slug: string) {
  return fellowshipTypes.find((type) => type.slug === slug);
}
