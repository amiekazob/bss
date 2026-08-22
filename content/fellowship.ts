import { fellowshipTypeSchema } from "@/content/schema";

export const fellowshipTypes = fellowshipTypeSchema.array().parse([
  {
    id: "fellowship",
    slug: "fellowship",
    title: "Fellowship",
    description:
      "Fellowship of the Bangladesh Semiconductor Society recognises professionals, researchers, students and institutions contributing to semiconductor science, technology and industry in Bangladesh.",
    paragraphs: [
      "Fellowship is the Society's professional recognition framework. It celebrates meaningful contributions to semiconductor research, education, engineering, entrepreneurship, and ecosystem development, and connects members across Bangladesh's semiconductor community.",
      "Fellowship categories are designed to reflect different stages of contribution, from students building capability to distinguished professionals shaping the field.",
    ],
    benefits: [
      "Professional recognition from the national semiconductor society",
      "Connection with the BSS community of researchers, professionals and institutions",
      "Access to society programmes, events and knowledge resources",
      "Opportunities for mentorship, collaboration and professional growth",
    ],
    eligibility: [
      "Interest in semiconductor science, technology, education or industry",
      "Commitment to the Society's vision and professional standards",
      "Alignment with the category-specific requirements",
    ],
  },
  {
    id: "professional-fellowship",
    slug: "professional-fellowship",
    title: "Professional Fellowship",
    description:
      "Professional recognition for engineers, academics, researchers and technology professionals contributing to the semiconductor field.",
    paragraphs: [
      "Professional Fellowship recognises established professionals whose work advances semiconductor technology, engineering, research, education, or industry development in Bangladesh.",
    ],
    benefits: [
      "Professional recognition of expertise and contribution",
      "Engagement with BSS programmes, events and technical activities",
      "Networking with peers across academia and industry",
      "Opportunities to mentor emerging professionals and students",
    ],
    eligibility: [
      "Professionals in engineering, research, academia or technology roles",
      "Demonstrated contribution to semiconductor-related work",
      "Commitment to professional development and knowledge sharing",
    ],
  },
  {
    id: "research-fellowship",
    slug: "research-fellowship",
    title: "Research Fellowship",
    description:
      "Recognition for researchers contributing to semiconductor science, technology and innovation.",
    paragraphs: [
      "Research Fellowship recognises researchers, academics, and scientists pursuing work across semiconductor devices, integrated circuits, materials, EDA, manufacturing, packaging, and emerging technologies.",
    ],
    benefits: [
      "Recognition of research contribution to the semiconductor field",
      "Connection with the BSS research community and collaboration pathways",
      "Support for research visibility and knowledge exchange",
      "Participation in society research programmes and events",
    ],
    eligibility: [
      "Active engagement in semiconductor-related research",
      "Academic, institutional or industry research affiliation",
      "Commitment to research quality and collaboration",
    ],
  },
  {
    id: "student-fellowship",
    slug: "student-fellowship",
    title: "Student Fellowship",
    description:
      "Fellowship for students building their semiconductor knowledge, skills and careers.",
    paragraphs: [
      "Student Fellowship supports undergraduate and postgraduate students who are building semiconductor knowledge and preparing for careers in the field.",
    ],
    benefits: [
      "Recognition of early commitment to the semiconductor field",
      "Access to learning resources, events and student programmes",
      "Mentorship and career guidance opportunities",
      "Connection with a national community of peers and professionals",
    ],
    eligibility: [
      "Enrolled in a relevant STEM degree programme",
      "Interest in semiconductor technology and its applications",
      "Commitment to learning and professional growth",
    ],
  },
  {
    id: "honorary-fellowship",
    slug: "honorary-fellowship",
    title: "Honorary Fellowship",
    description:
      "Honorary recognition for distinguished service and contribution to the semiconductor community.",
    paragraphs: [
      "Honorary Fellowship is conferred in recognition of distinguished service, leadership, or contribution to the advancement of the semiconductor ecosystem in Bangladesh.",
    ],
    benefits: [
      "Lifetime recognition from the Bangladesh Semiconductor Society",
      "Recognition in society publications and events",
      "Engagement with the Society's leadership and community",
    ],
    eligibility: [
      "Distinguished contribution to semiconductor science, technology, education or industry",
      "Demonstrated service to the professional community",
      "Nomination or recognition by the Society",
    ],
  },
  {
    id: "distinguished-fellowship",
    slug: "distinguished-fellowship",
    title: "Distinguished Fellowship",
    description:
      "The Society's highest recognition for outstanding, sustained contribution to the semiconductor field.",
    paragraphs: [
      "Distinguished Fellowship is the highest professional recognition conferred by the Society, reserved for individuals whose contributions have shaped semiconductor research, technology, education, industry, or ecosystem development in Bangladesh.",
    ],
    benefits: [
      "The Society's highest professional recognition",
      "Lifetime fellowship status and recognition",
      "Featured recognition across society platforms and events",
      "Advisory engagement with the Society's leadership",
    ],
    eligibility: [
      "Outstanding, sustained contribution to the semiconductor field",
      "National or international impact of professional work",
      "Recognition by the Society's governing body",
    ],
  },
  {
    id: "corporate-institutional-affiliation",
    slug: "corporate-institutional-affiliation",
    title: "Corporate / Institutional Affiliation",
    description:
      "Affiliation for companies, universities and institutions engaged with the semiconductor ecosystem.",
    paragraphs: [
      "Corporate and Institutional Affiliation enables companies, universities, research organisations, and other institutions to engage with the Society's community, programmes, and initiatives.",
    ],
    benefits: [
      "Institutional recognition as a semiconductor ecosystem partner",
      "Engagement with the Society's professional community",
      "Participation in industry-academia initiatives and events",
      "Visibility across society platforms and programmes",
    ],
    eligibility: [
      "Organisations engaged with semiconductor technology or related fields",
      "Commitment to the Society's vision and professional standards",
      "Interest in collaboration, talent development and ecosystem growth",
    ],
  },
]);

export function getFellowshipTypeBySlug(slug: string) {
  return fellowshipTypes.find((type) => type.slug === slug);
}
