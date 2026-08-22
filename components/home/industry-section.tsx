import Link from "next/link";
import type { Route } from "next";
import { ArrowRight, Building2, Factory, Rocket } from "lucide-react";
import { homeContent } from "@/content/home";
import { Container } from "@/components/site/container";
import { Reveal } from "@/components/site/reveal";
import { SectionHeader } from "@/components/site/section-header";

const cards = [
  {
    icon: Building2,
    title: "Industry Engagement",
    description: "Industry professionals, companies and technical stakeholders engagement.",
    href: "/industry/industry-engagement",
  },
  {
    icon: Rocket,
    title: "Startups & Entrepreneurship",
    description: "Semiconductor-focused entrepreneurship, innovation and technology ventures.",
    href: "/industry/startups-and-entrepreneurship",
  },
  {
    icon: Factory,
    title: "Supply Chain & Ecosystem",
    description: "Semiconductor value chain, supporting industries, services and ecosystem development.",
    href: "/industry/supply-chain-and-manufacturing-ecosystem",
  },
] as const;

export function IndustrySection() {
  return (
    <section className="relative overflow-hidden bg-[#0a0a0b] py-16 text-white sm:py-20">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute right-[-12rem] bottom-[-14rem] size-[34rem] rounded-full bg-orange-600/15 blur-3xl" />
      </div>
      <Container className="relative">
        <Reveal>
          <SectionHeader
            eyebrow="Industry & Ecosystem"
            title="Industry & Ecosystem"
            description={homeContent.industry.tagline}
            action={
              <Link
                href={"/industry" as Route}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-orange-400 hover:text-orange-300"
              >
                Explore Industry &amp; Ecosystem
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            }
            dark
          />
        </Reveal>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {cards.map((card, index) => (
            <Reveal key={card.title} delay={index * 0.07}>
              <Link
                href={card.href as Route}
                className="group bss-glass-dark flex h-full flex-col rounded-[1.5rem] p-6 transition-all hover:-translate-y-0.5 hover:border-orange-500/40 sm:p-7"
              >
                <span className="flex size-12 items-center justify-center rounded-xl border border-orange-500/30 bg-orange-500/15 text-orange-400">
                  <card.icon className="size-6" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-lg font-bold text-white">{card.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-zinc-400">
                  {card.description}
                </p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-orange-400">
                  Explore
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
