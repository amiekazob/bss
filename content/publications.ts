import { publicationSchema } from "@/content/schema";

export const publications = publicationSchema.array().parse([
  {
    id: "bss-semiconductor-landscape-brief",
    slug: "bss-semiconductor-landscape-brief",
    title: "BSS Semiconductor Landscape Brief",
    excerpt: "Draft publication record for an overview of Bangladesh's semiconductor opportunity and ecosystem.",
    description:
      "This draft record will become a publication page after editorial review and approval of the final brief.",
    type: "industry-report",
    status: "draft",
    href: "/publications/bss-semiconductor-landscape-brief",
    authors: ["Bangladesh Semiconductor Society"],
    tags: ["industry", "strategy", "ecosystem"],
    featured: true,
  },
  {
    id: "semiconductor-education-resource",
    slug: "semiconductor-education-resource",
    title: "Semiconductor Education Resource",
    excerpt: "Draft educational resource record for students, educators and early-career professionals.",
    description:
      "This draft record will become an educational resource page after the content and review process are complete.",
    type: "educational-resource",
    status: "draft",
    href: "/publications/semiconductor-education-resource",
    authors: ["Bangladesh Semiconductor Society"],
    tags: ["education", "students", "professional development"],
    featured: false,
  },
]);
