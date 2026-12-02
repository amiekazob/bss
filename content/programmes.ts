import { programmePageSchema } from "@/content/schema";
import { structuredSlug } from "@/content/structured-sections";

const page = (
  id: string,
  title: string,
  tagline: string,
  description: string,
  pathway: string | undefined,
  sections: { heading: string; paragraphs?: string[]; bullets?: string[] }[],
) => ({ id, slug: structuredSlug(title), title, tagline, description, pathway, sections });

export const programmePages = programmePageSchema.array().parse([
  page(
    "education-training-updates",
    "Education & Training Updates",
    "Announcements from BSS education programmes",
    "Updates on education, training and professional development activity across the society.",
    undefined,
    [
      {
        heading: "Announcements",
        paragraphs: [
          "Education and training updates are published as new programmes, workshops and learning opportunities are confirmed.",
        ],
        bullets: [
          "Programme announcements",
          "Training updates",
          "Learning opportunities",
          "Upcoming workshops",
        ],
      },
    ],
  ),
  page(
    "semiconductor-education",
    "Semiconductor Education",
    "Building the Knowledge Foundation for the Semiconductor Future",
    "Semiconductor technology is one of the most multidisciplinary fields in modern science and engineering, requiring knowledge spanning physics, mathematics, materials science, electrical and electronic engineering, computer engineering, chemistry, manufacturing, photonics, and advanced computing. BSS seeks to contribute to the development of a strong semiconductor education ecosystem and to help make semiconductor knowledge more accessible to students, academics, professionals, and aspiring researchers.",
    "Fundamentals → Semiconductor Science → Devices → IC Design → Manufacturing → Packaging & Testing → Systems → Applications",
    [
      {
        heading: "Areas of Semiconductor Education",
        bullets: [
          "Semiconductor Physics: fundamentals of materials, devices, and basic technologies.",
          "IC Design & Microelectronics: digital, analog, mixed-signal, RF, ASIC, SoC, VLSI, FPGA, and hardware design methodologies.",
          "Electronic Design Automation: design flows, simulation, synthesis, and verification.",
          "Manufacturing & Fabrication: process technology and fabrication fundamentals.",
          "Packaging & Testing: assembly, packaging, characterization, and reliability.",
          "Embedded Systems & Electronics: applied systems and semiconductor-enabled electronics.",
          "Emerging Semiconductor Technologies: advanced materials, photonics, and quantum topics.",
        ],
      },
      {
        heading: "Our Educational Vision",
        paragraphs: [
          "BSS envisions an education ecosystem in which learners can progressively develop knowledge from fundamental concepts to advanced semiconductor technologies. This approach recognises that semiconductor education is not limited to chip design alone: a complete understanding requires exposure to the interconnected scientific, engineering, manufacturing, and industrial disciplines that support modern semiconductor technologies.",
        ],
      },
    ],
  ),
  page(
    "training-capacity-building",
    "Training & Capacity Building",
    "Building Skills, Capability & Readiness for the Semiconductor Ecosystem",
    "The semiconductor industry requires highly specialized knowledge, practical engineering skills, research capability, and continuous professional development. BSS seeks to contribute to semiconductor workforce and institutional capacity building by promoting practical training, technical learning, skills development, and knowledge transfer across the semiconductor ecosystem.",
    "Awareness → Learning → Training → Practice → Specialization → Professional Capability → Leadership",
    [
      {
        heading: "Technical Training Areas",
        bullets: [
          "Semiconductor Fundamentals: physics, materials, device principles, and basic technologies.",
          "IC Design & Microelectronics: digital, analog, mixed-signal, RF, ASIC, SoC, VLSI, and FPGA.",
          "Electronic Design Automation: design flows, simulation, synthesis, and verification.",
          "Manufacturing & Packaging: fabrication processes, assembly, testing, and reliability.",
          "Embedded Systems: firmware, hardware-software integration, and applied systems.",
          "Emerging Technologies: advanced materials, photonics, and AI hardware.",
        ],
      },
      {
        heading: "Our Capacity-Building Approach",
        paragraphs: [
          "Training initiatives may combine theoretical knowledge with practical exercises, technical demonstrations, project-based learning, research exposure, and industry perspectives. As a developing institution, BSS intends to progressively establish training initiatives according to available expertise, infrastructure, partnerships, and identified ecosystem needs.",
        ],
      },
    ],
  ),
  page(
    "professional-development",
    "Professional Development",
    "Advancing Semiconductor Professionals Throughout Their Careers",
    "The semiconductor industry is continuously evolving, and professionals must continuously update their knowledge, strengthen their technical capabilities, develop interdisciplinary expertise, and adapt to changing technologies. BSS seeks to support lifelong professional development for engineers, researchers, scientists, designers, educators, and technology professionals across the semiconductor ecosystem.",
    "Knowledge → Skills → Specialization → Experience → Leadership → Professional Excellence",
    [
      {
        heading: "Our Professional Development Vision",
        paragraphs: [
          "BSS seeks to promote a culture of continuous learning, technical excellence, professional integrity, leadership, and innovation. The Society aims to facilitate opportunities that help professionals remain technically relevant while developing the broader capabilities required to contribute effectively to research, industry, innovation, and ecosystem development.",
        ],
      },
      {
        heading: "Who We Support",
        bullets: [
          "Semiconductor and IC design engineers",
          "Electronics and device engineers",
          "Materials scientists",
          "Manufacturing professionals",
          "Packaging and testing engineers",
          "Reliability engineers",
          "Researchers and scientists",
          "University faculty and educators",
          "Technical managers and industry leaders",
          "Entrepreneurs and innovators",
        ],
      },
    ],
  ),
  page(
    "workshops-technical-courses",
    "Workshops & Technical Courses",
    "Practical Learning for Semiconductor Knowledge and Skills",
    "The semiconductor field is highly technical, rapidly evolving, and multidisciplinary. BSS seeks to facilitate workshops and technical courses that provide focused, practical, and application-oriented learning opportunities for students, researchers, engineers, educators, and professionals.",
    undefined,
    [
      {
        heading: "Our Learning Approach",
        bullets: [
          "Focused: concentrating on a defined technology, methodology, skill, or emerging topic.",
          "Practical: connecting theory with simulations, demonstrations, projects, case studies, or technical exercises.",
          "Industry-relevant: reflecting current engineering practices and professional requirements.",
          "Progressive: providing opportunities to move from introductory knowledge toward advanced technical understanding.",
        ],
      },
      {
        heading: "What a BSS Workshop May Include",
        bullets: [
          "Expert presentations",
          "Technical demonstrations",
          "Interactive discussions",
          "Practical exercises",
          "Research presentations",
          "Case studies",
          "Design activities",
          "Group problem-solving",
          "Industry perspectives",
        ],
      },
    ],
  ),
  page(
    "student-early-career-programs",
    "Student & Early-Career Programs",
    "Preparing the Next Generation of Semiconductor Talent",
    "The semiconductor industry depends on a continuous pipeline of talented students, researchers, engineers, and technology professionals. BSS seeks to support students and early-career professionals by creating opportunities for learning, technical exposure, research engagement, mentorship, professional networking, and career development across the semiconductor ecosystem.",
    "Discover → Learn → Practice → Research → Connect → Develop → Contribute",
    [
      {
        heading: "Who We Support",
        bullets: [
          "Undergraduate and graduate students",
          "Postgraduate researchers",
          "Recent graduates",
          "Early-career engineers and researchers",
          "Technology professionals",
          "Aspiring semiconductor designers",
          "Students from related STEM disciplines",
        ],
      },
      {
        heading: "Student Learning Opportunities",
        bullets: [
          "Student programmes and competitions",
          "Research opportunities",
          "Internships",
          "Mentorship",
          "Career guidance",
          "Professional networking",
          "Technical exposure and industry awareness",
        ],
      },
    ],
  ),
  page(
    "industry-academia-learning",
    "Industry-Academia Learning",
    "Bridging Academic Knowledge and Semiconductor Industry Practice",
    "The advancement of the semiconductor ecosystem requires strong connections between educational institutions, research communities, and industry. BSS seeks to facilitate meaningful interaction between academia and industry by creating opportunities for students, researchers, educators, engineers, and industry professionals to exchange knowledge and understand practical challenges.",
    "Academic Knowledge → Research → Industry Engagement → Practical Learning → Innovation → Workforce Development",
    [
      {
        heading: "Why Industry-Academia Learning Matters",
        bullets: [
          "Align education with industry needs",
          "Improve practical learning",
          "Strengthen research relevance",
          "Develop industry-ready graduates",
          "Identify emerging skill requirements",
          "Encourage collaborative innovation",
          "Create research and career opportunities",
          "Promote technology transfer",
        ],
      },
      {
        heading: "How We Connect",
        bullets: [
          "Academia-industry collaboration",
          "Industry exposure for students",
          "Guest lectures and expert sessions",
          "Joint projects and challenges",
          "Curriculum alignment with industry practice",
        ],
      },
    ],
  ),

]);

export function getProgrammePage(slug: string) {
  return programmePages.find((programme) => programme.slug === slug);
}
