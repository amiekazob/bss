import { eventSchema } from "@/content/schema";

export const events = eventSchema.array().parse([
  {
    id: "semiconductor-technology-innovation-forum",
    slug: "semiconductor-technology-innovation-forum",
    title: "Semiconductor Technology & Innovation Forum",
    excerpt:
      "An open platform for students, researchers, engineers, educators, and industry professionals to explore emerging semiconductor technologies, research opportunities, innovation, and Bangladesh's evolving semiconductor ecosystem.",
    description:
      "The Semiconductor Technology & Innovation Forum is envisioned as a platform for bringing together students, researchers, engineers, educators, technology professionals, entrepreneurs, and industry stakeholders to explore the rapidly evolving world of semiconductor technology. The forum will provide an opportunity to discuss emerging technologies, research directions, education, professional development, innovation, and the growing importance of semiconductors in Bangladesh and around the world. Through technical discussions and knowledge exchange, the forum seeks to encourage greater awareness of semiconductor technologies and strengthen connections within Bangladesh's emerging semiconductor community.",
    type: "forum",
    status: "published",
    startDate: "2026-08-24",
    endDate: "2026-08-24",
    location: "Dhaka, Bangladesh",
    href: "/events/semiconductor-technology-innovation-forum",
    tags: ["technology", "innovation", "research", "community"],
    featured: true,
  },
]);
