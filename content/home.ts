import { slideSchema } from "@/content/schema";

export const homeSlides = slideSchema.array().parse([
  {
    id: "semiconductor-technology",
    eyebrow: "Semiconductor Technology",
    title: "Advancing Semiconductor Research & Technology",
    subtitle:
      "Building knowledge, innovation and capability for the semiconductor future.",
    image: "/images/slider-1.jpg",
    imageAlt: "Semiconductor technology imagery",
  },
  {
    id: "research-innovation",
    eyebrow: "Research & Innovation",
    title: "From Research to Innovation",
    subtitle:
      "Advancing semiconductor technology, IC design and emerging electronic systems.",
    image: "/images/slider-2.jpg",
    imageAlt: "Research and innovation imagery",
  },
  {
    id: "advancing-research",
    eyebrow: "Advancing Research",
    title: "Advancing Semiconductor Research",
    subtitle: "Fostering research, collaboration and technological innovation.",
    image: "/images/slider-3.jpg",
    imageAlt: "Semiconductor research imagery",
  },
  {
    id: "education-talent",
    eyebrow: "Education & Talent",
    title: "Building the Next Generation of Semiconductor Talent",
    subtitle:
      "Connecting education, skills, research and professional development.",
    image: "/images/slider-4.jpg",
    imageAlt: "Semiconductor education and talent imagery",
  },
  {
    id: "industry-ecosystem",
    eyebrow: "Industry & Ecosystem",
    title: "Connecting Research, Industry & Innovation",
    subtitle:
      "Strengthening the semiconductor ecosystem through collaboration and opportunity.",
    image: "/images/slider-5.jpg",
    imageAlt: "Semiconductor industry imagery",
  },
  {
    id: "global-community",
    eyebrow: "Global Semiconductor Community",
    title: "Connecting Bangladesh with the Global Semiconductor Community",
    subtitle:
      "Building international collaboration, knowledge exchange and partnerships.",
    image: "/images/slider-6.jpg",
    imageAlt: "Global semiconductor community imagery",
  },
]);

export const homeContent = {
  research: {
    tagline: "Advancing knowledge, technology and innovation across the semiconductor ecosystem.",
  },
  education: {
    tagline: "Building Knowledge, Skills & Capabilities for the Semiconductor Future",
  },
  industry: {
    tagline: "Connecting Ideas, Innovation and Industry",
  },
  news: {
    tagline: "Stay informed about the latest developments, activities, and announcements from BSS.",
  },
  publications: {
    tagline: "Sharing Knowledge, Research & Insights for the Semiconductor Community",
  },
  events: {
    tagline: "Discover Events Shaping Bangladesh's Semiconductor Community",
  },
  global: {
    tagline: "Connecting Bangladesh with the Global Semiconductor Community",
  },
  fellowshipCta: {
    title: "Fellowship & Professional Recognition",
    description:
      "Recognition and affiliation for those advancing semiconductor science, technology and industry in Bangladesh.",
  },
  becomePart: {
    title: "Join the Semiconductor Community",
    subtitle: "Be Part of Bangladesh's Semiconductor Future",
    description:
      "Connect with a growing community of students, researchers, engineers, educators, professionals, and innovators working toward a stronger semiconductor ecosystem in Bangladesh.",
  },
} as const;

export const achievements = [
  {
    kicker: "Milestone",
    title: "National Semiconductor Community Launched",
    description:
      "The Bangladesh Semiconductor Society begins building a national platform for semiconductor knowledge, research, education and industry engagement.",
    date: "19 August 2026",
  },
  {
    kicker: "Milestone",
    title: "Semiconductor Technology & Innovation Forum Announced",
    description:
      "The Society's first public forum brings students, researchers, engineers and industry professionals together in Dhaka.",
    date: "24 August 2026",
  },
  {
    kicker: "Structure",
    title: "Five Wings, Twenty Divisions",
    description:
      "The Society's organisational structure is established across research, education, industry, policy and knowledge.",
    date: "Established",
  },
] as const;

export const faqs = [
  {
    question: "How can I become a member of BSS?",
    answer:
      "Membership is through the Society's Fellowship pathways. Explore the fellowship categories, review the eligibility for your stage, and express interest through the contact form — the Society will guide you through the process.",
  },
  {
    question: "Who can join the Society?",
    answer:
      "Students, early-career professionals, engineers, researchers, academics, technology professionals, and companies or institutions engaged with the semiconductor ecosystem can all connect with the Society.",
  },
  {
    question: "What does the Society do?",
    answer:
      "BSS advances semiconductor knowledge through research programmes, education and professional development, industry engagement, publications, technical events, policy research, and international collaboration.",
  },
  {
    question: "How can I collaborate with BSS?",
    answer:
      "Send a message through the contact form describing your area of interest. The Society welcomes collaboration with universities, research institutions, industry partners, investors and international organizations.",
  },
  {
    question: "Where are events held?",
    answer:
      "Society events take place across Bangladesh, with the flagship forums in Dhaka, alongside online webinars and sessions that anyone can join remotely.",
  },
  {
    question: "How does a fellowship work?",
    answer:
      "Each fellowship category has defined eligibility. After expressing interest, your application is reviewed by the Society, and recognition is confirmed through the governing body.",
  },
] as const;
