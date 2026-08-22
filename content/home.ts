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
