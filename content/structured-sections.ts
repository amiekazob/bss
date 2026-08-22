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
    title: "Education & Professional Development",
    description: "Bangladesh Semiconductor Society is committed to strengthening semiconductor education, technical skills, and professional capabilities by creating learning, training, mentorship, and career-development opportunities for students, educators, researchers, engineers, and professionals.",
    sections: [
      ["Education & Training Updates", ["Programme Announcements", "Training Updates", "Learning Opportunities", "Upcoming Workshops"]],
      ["Semiconductor Education", ["Semiconductor Fundamentals", "Microelectronics", "Integrated Circuit Design", "VLSI & EDA", "Semiconductor Manufacturing", "Packaging & Testing", "Embedded Systems & Electronics", "Emerging Semiconductor Technologies"]],
      ["Training & Capacity Building", ["Technical Training", "Workshops", "Bootcamps", "Short Courses", "Practical & Hands-on Learning", "Professional Development"]],
      ["Professional Development", ["Continuing Professional Development", "Technical Skills Development", "Industry Skills", "Professional Training", "Leadership & Career Development"]],
      ["Workshops & Technical Courses", ["Technical Workshops", "Design Workshops", "Hands-on Training", "Short Courses", "Industry Workshops", "Research Practices"]],
      ["Student & Early-Career Programs", ["Student Programmes", "Early-Career Development", "Mentorship", "Competitions", "Career Guidance", "Internships"]],
      ["Industry-Academia Learning", ["Academia-Industry Collaboration", "Industry Exposure", "Guest Lectures", "Joint Projects", "Curriculum Alignment"]],
    ],
  },
  research: {
    title: "Research & Innovation",
    description: "Bangladesh Semiconductor Society is committed to fostering semiconductor research, technological innovation, and knowledge development in Bangladesh by creating opportunities for students, researchers, academia, industry, and technology partners to collaborate and contribute to the advancement of the semiconductor ecosystem.",
    sections: [
      ["Research Updates", ["Research Announcements", "Publication Highlights", "Research Milestones", "Collaboration Updates"]],
      ["Research Areas", ["Semiconductor Devices & Materials", "Integrated Circuits & VLSI", "EDA, Verification & Semiconductor IP", "Manufacturing & Fabrication", "Packaging, Assembly & Testing", "Embedded Systems & Electronics", "Semiconductor Equipment & Supply Chain", "Advanced & Emerging Semiconductor Technologies"]],
      ["Research Programs", ["Semiconductor Research & Discovery", "IC & Semiconductor Design", "Materials & Devices", "Manufacturing & Packaging", "Emerging Technologies"]],
      ["Semiconductor Technology & IC Design", ["Semiconductor Devices", "Integrated Circuit Design", "VLSI & Chip Architecture", "EDA Tools & Flows", "Verification & Testing", "System Integration"]],
      ["Advanced Materials & Emerging Technologies", ["Advanced Semiconductor Materials", "Wide-Bandgap Semiconductors", "2D Materials & Nanomaterials", "Photonics & Quantum Technologies", "Emerging Computing Architectures"]],
      ["Research Collaboration", ["University Collaboration", "Industry Collaboration", "International Collaboration", "Joint Research Initiatives", "Knowledge Exchange"]],
      ["Innovation & Technology Transfer", ["Technology Development", "Intellectual Property", "Technology Transfer", "Startup Pathways", "Research-to-Market"]],
    ],
  },
  industry: {
    title: "Industry & Ecosystem",
    description: "Bangladesh Semiconductor Society is committed to strengthening Bangladesh's semiconductor industry and fostering a connected, competitive, sustainable, and investment-ready ecosystem. We seek to facilitate meaningful collaboration among industry, academia, government, investors, entrepreneurs, research institutions, technology partners, and other stakeholders across the semiconductor value chain.",
    sections: [
      ["Industry Updates", ["Industry Announcements", "Sector Developments", "Partnership Updates", "Investment News"]],
      ["Semiconductor Industry", ["Industry Overview", "Semiconductor Value Chain", "Industry Development", "Industry Opportunities", "Sectoral Insights"]],
      ["Industry Engagement", ["Industry Partnerships", "Corporate Engagement", "Academia-Industry Collaboration", "Industry Advisory", "Knowledge Exchange"]],
      ["Startups & Entrepreneurship", ["Semiconductor Startups", "Entrepreneurship", "Startup Development", "Mentorship & Support", "Investor Connections"]],
      ["Supply Chain & Manufacturing Ecosystem", ["Semiconductor Materials", "Equipment & Components", "Wafer Fabrication", "Packaging & Testing", "Logistics", "Supply Chain Development"]],
      ["Investment & Business Development", ["Investment Opportunities", "Business Development", "Investment Facilitation", "Economic Development", "Industry Growth Opportunities"]],
      ["Ecosystem Development", ["Ecosystem Overview", "Ecosystem Stakeholders", "Capability Development", "Sustainable Growth", "Global Orientation"]],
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
    title: "Publications & Knowledge",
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
      ["Industry Resources", []],
      ["Educational Resources", []],
      ["Policy & Strategy Resources", []],
      ["Research Resources", []],
      ["Career Resources", []],
      ["Useful Links", []],
      ["Downloads", []],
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
