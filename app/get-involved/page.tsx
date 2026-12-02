import type { Metadata } from "next";
import Link from "next/link";
import type { Route } from "next";
import { ArrowRight, BriefcaseBusiness, GraduationCap, Handshake, Mail } from "lucide-react";
import { Container } from "@/components/site/container";
import { PageHeader } from "@/components/site/page-header";
import { Reveal } from "@/components/site/reveal";
import { withSeoMetadata } from "@/lib/seo";

export const metadata: Metadata = withSeoMetadata({
  title: "Get Involved",
  description:
    "Explore careers, internships, partnerships and ways to connect with the Bangladesh Semiconductor Society.",
  alternates: { canonical: "/get-involved" },
});

const destinations = [
  {
    title: "Career",
    description: "Explore career pathways connected to Bangladesh’s semiconductor ecosystem.",
    href: "/get-involved/careers",
    icon: BriefcaseBusiness,
  },
  {
    title: "Internship",
    description: "Explore internship pathways for students and early-career professionals.",
    href: "/get-involved/internship",
    icon: GraduationCap,
  },
  {
    title: "Partner with Us",
    description: "Collaborate with BSS across research, education, workforce development and industry engagement.",
    href: "/get-involved/partner-with-us",
    icon: Handshake,
  },
  {
    title: "Contact Us",
    description: "Reach the Society about partnerships, events and general enquiries.",
    href: "/get-involved/contact-us",
    icon: Mail,
  },
] as const;

export default function GetInvolvedPage() {
  return (
    <>
      <PageHeader
        eyebrow="Get Involved"
        title="Take part in Bangladesh’s semiconductor progress"
        description="Explore career and internship opportunities, build a partnership or start a conversation with the Bangladesh Semiconductor Society."
        showDecorativeCurve={false}
        breadcrumbItems={[{ label: "Home", href: "/" }, { label: "Get Involved" }]}
      />
      <section className="bg-white py-14 sm:py-16">
        <Container>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {destinations.map((destination, index) => {
              const Icon = destination.icon;
              return (
                <Reveal key={destination.href} delay={index * 0.04}>
                  <Link
                    href={destination.href as Route}
                    className="group bss-glass flex h-full flex-col rounded-[1.25rem] p-6 transition-colors hover:border-orange-300/50"
                  >
                    <span className="flex size-10 items-center justify-center rounded-xl border border-navy-200/60 bg-navy-50 text-navy-700">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <h2 className="mt-4 text-lg font-bold text-foreground">{destination.title}</h2>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                      {destination.description}
                    </p>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-navy-800">
                      Explore <ArrowRight className="size-4" aria-hidden="true" />
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>
    </>
  );
}
