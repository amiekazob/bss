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
    "research-updates",
    "Research Updates",
    "Staying current with BSS research activity",
    "Announcements, milestones and highlights from research activity across the Bangladesh Semiconductor Society.",
    undefined,
    [
      {
        heading: "Announcements",
        paragraphs: [
          "Research updates from BSS are published as new research initiatives, collaborations and outcomes are confirmed.",
        ],
        bullets: [
          "Research announcements",
          "Publication highlights",
          "Research milestones",
          "Collaboration updates",
          "Call for researchers",
        ],
      },
      {
        heading: "Follow the research programme",
        paragraphs: [
          "For the latest research activity, watch this page, read the society news, and follow upcoming events and calls for participation.",
        ],
        bullets: ["Research areas", "Research programs", "Research collaboration", "Innovation and technology transfer"],
      },
    ],
  ),
  page(
    "research-areas",
    "Research Areas",
    "Advancing Research Across the Semiconductor Value Chain",
    "The Bangladesh Semiconductor Society promotes, supports, and advances research across the semiconductor value chain, from fundamental semiconductor science and materials to device engineering, integrated circuit design, manufacturing, packaging, testing, advanced computing, and emerging technologies. As a professional and research-oriented institution, BSS seeks to bring together researchers, academics, engineers, industry professionals, and innovators to facilitate knowledge creation, collaboration, technology development, and the advancement of semiconductor capabilities.",
    "Fundamental Science → Materials → Devices → IC Design → Fabrication → Packaging → Testing → Systems → Applications → Commercialization",
    [
      {
        heading: "Our Research Scope",
        paragraphs: [
          "BSS research scope encompasses the full semiconductor technology lifecycle. Through this integrated approach, the Society seeks to encourage research that connects fundamental scientific discoveries with practical engineering, industrial applications, and societal impact.",
        ],
      },
      {
        heading: "Core Research Areas",
        bullets: [
          "Semiconductor Devices & Materials: device physics, modeling, characterization, and advanced materials.",
          "Integrated Circuits & VLSI: circuit design, architectures, and electronic systems.",
          "EDA, Verification & Semiconductor IP: design automation, verification methodologies, and reusable IP.",
          "Manufacturing & Fabrication: process technology and fabrication research.",
          "Packaging, Assembly & Testing: advanced packaging and reliability engineering.",
          "Embedded Systems & Electronics: applied systems and semiconductor-enabled electronics.",
          "Semiconductor Equipment & Supply Chain: equipment, materials, and supply-chain research.",
          "Advanced & Emerging Technologies: photonics, quantum, wide-bandgap, and 2D materials.",
        ],
      },
      {
        heading: "A Progressive Research Agenda",
        paragraphs: [
          "BSS does not limit its research agenda to existing capabilities. As a developing institution, the Society aims to progressively establish research programs, build institutional and international partnerships, support emerging researchers, and contribute to the development of a globally connected semiconductor research ecosystem.",
        ],
      },
    ],
  ),
  page(
    "research-programs",
    "Research Programs",
    "Turning Research Priorities into Collaborative Programs",
    "The Bangladesh Semiconductor Society seeks to translate research priorities into structured, collaborative, and impact-oriented research programs that connect scientific inquiry with technological development, industry needs, and national capability building.",
    "Discovery → Research → Development → Prototyping → Validation → Technology Transfer → Industrial Application",
    [
      {
        heading: "Our Research Program Framework",
        paragraphs: [
          "BSS envisions a portfolio of research programs spanning the semiconductor technology lifecycle. The programs will be designed to encourage interdisciplinary research, collaborative problem-solving, knowledge exchange, and the development of technologies with long-term scientific, technological, industrial, and societal value.",
        ],
      },
      {
        heading: "Core Research Programs",
        bullets: [
          "Semiconductor Research & Discovery: foundational research into materials, physics, devices, and emerging concepts.",
          "IC & Semiconductor Design: research and development focused on integrated circuit and system design.",
          "Materials & Devices: advanced semiconductor materials and device engineering.",
          "Manufacturing & Packaging: fabrication, packaging, and testing research.",
          "Emerging Technologies: exploratory programs in photonics, quantum, and advanced computing.",
        ],
      },
      {
        heading: "How Programs Are Developed",
        paragraphs: [
          "As a developing institution, BSS will progressively establish and expand its research programs in accordance with research priorities, available resources, institutional capacity, and opportunities for collaboration.",
        ],
      },
    ],
  ),
  page(
    "semiconductor-technology-ic-design",
    "Semiconductor Technology & IC Design",
    "Advancing the Technologies Behind Modern Electronics",
    "Semiconductor technology and integrated circuit (IC) design form the technological foundation of modern computing, communications, artificial intelligence, consumer electronics, healthcare, and automotive systems. The Bangladesh Semiconductor Society promotes knowledge, research, professional development, and collaboration across the semiconductor technology and IC design landscape.",
    "Semiconductor Devices → Circuit Design → IC Architecture → Verification → Fabrication → Packaging → System Integration → Applications",
    [
      {
        heading: "Semiconductor Devices",
        paragraphs: [
          "Semiconductor devices are the fundamental building blocks of modern electronic systems.",
        ],
        bullets: [
          "Transistors and diodes",
          "Power semiconductor devices",
          "Sensors and detectors",
          "Optoelectronic devices",
          "Memory devices",
          "RF and microwave devices",
          "Wide-bandgap devices",
          "Emerging device architectures",
        ],
      },
      {
        heading: "IC Design & EDA",
        paragraphs: [
          "BSS technical scope extends from device-level technology to integrated systems, recognising that advances increasingly depend on close interaction among device engineering, circuit design, electronic design automation, manufacturing, packaging, and system architecture.",
        ],
        bullets: [
          "Digital, analog and mixed-signal design",
          "VLSI and chip architecture",
          "EDA tools and design flows",
          "Verification and testing",
          "System integration",
          "Low-power and high-performance design",
        ],
      },
      {
        heading: "Applications",
        paragraphs: [
          "Semiconductor-enabled applications span artificial intelligence, telecommunications, computing, healthcare, automotive systems, energy technologies, and consumer electronics.",
        ],
      },
    ],
  ),
  page(
    "advanced-materials-emerging-technologies",
    "Advanced Materials & Emerging Technologies",
    "Enabling the Next Generation of Semiconductor Technology",
    "The continued advancement of semiconductor technology depends on the discovery of new materials, novel device concepts, advanced fabrication approaches, and emerging computing and electronic architectures. BSS promotes research, knowledge exchange, collaboration, and professional engagement across advanced semiconductor materials and emerging technologies that have the potential to shape the future of electronics and computing.",
    undefined,
    [
      {
        heading: "Advanced Semiconductor Materials",
        paragraphs: [
          "Materials form the foundation of semiconductor devices and determine many of their electrical, optical, thermal, mechanical, and manufacturing characteristics.",
        ],
        bullets: [
          "Advanced silicon technologies",
          "Compound semiconductors and III-V materials",
          "Wide-bandgap materials",
          "Two-dimensional materials and nanomaterials",
          "Semiconductor heterostructures",
          "Advanced substrates",
          "Dielectric and interface materials",
          "Photonic and quantum materials",
        ],
      },
      {
        heading: "Wide-Bandgap Semiconductors",
        paragraphs: [
          "Wide-bandgap semiconductor materials are increasingly important for high-power, high-frequency, high-temperature, and energy-efficient applications. BSS recognises technologies based on materials such as gallium nitride (GaN), silicon carbide (SiC), and related compounds.",
        ],
      },
      {
        heading: "Emerging Technologies",
        bullets: [
          "Photonics and optoelectronic systems",
          "Quantum technologies",
          "Advanced computing architectures",
          "Energy-efficient electronics",
          "AI and computing hardware",
        ],
      },
    ],
  ),
  page(
    "research-collaboration",
    "Research Collaboration",
    "Connecting Knowledge, Expertise & Institutions",
    "The Bangladesh Semiconductor Society seeks to foster a collaborative research environment that connects researchers, academics, engineers, industry professionals, research institutions, universities, innovators, and international partners across the semiconductor ecosystem. Semiconductor research is inherently interdisciplinary and increasingly global, and BSS aims to serve as a platform for facilitating such connections.",
    undefined,
    [
      {
        heading: "Our Collaboration Philosophy",
        bullets: [
          "Collaboration over isolation: connecting researchers and institutions to address complex technological challenges collectively.",
          "Interdisciplinary research: bringing together physics, materials science, electrical and computer engineering, chemistry, manufacturing, and computing.",
          "Academia-industry engagement: connecting academic research with practical engineering challenges and industry requirements.",
          "International connectivity: creating pathways for researchers in Bangladesh to engage with the global semiconductor research community.",
          "Knowledge exchange: facilitating the exchange of research findings, technical knowledge, and methodologies.",
        ],
      },
      {
        heading: "Collaboration Pathways",
        bullets: [
          "University collaboration",
          "Research institution collaboration",
          "Industry collaboration",
          "International collaboration",
          "Joint research initiatives",
          "Collaborative research platforms",
        ],
      },
    ],
  ),
  page(
    "innovation-technology-transfer",
    "Innovation & Technology Transfer",
    "From Research to Real-World Impact",
    "Scientific research creates knowledge. Innovation transforms that knowledge into new technologies, products, processes, and solutions. The Bangladesh Semiconductor Society seeks to strengthen the pathway between semiconductor research and real-world technological impact by encouraging innovation, supporting technology development, facilitating collaboration, and promoting responsible technology transfer.",
    "Research → Discovery → Design → Prototype → Validation → Intellectual Property → Technology Transfer → Industrial Application → Impact",
    [
      {
        heading: "From Research to Innovation",
        paragraphs: [
          "Research findings can create opportunities for new technologies, devices, processes, architectures, and applications.",
        ],
        bullets: [
          "New semiconductor devices and integrated circuits",
          "Electronic systems and manufacturing processes",
          "Materials and technologies",
          "Software and design methodologies",
          "Testing and characterization technologies",
          "Packaging solutions",
          "AI and computing hardware",
          "Photonic and optoelectronic systems",
          "Energy-efficient technologies",
        ],
      },
      {
        heading: "Supporting Innovators",
        paragraphs: [
          "BSS aims to connect researchers, universities, laboratories, industry, startups, investors, and technology professionals to help promising ideas move from research to prototype, and from prototype toward practical application, while recognising that different technologies require different development, funding, regulatory, intellectual property, and commercialization pathways.",
        ],
        bullets: [
          "Intellectual property awareness",
          "Technology transfer pathways",
          "Startup support and mentorship",
          "Research-to-market connections",
        ],
      },
    ],
  ),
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
  page(
    "industry-updates",
    "Industry Updates",
    "Sector developments and partnership news",
    "Updates on industry engagement, partnerships and ecosystem development across the society.",
    undefined,
    [
      {
        heading: "Announcements",
        bullets: [
          "Industry announcements",
          "Sector developments",
          "Partnership updates",
          "Investment news",
        ],
      },
    ],
  ),
  page(
    "semiconductor-industry",
    "Semiconductor Industry",
    "Understanding and Strengthening the Semiconductor Industry",
    "The semiconductor industry forms the technological foundation of modern economies, enabling computing, artificial intelligence, telecommunications, automotive systems, healthcare, energy technologies, and consumer electronics. BSS seeks to promote a deeper understanding of the semiconductor industry and contribute to the development of a stronger, more capable, innovative, and globally connected ecosystem.",
    "Research & Development → Design → EDA & IP → Wafer Fabrication → Assembly, Packaging & Testing → Electronic Systems & Applications",
    [
      {
        heading: "Semiconductor Research & Development",
        paragraphs: [
          "Research and development provide the technological foundation for semiconductor innovation.",
        ],
        bullets: [
          "Semiconductor materials",
          "Device technologies",
          "Microelectronics",
          "Integrated circuits",
          "Advanced architectures",
          "Manufacturing processes",
          "Advanced packaging",
        ],
      },
      {
        heading: "Design, EDA & IP",
        bullets: [
          "Chip design and architecture",
          "Electronic design automation",
          "Semiconductor intellectual property",
          "Verification and testing",
        ],
      },
      {
        heading: "Manufacturing & Packaging",
        bullets: [
          "Wafer fabrication",
          "Assembly and packaging",
          "Testing and reliability",
          "Materials, equipment and supply chain",
        ],
      },
    ],
  ),
  page(
    "industry-engagement",
    "Industry Engagement",
    "Connecting Industry, Academia & the Semiconductor Ecosystem",
    "The development of a strong semiconductor ecosystem requires meaningful and continuous engagement among industry, academia, research institutions, professionals, entrepreneurs, investors, and other stakeholders. BSS seeks to facilitate professional and knowledge-based engagement with the semiconductor and broader microelectronics industry.",
    undefined,
    [
      {
        heading: "Our Approach to Industry Engagement",
        bullets: [
          "Connected: creating meaningful connections among industry, academia, research, and professionals.",
          "Practical: focusing on real-world technological, engineering, workforce, and industry challenges.",
          "Collaborative: encouraging mutually beneficial partnerships and joint initiatives.",
          "Professional: maintaining high standards of technical, ethical, and professional engagement.",
          "Long-term: building sustained relationships that extend beyond individual events.",
        ],
      },
      {
        heading: "Potential Partners",
        bullets: [
          "Semiconductor and IC design companies",
          "Foundries and OSAT companies",
          "Electronics manufacturers",
          "EDA and equipment companies",
          "Materials suppliers",
          "Technology companies",
          "Research organizations and universities",
          "Industry associations",
        ],
      },
      {
        heading: "Engagement Activities",
        bullets: [
          "Industry knowledge-sharing sessions",
          "Technical discussions and forums",
          "Expert talks",
          "Industry-academia dialogue",
          "Professional networking",
          "Technology showcases",
        ],
      },
    ],
  ),
  page(
    "startups-entrepreneurship",
    "Startups & Entrepreneurship",
    "Fostering Semiconductor Innovation & Technology Entrepreneurship",
    "The semiconductor industry creates opportunities for innovation across chip design, semiconductor IP, electronic systems, advanced materials, packaging, testing, EDA, AI hardware, and other deep-technology fields. BSS seeks to encourage semiconductor-focused entrepreneurship by connecting aspiring founders, researchers, engineers, students, investors, and industry professionals.",
    undefined,
    [
      {
        heading: "Our Entrepreneurship Approach",
        bullets: [
          "Innovation: encouraging new technologies, products, solutions, and business ideas.",
          "Technical depth: promoting ventures based on strong engineering and research capabilities.",
          "Collaboration: connecting entrepreneurs with researchers, engineers, industry, and investors.",
          "Responsible growth: encouraging sustainable, ethical, and technically responsible entrepreneurship.",
          "Global perspective: helping ventures understand international markets, technologies, and standards.",
        ],
      },
      {
        heading: "Semiconductor Startup Areas",
        bullets: [
          "Semiconductor design and IP",
          "EDA and design tools",
          "AI hardware and edge computing",
          "Embedded systems and sensors",
          "Power electronics",
          "Photonics",
          "Semiconductor materials",
          "Advanced packaging",
          "Testing technologies",
          "Hardware security",
        ],
      },
    ],
  ),
  page(
    "supply-chain-manufacturing-ecosystem",
    "Supply Chain & Manufacturing Ecosystem",
    "Strengthening the Foundations of Semiconductor Production",
    "The semiconductor industry depends on a highly interconnected global network of materials, equipment, technologies, manufacturers, suppliers, logistics providers, design organizations, research institutions, and skilled professionals. BSS seeks to promote greater understanding of semiconductor supply chains and manufacturing ecosystems and encourage the development of relevant capabilities, partnerships, knowledge, and workforce capacity.",
    "Materials & Chemicals → Equipment → Design & EDA → Wafer Fabrication → Packaging & Testing → Electronics Manufacturing → Distribution → Applications",
    [
      {
        heading: "Semiconductor Manufacturing Ecosystem",
        bullets: [
          "Wafer manufacturing",
          "Semiconductor fabrication",
          "Cleanroom infrastructure",
          "Process engineering and integration",
          "Equipment and tooling",
          "Materials and chemicals",
          "Quality and process control",
        ],
      },
      {
        heading: "Supporting the Ecosystem",
        bullets: [
          "Research and innovation",
          "Infrastructure development",
          "Talent and workforce",
          "Finance and investment",
          "Standards and quality",
          "Logistics and distribution",
          "International partnerships",
        ],
      },
    ],
  ),
  page(
    "investment-business-development",
    "Investment & Business Development",
    "Enabling Growth Across the Semiconductor Ecosystem",
    "The semiconductor industry is highly capital-intensive, technology-driven, and dependent on long-term investment in research, infrastructure, talent, equipment, manufacturing capabilities, and innovation. BSS seeks to promote greater understanding of investment and business opportunities across the semiconductor ecosystem and facilitate connections among entrepreneurs, companies, researchers, investors, and institutions.",
    undefined,
    [
      {
        heading: "Our Approach to Investment & Business Development",
        bullets: [
          "Technology-driven: recognising technological capability as the fundamental driver of business development.",
          "Long-term: encouraging perspectives aligned with long development cycles and strategic importance.",
          "Collaborative: connecting investors, entrepreneurs, researchers, industry, and institutions.",
          "Responsible: promoting transparent, ethical, technically informed, and sustainable development.",
          "Globally connected: encouraging awareness of international investment and market opportunities.",
        ],
      },
      {
        heading: "Semiconductor Investment Landscape",
        bullets: [
          "Semiconductor research",
          "IC design and semiconductor IP",
          "EDA and design technologies",
          "Manufacturing and packaging",
          "Materials and equipment",
          "Startups and technology ventures",
          "Workforce and capability development",
        ],
      },
    ],
  ),
  page(
    "ecosystem-development",
    "Ecosystem Development",
    "Building a Strong, Connected & Sustainable Semiconductor Ecosystem",
    "A competitive semiconductor industry cannot be developed through isolated efforts. It requires a coordinated ecosystem connecting research, education, talent, technology, industry, entrepreneurship, investment, infrastructure, policy, and international collaboration. BSS seeks to contribute to the long-term development of a stronger, more capable, innovative, resilient, and globally connected semiconductor ecosystem in Bangladesh.",
    undefined,
    [
      {
        heading: "Our Ecosystem Development Approach",
        bullets: [
          "Connected: bringing together organizations, professionals, researchers, educators, entrepreneurs, and investors.",
          "Capability-driven: focusing on knowledge, skills, technology, infrastructure, and institutional capacity.",
          "Collaborative: encouraging partnerships across academia, industry, government, and research.",
          "Sustainable: promoting long-term development rather than short-term or isolated initiatives.",
          "Globally oriented: connecting Bangladesh's capabilities with international technologies and markets.",
        ],
      },
      {
        heading: "Understanding the Semiconductor Ecosystem",
        bullets: [
          "Research and education",
          "Design, EDA and IP",
          "Materials and equipment",
          "Manufacturing",
          "Packaging and testing",
          "Electronics and systems",
          "Investment and entrepreneurship",
          "Policy and international collaboration",
        ],
      },
    ],
  ),
]);

export function getProgrammePage(slug: string) {
  return programmePages.find((programme) => programme.slug === slug);
}
