import { articleSchema } from "@/content/schema";

export const articles = articleSchema.array().parse([
  {
    id: "bss-building-national-semiconductor-community",
    slug: "bss-building-national-semiconductor-community",
    kicker: "BSS News",
    title: "Bangladesh Semiconductor Society Begins Building a National Semiconductor Community",
    date: "2026-08-19",
    excerpt:
      "The Bangladesh Semiconductor Society is working to bring together students, researchers, engineers, educators, professionals, and industry stakeholders to support the development of Bangladesh's emerging semiconductor ecosystem.",
    category: "news",
    body: [
      {
        heading: "A Platform for the Semiconductor Community",
        paragraphs: [
          "The Bangladesh Semiconductor Society (BSS) is taking steps to establish a national platform dedicated to semiconductor knowledge, research, education, professional development, industry engagement, and global collaboration. Semiconductors are among the most strategically important technologies shaping the modern world, underpinning artificial intelligence, telecommunications, computing, healthcare technologies, automotive systems, energy technologies, and consumer electronics.",
        ],
        bullets: [
          "Students",
          "Researchers",
          "Engineers",
          "University faculty",
          "Technology professionals",
          "Industry stakeholders",
          "Entrepreneurs and innovators",
          "Research and academic institutions",
        ],
      },
      {
        heading: "Focus on Research & Innovation",
        paragraphs: [
          "Research and innovation represent a central part of BSS's institutional vision. The Society seeks to encourage research across areas of semiconductor science and technology, including semiconductor devices, microelectronics, IC design, materials, packaging, testing, reliability, and emerging technologies.",
        ],
      },
      {
        heading: "Looking Ahead",
        paragraphs: [
          "Against this global backdrop, BSS seeks to contribute to the development of Bangladesh's semiconductor ecosystem by bringing together people and institutions with an interest in semiconductor science, engineering, research, technology, and industry, and by encouraging greater awareness, knowledge exchange, technical learning, research collaboration, and professional engagement.",
        ],
      },
    ],
  },
  {
    id: "semiconductor-packaging-testing-reliability-bangladesh",
    slug: "semiconductor-packaging-testing-reliability-bangladesh",
    kicker: "Research Focus",
    title: "BSS Explores Semiconductor Packaging & Testing Opportunities in Bangladesh",
    date: "2026-08-19",
    excerpt:
      "Exploring opportunities to strengthen Bangladesh's research, technical, and human-resource capabilities in semiconductor packaging, testing, characterization, and reliability engineering.",
    category: "research",
    body: [
      {
        heading: "Overview",
        paragraphs: [
          "Semiconductor packaging, testing, and reliability are essential stages in the semiconductor value chain. As semiconductor devices become increasingly complex and densely integrated, packaging and testing play a critical role in determining performance, thermal behavior, durability, and overall product reliability. For Bangladesh, these areas represent potential opportunities to develop specialized technical expertise, research capabilities, and industry-academia collaboration without requiring an immediate focus on large-scale semiconductor fabrication.",
        ],
      },
      {
        heading: "Research & Development Areas",
        bullets: [
          "Semiconductor Packaging: exploring conventional and advanced packaging approaches, package structures, materials, interconnects, and design considerations.",
          "Testing & Characterization: studying methods for evaluating semiconductor devices and packaged components through electrical, functional, physical, and performance-related testing.",
          "Reliability Engineering: investigating thermal, electrical, mechanical, and environmental stresses that influence reliability.",
          "Failure Analysis: developing capability to identify and understand failure mechanisms in devices and packages.",
          "Advanced Packaging: examining system-in-package, chiplets, and heterogeneous integration trends.",
        ],
      },
      {
        heading: "The Opportunity for Bangladesh",
        paragraphs: [
          "The Bangladesh Semiconductor Society seeks to explore the scientific, technical, educational, and collaborative dimensions of these fields and contribute to the development of knowledge and capabilities relevant to Bangladesh's emerging semiconductor ecosystem.",
        ],
      },
    ],
  },
  {
    id: "building-semiconductor-skills-bangladesh-future",
    slug: "building-semiconductor-skills-bangladesh-future",
    kicker: "Training & Capacity Building",
    title: "Building Semiconductor Skills for Bangladesh's Future",
    date: "2026-08-19",
    excerpt:
      "BSS seeks to support the development of semiconductor knowledge and technical capabilities through structured learning, practical exposure, and capacity-building opportunities.",
    category: "education",
    body: [
      {
        heading: "Structured Learning",
        paragraphs: [
          "BSS seeks to support the development of semiconductor knowledge and technical capabilities through structured learning, practical exposure, and capacity-building opportunities for students, researchers, engineers, educators, and professionals.",
        ],
        bullets: [
          "Semiconductor fundamentals",
          "IC design and microelectronics",
          "Electronic design automation",
          "Manufacturing and packaging",
          "Testing and reliability",
          "Embedded systems and applications",
        ],
      },
      {
        heading: "Practical Exposure",
        paragraphs: [
          "Effective learning in the semiconductor field requires opportunities to engage with technologies, methodologies, tools, and real-world engineering challenges. BSS training initiatives combine theoretical knowledge with practical exercises, technical demonstrations, project-based learning, and industry perspectives.",
        ],
      },
    ],
  },
  {
    id: "strengthening-bangladesh-semiconductor-industry-ecosystem",
    slug: "strengthening-bangladesh-semiconductor-industry-ecosystem",
    kicker: "Industry Focus",
    title: "Strengthening Bangladesh's Semiconductor Industry Ecosystem",
    date: "2026-08-19",
    excerpt:
      "Exploring pathways to connect Bangladesh's semiconductor community with industry, technology organizations, researchers, and entrepreneurs to support a stronger ecosystem.",
    category: "industry",
    body: [
      {
        heading: "Overview",
        paragraphs: [
          "The development of a semiconductor ecosystem requires more than technical knowledge and research. It also depends on collaboration among industry, academia, technology organizations, entrepreneurs, investors, policymakers, and skilled professionals. Bangladesh has a growing technology and electronics ecosystem, along with a large pool of engineering and technical talent. Building stronger connections among these existing capabilities can create opportunities for semiconductor-related knowledge development, innovation, entrepreneurship, and participation in global value chains.",
        ],
      },
      {
        heading: "Industry Engagement",
        bullets: [
          "Industry knowledge-sharing sessions",
          "Technical discussions",
          "Industry forums",
          "Expert talks",
          "Industry-academia dialogue",
          "Professional networking",
          "Technology showcases",
          "Collaborative initiatives",
        ],
      },
      {
        heading: "Startups & Entrepreneurship",
        paragraphs: [
          "Innovation and entrepreneurship can play an important role in developing new semiconductor capabilities. BSS seeks to connect aspiring founders, researchers, engineers, students, and investors to support ventures across design, IP, embedded systems, sensors, power electronics, photonics, materials, packaging, and testing.",
        ],
      },
    ],
  },
  {
    id: "understanding-semiconductor-value-chain",
    slug: "understanding-semiconductor-value-chain",
    kicker: "Knowledge Article",
    title: "Understanding the Semiconductor Value Chain",
    date: "2026-08-19",
    excerpt:
      "The semiconductor industry is a highly interconnected global ecosystem spanning chip design, EDA, materials, packaging, testing, equipment, and supporting technologies.",
    category: "publication",
    body: [
      {
        heading: "Introduction",
        paragraphs: [
          "Semiconductors are among the most important technologies underlying the modern digital economy. A semiconductor does not reach its final application through a single process or organization: it is part of a highly interconnected global value chain involving research, design, software, materials, equipment, fabrication, packaging, testing, distribution, and end-use applications.",
        ],
      },
      {
        heading: "The Value Chain",
        bullets: [
          "Research & Innovation: semiconductor physics, device technologies, materials, architectures, and emerging concepts.",
          "Chip Design: integrated circuit design, verification, and system architecture.",
          "EDA & Design Tools: design automation, simulation, synthesis, and IP.",
          "Materials & Equipment: silicon, chemicals, gases, and manufacturing equipment.",
          "Wafer Fabrication: front-end processing and cleanroom manufacturing.",
          "Packaging: assembly and advanced packaging of finished devices.",
          "Testing & Reliability: characterization, quality, and reliability engineering.",
          "Distribution & Integration: logistics, electronics manufacturing, and system integration.",
          "End Applications: computing, AI, communications, automotive, healthcare, and energy.",
        ],
      },
      {
        heading: "Why It Matters",
        paragraphs: [
          "Each stage requires different forms of scientific knowledge, engineering expertise, infrastructure, investment, and supporting services. Understanding this value chain is essential for developing informed perspectives on Bangladesh's opportunities in the semiconductor sector.",
        ],
      },
    ],
  },
  {
    id: "connecting-bangladesh-global-semiconductor-community",
    slug: "connecting-bangladesh-global-semiconductor-community",
    kicker: "Global Engagement",
    title: "Connecting Bangladesh with Global Semiconductor Expertise",
    date: "2026-08-19",
    excerpt:
      "BSS seeks to encourage international knowledge exchange and collaboration with researchers, academic institutions, and technology communities across the global semiconductor ecosystem.",
    category: "global",
    body: [
      {
        heading: "Overview",
        paragraphs: [
          "The semiconductor industry is inherently global. Research, intellectual property, technology development, engineering talent, equipment, materials, investment, and supply chains extend across national borders and connect organizations around the world. For Bangladesh to develop meaningful capabilities in semiconductor science and technology, engagement with the international semiconductor community can play an important role.",
        ],
      },
      {
        heading: "Our International Vision",
        bullets: [
          "Knowledge exchange",
          "Technical collaboration",
          "Research cooperation",
          "Professional networking",
          "Academic engagement",
          "Capacity development",
          "International exposure",
          "Technology awareness",
          "Joint initiatives",
        ],
      },
      {
        heading: "International Research Collaboration",
        bullets: [
          "Semiconductor devices",
          "IC design",
          "Microelectronics",
          "Semiconductor materials",
          "Packaging",
          "Testing and characterization",
        ],
      },
    ],
  },
]);

export function getArticleBySlug(slug: string) {
  return articles.find((article) => article.slug === slug);
}

export function getArticlesByCategory(category?: string) {
  return category
    ? articles.filter((article) => article.category === category)
    : articles;
}
