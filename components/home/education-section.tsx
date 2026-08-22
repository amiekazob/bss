import Link from "next/link";
import type { Route } from "next";
import { ArrowRight, GraduationCap } from "lucide-react";
import { homeContent } from "@/content/home";
import { getArticleBySlug } from "@/lib/content";
import { Container } from "@/components/site/container";
import { Reveal } from "@/components/site/reveal";
import { SectionHeader } from "@/components/site/section-header";

const areas = [
  { title: "Semiconductor Education", href: "/education/semiconductor-education" },
  { title: "Training & Capacity Building", href: "/education/training-and-capacity-building" },
  { title: "Professional Development", href: "/education/professional-development" },
  { title: "Workshops & Technical Courses", href: "/education/workshops-and-technical-courses" },
  { title: "Student & Early-Career Programs", href: "/education/student-and-early-career-programs" },
  { title: "Industry-Academia Learning", href: "/education/industry-academia-learning" },
] as const;

export async function EducationSection() {
  const featured = await getArticleBySlug("building-semiconductor-skills-bangladesh-future");

  return (
    <section className="border-t border-border bg-white py-16 sm:py-20">
      <Container>
        <Reveal>
          <SectionHeader
            eyebrow="Education & Professional Development"
            title="Education and Professional Development"
            description={homeContent.education.tagline}
            action={
              <Link
                href={"/education" as Route}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-violet-700 hover:text-violet-600"
              >
                Explore Education
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            }
          />
        </Reveal>
        <div className="mt-10 grid gap-4 lg:grid-cols-[1.5fr_1fr]">
          {featured ? (
            <Reveal>
              <Link
                href={`/news/${featured.slug}` as Route}
                className="group bss-glass flex h-full flex-col rounded-[1.5rem] p-6 transition-all hover:-translate-y-0.5 hover:border-violet-300/40 sm:p-8"
              >
                <span className="inline-flex w-fit items-center gap-1.5 rounded-md border border-violet-300/30 bg-violet-50 px-2.5 py-1 text-xs font-bold tracking-wide text-violet-700 uppercase">
                  <GraduationCap className="size-3.5" aria-hidden="true" />
                  {featured.kicker}
                </span>
                <h3 className="mt-4 text-xl leading-snug font-bold text-foreground">
                  Building Semiconductor Skills for Bangladesh&apos;s Future
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {featured.excerpt}
                </p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-violet-700">
                  Read More
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </Link>
            </Reveal>
          ) : null}
          <ul className="grid gap-2.5">
            {areas.map((area, index) => (
              <li key={area.href}>
                <Reveal delay={(index + (featured ? 1 : 0)) * 0.04}>
                  <Link
                    href={area.href as Route}
                    className="group flex items-center justify-between gap-3 rounded-xl border border-border bg-white px-5 py-3.5 transition-all hover:border-violet-300/50 hover:bg-violet-50/50"
                  >
                    <span className="text-sm font-semibold text-foreground">{area.title}</span>
                    <ArrowRight className="size-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-violet-600" aria-hidden="true" />
                  </Link>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
