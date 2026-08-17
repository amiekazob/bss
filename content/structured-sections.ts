export type StructuredSection = {
  id: string;
  title: string;
  href: string;
  description?: string;
  items?: readonly string[];
};

export function structuredSlug(title: string): string {
  return title.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export const structuredSections = {
  education: {
    title: "Education & Training",
    description: "Bangladesh Semiconductor Society is committed to strengthening semiconductor education, technical skills, and professional capabilities by creating learning, training, mentorship, and career-development opportunities for students, educators, researchers, engineers, and professionals.",
    sections: [
      ["Semiconductor Education", ["Semiconductor Fundamentals", "Microelectronics", "Integrated Circuit Design", "VLSI & EDA", "Semiconductor Manufacturing", "Packaging & Testing", "Embedded Systems & Electronics", "Emerging Semiconductor Technologies"]],
      ["Training & Capacity Building", ["Technical Training", "Workshops", "Bootcamps", "Short Courses", "Practical & Hands-on Learning", "Professional Development"]],
      ["Student Development", ["Student Programmes", "Student Competitions", "Research Opportunities", "Internships", "Mentorship", "Career Guidance"]],
      ["Professional Development", ["Continuing Professional Development", "Technical Skills Development", "Industry Skills", "Professional Training", "Leadership & Career Development"]],
      ["Faculty & Educator Development", ["Faculty Development", "Teaching & Curriculum Support", "Training for Educators", "Academia-Industry Learning"]],
      ["Fellowships, Scholarships & Grants", ["Fellowships", "Scholarships", "Student Support", "Research Support", "Training Support"]],
      ["Certifications", ["Professional Certifications", "Technical Certifications", "Training-based Certification", "Certification Programmes"]],
      ["Career & Workforce Development", ["Semiconductor Careers", "Workforce Development", "Industry Readiness", "Career Opportunities", "Employer-Talent Connections"]],
    ],
  },
  research: {
    title: "Research & Innovation",
    description: "Bangladesh Semiconductor Society is committed to fostering semiconductor research, technological innovation, and knowledge development in Bangladesh by creating opportunities for students, researchers, academia, industry, and technology partners to collaborate and contribute to the advancement of the semiconductor ecosystem.",
    sections: [
      ["Research Areas", ["Semiconductor Devices & Materials", "Integrated Circuits & VLSI", "EDA, Verification & Semiconductor IP", "Manufacturing & Fabrication", "Packaging, Assembly & Testing", "Embedded Systems & Electronics", "Semiconductor Equipment & Supply Chain", "Advanced & Emerging Semiconductor Technologies"]],
      ["Research Opportunities", ["Student Research", "Academic Research", "Industry Research", "Research Fellowships", "Research Internships", "Research Collaboration Opportunities"]],
      ["Research Collaboration", ["University Collaboration", "Research Institution Collaboration", "Industry Collaboration", "International Collaboration", "Joint Research Initiatives"]],
      ["Innovation", ["Semiconductor Innovation", "Technology Development", "Innovation Challenges", "Student Innovation", "Industry Innovation", "Emerging Technologies"]],
      ["Future Research Initiatives", ["Research Centres", "Semiconductor Laboratories", "Design & Innovation Hubs", "Collaborative Research Platforms", "National Semiconductor Research Initiatives"]],
      ["Research Resources", ["Semiconductor Knowledge Resources", "Technical Resources", "Educational Resources", "Industry & Technology Reports", "Research References"]],
    ],
  },
  industry: {
    title: "Industry & Ecosystem",
    description: "Bangladesh Semiconductor Society is committed to strengthening Bangladesh's semiconductor industry and fostering a connected, competitive, sustainable, and investment-ready ecosystem. We seek to facilitate meaningful collaboration among industry, academia, government, investors, entrepreneurs, research institutions, technology partners, and other stakeholders across the semiconductor value chain, while creating opportunities for technological advancement, industrial development, investment, entrepreneurship, and global engagement.",
    sections: [
      ["Semiconductor Industry", ["Industry Overview", "Semiconductor Value Chain", "Industry Development", "Industry Opportunities", "Sectoral Insights"]],
      ["Industry Engagement", ["Industry Partnerships", "Corporate Engagement", "Academia-Industry Collaboration", "Industry Advisory", "Technical & Knowledge Exchange"]],
      ["Semiconductor Ecosystem", ["Ecosystem Overview", "Ecosystem Stakeholders", "Academic & Research Partners", "Technology Partners", "Government & Institutional Stakeholders", "International Stakeholders"]],
      ["Investment & Economic Development", ["Investment Opportunities", "Investment Facilitation", "Semiconductor Investment Landscape", "Economic Development", "Industry Growth Opportunities"]],
      ["Entrepreneurship & Startups", ["Semiconductor Startups", "Entrepreneurship", "Startup Development", "Innovation-driven Enterprises", "Mentorship & Support", "Investor-Startup Connections"]],
      ["Technology Commercialization", ["Technology Transfer", "Intellectual Property", "Technology Commercialization", "Licensing & Industry Adoption", "Research-to-Market"]],
      ["Semiconductor Supply Chain", ["Semiconductor Materials", "Equipment & Components", "Manufacturing", "Packaging & Testing", "Logistics", "Supply Chain Development"]],
      ["Industry Directory", ["Semiconductor Companies", "Startups", "Research Organisations", "Academic Institutions", "Technology Providers", "Ecosystem Organisations"]],
      ["Partnerships", ["Corporate Partnerships", "Institutional Partnerships", "Strategic Partnerships", "International Partnerships", "Partnership Opportunities"]],
    ],
  },
  events: {
    title: "Events",
    description: "Bangladesh Semiconductor Society organises and supports conferences, summits, seminars, symposiums, workshops, competitions, exhibitions, hackathons, webinars, and other technical and professional activities to facilitate knowledge exchange, innovation, collaboration, and engagement across the semiconductor community.",
    sections: [
      ["Upcoming Events", ["Upcoming Conferences", "Upcoming Seminars", "Upcoming Workshops", "Upcoming Competitions", "Upcoming Webinars", "Other Upcoming Activities"]],
      ["Conferences & Summits", ["Semiconductor Conferences", "BSS Annual Summit", "Technical Summits", "Industry Summits", "International Conferences"]],
      ["Seminars & Symposiums", ["Technical Seminars", "Research Seminars", "Academic Symposiums", "Industry Seminars", "Policy Dialogues", "Expert Talks"]],
      ["Workshops & Training Events", ["Technical Workshops", "Hands-on Workshops", "Design Workshops", "Industry Workshops", "Professional Development Workshops"]],
      ["Competitions & Challenges", ["Semiconductor Design Competitions", "Student Competitions", "Innovation Challenges", "Hackathons", "Technical Challenges", "Research Competitions"]],
      ["Exhibitions & Technology Showcases", ["Semiconductor Technology Exhibitions", "Innovation Showcases", "Industry Exhibitions", "Product & Technology Demonstrations", "Research Showcases"]],
      ["Webinars & Online Events", ["Live Webinars", "Expert Sessions", "Online Technical Talks", "Virtual Workshops", "Online Learning Events"]],
      ["Past Events", ["Event Archive", "Conference Archive", "Workshop Archive", "Competition Archive", "Event Reports", "Photo Gallery"]],
      ["Call for Participation", ["Event Registration", "Call for Speakers", "Call for Papers", "Call for Exhibitors", "Call for Sponsors", "Volunteer Opportunities"]],
    ],
  },
  publications: {
    title: "Publications",
    description: "Bangladesh Semiconductor Society is committed to advancing semiconductor knowledge and technical communication through the dissemination of research, technical information, industry insights, educational resources, and other relevant publications. The Society seeks to provide credible and accessible knowledge resources for students, researchers, engineers, professionals, industry stakeholders, policymakers, and the wider semiconductor community.",
    sections: [
      ["BSS Journal", ["Journal Overview", "Current Issues", "Previous Issues", "Editorial Board", "Call for Papers", "Author Guidelines", "Publication Ethics"]],
      ["Research Publications", ["Research Papers", "Review Papers", "Conference Papers", "Collaborative Research Publications"]],
      ["Technical Publications", ["Technical Reports", "Technical Briefs", "Engineering Notes", "Technology Reviews", "Technical Guides"]],
      ["Industry Publications", ["Industry Reports", "Semiconductor Market Insights", "Industry Analysis", "Technology Trends", "Sector Reports"]],
      ["Policy & Strategy Publications", ["Policy Papers", "Policy Briefs", "Strategic Reports", "Industry Policy Analysis", "Semiconductor Strategy Resources"]],
      ["Educational Resources", ["Learning Materials", "Study Guides", "Technical Tutorials", "Semiconductor Fundamentals", "Training Resources", "Knowledge Resources"]],
      ["BSS Newsletter", ["Latest Newsletter", "Previous Issues", "Subscribe"]],
      ["Books & Special Publications", ["Books", "Monographs", "Conference Proceedings", "Special Reports", "Special Publications"]],
      ["Publication Opportunities", ["Call for Papers", "Call for Articles", "Technical Contributions", "Editorial Opportunities", "Collaborative Publications"]],
    ],
  },
  opportunities: {
    title: "Opportunities",
    description: "Bangladesh Semiconductor Society seeks to create and facilitate opportunities for students, researchers, educators, engineers, professionals, innovators, entrepreneurs, and industry stakeholders to learn, collaborate, develop their capabilities, contribute to the semiconductor ecosystem, and pursue academic, research, professional, and technological advancement.",
    sections: [
      ["Research Opportunities", ["Research Fellowships", "Research Internships", "Student Research Opportunities", "Collaborative Research", "Research Assistant Opportunities", "Visiting Research Opportunities"]],
      ["Education & Training Opportunities", ["Training Programmes", "Workshops", "Bootcamps", "Short Courses", "Certifications", "Professional Development"]],
      ["Scholarships & Fellowships", ["Scholarships", "Fellowships", "Student Support", "Research Fellowships", "Professional Fellowships", "International Opportunities"]],
      ["Internship & Career Opportunities", ["Internship Opportunities", "Graduate Opportunities", "Semiconductor Careers", "Industry Placements", "Career Development", "Employer-Talent Connections"]],
      ["Competitions & Challenges", ["Semiconductor Design Competitions", "Student Competitions", "Innovation Challenges", "Hackathons", "Research Competitions", "Technical Challenges"]],
      ["Grants & Funding", ["Research Grants", "Innovation Grants", "Student Grants", "Project Funding Opportunities", "External Funding Opportunities"]],
      ["Entrepreneurship & Startup Opportunities", ["Startup Support", "Entrepreneurship Programmes", "Innovation Programmes", "Mentorship", "Investor Connections", "Technology Commercialization Opportunities"]],
      ["Collaboration Opportunities", ["Academic Collaboration", "Research Collaboration", "Industry Collaboration", "International Collaboration", "Institutional Partnerships", "Volunteer & Professional Engagement"]],
      ["Calls & Announcements", ["Call for Papers", "Call for Speakers", "Call for Researchers", "Call for Participants", "Call for Partners", "Call for Sponsors"]],
    ],
  },
  resources: {
    title: "Resources",
    description: "Explore knowledge, technical, educational, industry, policy, research and career resources from the Bangladesh Semiconductor Society.",
    sections: [
      ["Semiconductor Knowledge Hub", []],
      ["Technical Resources", []],
      ["Educational Resources", []],
      ["Industry Resources", []],
      ["Policy & Strategy Resources", []],
      ["Research Resources", []],
      ["Career Resources", []],
      ["Downloads", []],
      ["External Resources", []],
    ],
  },
} as const;

export function getStructuredDetail(root: keyof typeof structuredSections, slug: string) {
  const section = structuredSections[root];
  const match = section.sections.find(([title]) => structuredSlug(title) === slug);
  return match ? { section, title: match[0], items: match[1] } : undefined;
}

export function getStructuredParams(root: keyof typeof structuredSections) {
  return structuredSections[root].sections.map(([title]) => ({ slug: structuredSlug(title) }));
}
