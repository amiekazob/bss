import type { Metadata } from "next";
import Image from "next/image";
import { AboutReferenceLayout } from "@/components/site/about-page";
import { aboutContent } from "@/content/about";
import { withSeoMetadata } from "@/lib/seo";

export const metadata: Metadata = withSeoMetadata({
  title: "A Visionary Pragmatist: Our Founder",
  description:
    "Samiul Alam Shajal, Founder & President of the Bangladesh Semiconductor Society, and his vision for semiconductor advancement.",
  alternates: { canonical: "/about/founder" },
});

const sectionHeadingClass =
  "font-serif text-[26px] leading-tight font-medium tracking-[-0.035em] text-[#171b27] sm:text-[32px]";

export default function FounderPage() {
  const founder = aboutContent.founder;

  return (
    <AboutReferenceLayout
      title="A Visionary Pragmatist: Our Founder"
      description={`${founder.name}, ${founder.role}.`}
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "About BSS", href: "/about" },
        { label: "A Visionary Pragmatist: Our Founder" },
      ]}
    >
      <div className="grid gap-8 lg:grid-cols-[18rem_1fr]">
        <aside className="mx-auto max-w-[18rem] lg:sticky lg:top-28">
          <div className="overflow-hidden rounded-[1.25rem] bg-[#f2efe3] shadow-[0_18px_54px_rgba(18,42,77,0.12)]">
            <Image
              src={founder.photo}
              alt={`Portrait of ${founder.name}`}
              width={450}
              height={600}
              className="h-auto w-full object-contain"
              priority
            />
          </div>
          <p className="mt-4 text-center font-serif text-xl font-medium text-[#171b27]">
            {founder.name}
          </p>
          <p className="mt-1 text-center text-sm text-[#657188]">
            {founder.role}
          </p>
        </aside>

        <div className="min-w-0">
          {founder.sections.map((section) => (
            <section
              key={section.title}
              className="border-t border-[#e4ded7] py-7 sm:py-9"
            >
              <h2 className={sectionHeadingClass}>{section.title}</h2>
              <div className="mt-5 space-y-5 text-[15px] leading-[27px] text-[#657188]">
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </section>
          ))}

          <footer className="border-t border-[#e4ded7] py-7 sm:py-9">
            <p className="text-sm font-bold text-[#122a4d]">{founder.name}</p>
            <p className="mt-1 text-sm text-[#657188]">Founder &amp; President</p>
            <p className="mt-0.5 text-sm text-[#657188]">
              Bangladesh Semiconductor Society
            </p>
          </footer>
        </div>
      </div>
    </AboutReferenceLayout>
  );
}
