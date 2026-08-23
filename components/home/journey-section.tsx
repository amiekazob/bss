import Link from "next/link";
import type { Route } from "next";
import { Building2, Compass, FlaskConical, GraduationCap, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/site/container";
import { Reveal } from "@/components/site/reveal";

const steps = [
  {
    icon: FlaskConical,
    title: "Research & Innovation",
    tagline: "Advancing knowledge, technology and innovation across the semiconductor ecosystem.",
    href: "/research",
  },
  {
    icon: GraduationCap,
    title: "Education & Professional Development",
    tagline: "Building knowledge, skills and capabilities for the semiconductor future.",
    href: "/education",
  },
  {
    icon: Building2,
    title: "Industry & Ecosystem",
    tagline: "Connecting ideas, innovation and industry across Bangladesh's ecosystem.",
    href: "/industry",
  },
] as const;

export function JourneySection() {
  return (
    <section className="border-t border-border bg-[#fff8f1] py-16 sm:py-24">
      <Container>
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-orange-600/25 bg-orange-50 px-3 py-1.5 text-[10px] font-bold tracking-[0.18em] text-orange-700 uppercase sm:text-xs">
            <Compass className="size-3.5" aria-hidden="true" />
            The journey so far
          </span>
          <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-balance text-foreground sm:text-4xl">
            Journey Across Bangladesh&apos;s Semiconductor Ecosystem
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">
            Explore the Society&apos;s pathway from research and talent development to industry
            engagement and ecosystem growth.
          </p>
        </Reveal>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {steps.map((step, index) => (
            <Reveal key={step.title} delay={index * 0.08}>
              <article className="flex h-full flex-col rounded-[1.5rem] bg-white p-7 shadow-[0_2px_6px_rgb(15_23_42_/_4%),0_16px_40px_rgb(15_23_42_/_6%)] transition-all hover:-translate-y-0.5 hover:shadow-[0_24px_60px_rgb(234_88_12_/_12%)]">
                <span className="flex size-12 items-center justify-center rounded-xl border border-orange-600/25 bg-orange-50 text-orange-700">
                  <step.icon className="size-6" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-lg leading-snug font-bold text-foreground">
                  {step.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {step.tagline}
                </p>
                <Link
                  href={step.href as Route}
                  className="mt-6 inline-flex h-10 items-center justify-center rounded-lg border border-orange-600/30 bg-orange-50 px-4 text-sm font-bold text-orange-700 transition-colors hover:bg-orange-600 hover:text-white"
                >
                  Explore
                </Link>
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.15} className="mt-10 text-center">
          <Button
            render={<Link href={"/about" as Route} />}
            className="h-12 rounded-full bg-gradient-to-r from-orange-600 to-orange-500 px-8 text-sm font-bold text-white shadow-[0_10px_30px_rgb(234_88_12_/_30%)] hover:from-orange-500 hover:to-orange-400"
          >
            <Sparkles className="size-4" aria-hidden="true" />
            Learn about the Society
          </Button>
        </Reveal>
      </Container>
    </section>
  );
}
