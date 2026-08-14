import { eventSchema } from "@/content/schema";

export const events = eventSchema.array().parse([
  {
    id: "bss-semiconductor-research-forum",
    slug: "bss-semiconductor-research-forum",
    title: "BSS Semiconductor Research Forum",
    excerpt: "Draft event record for a national forum connecting semiconductor researchers and practitioners.",
    description:
      "This draft record will become a full event page when the date, programme and registration details are confirmed.",
    type: "forum",
    status: "draft",
    startDate: "2026-09-15",
    location: "Dhaka, Bangladesh",
    href: "/events/bss-semiconductor-research-forum",
    tags: ["research", "technology", "community"],
    featured: true,
  },
  {
    id: "semiconductor-skills-workshop",
    slug: "semiconductor-skills-workshop",
    title: "Semiconductor Skills Workshop",
    excerpt: "Draft event record for a practical learning programme focused on semiconductor skills.",
    description:
      "This draft record will become a full programme page when the curriculum, instructors and registration details are confirmed.",
    type: "workshop",
    status: "draft",
    startDate: "2026-10-10",
    location: "Bangladesh",
    href: "/events/semiconductor-skills-workshop",
    tags: ["education", "workforce", "skills"],
    featured: false,
  },
]);
