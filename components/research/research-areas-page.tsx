"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import {
  Boxes,
  CircuitBoard,
  Cpu,
  Factory,
  FlaskConical,
  Layers3,
  Network,
  PackageCheck,
  Sparkles,
} from "lucide-react";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { Container } from "@/components/site/container";
import { cn } from "@/lib/utils";

const researchAreasIntro =
  "Semiconductor technology is entering an era where progress will depend not only on scaling, but on new materials, devices, architectures, integration approaches and computing paradigms. BSS brings together research across the semiconductor landscape to explore the technologies that will define the next generation of electronics.";

const categories = [
  { id: "all", label: "All Research Areas", icon: Boxes, tone: "orange" },
  { id: "devices", label: "Devices & Materials", icon: FlaskConical, tone: "teal" },
  { id: "design", label: "IC Design & Computing", icon: CircuitBoard, tone: "blue" },
  { id: "integration", label: "Manufacturing & Integration", icon: Factory, tone: "green" },
  { id: "systems", label: "Systems & Infrastructure", icon: Network, tone: "violet" },
  { id: "emerging", label: "Emerging Technologies", icon: Sparkles, tone: "gold" },
] as const;

const researchAreas = [
  {
    title: "Semiconductor Devices & Materials",
    category: "devices",
    description: "Device physics, electronic materials, nanomaterials and the foundations of next-generation semiconductor technologies.",
    icon: FlaskConical,
    tone: "teal",
  },
  {
    title: "Integrated Circuits & VLSI",
    category: "design",
    description: "Architectures, digital and analog design, VLSI methods and integrated circuits for future computing systems.",
    icon: CircuitBoard,
    tone: "blue",
  },
  {
    title: "EDA, Verification & Semiconductor IP",
    category: "design",
    description: "Design automation, verification workflows, reusable IP and the tools that move an idea toward a reliable chip.",
    icon: Cpu,
    tone: "blue",
  },
  {
    title: "Manufacturing & Fabrication",
    category: "integration",
    description: "Process technology, fabrication pathways, manufacturing capability and the systems that support semiconductor production.",
    icon: Factory,
    tone: "green",
  },
  {
    title: "Packaging, Assembly & Testing",
    category: "integration",
    description: "Packaging technologies, assembly, characterization, reliability and testing across the semiconductor value chain.",
    icon: PackageCheck,
    tone: "green",
  },
  {
    title: "Embedded Systems & Electronics",
    category: "systems",
    description: "Embedded computing, microcontrollers, intelligent devices and electronics that turn semiconductor capability into applications.",
    icon: Layers3,
    tone: "violet",
  },
  {
    title: "Semiconductor Equipment & Supply Chain",
    category: "systems",
    description: "Equipment, components, materials, industrial infrastructure and resilient supply-chain systems for semiconductor development.",
    icon: Network,
    tone: "violet",
  },
  {
    title: "Advanced & Emerging Semiconductor Technologies",
    category: "emerging",
    description: "Wide-bandgap devices, photonics, quantum technologies, advanced architectures and other frontiers of semiconductor research.",
    icon: Sparkles,
    tone: "gold",
  },
] as const;

const toneClasses = {
  orange: "bg-orange-500 text-white shadow-orange-500/20",
  teal: "bg-teal-600 text-white shadow-teal-700/20",
  blue: "bg-blue-600 text-white shadow-blue-700/20",
  green: "bg-emerald-600 text-white shadow-emerald-700/20",
  violet: "bg-violet-600 text-white shadow-violet-700/20",
  gold: "bg-amber-400 text-[#0d213b] shadow-amber-500/20",
} as const;

const categoryIconClasses = {
  orange: "bg-orange-500 text-white",
  teal: "bg-teal-50 text-teal-700 ring-teal-200",
  blue: "bg-blue-50 text-blue-700 ring-blue-200",
  green: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  violet: "bg-violet-50 text-violet-700 ring-violet-200",
  gold: "bg-amber-50 text-amber-700 ring-amber-200",
} as const;

export { researchAreasIntro };

export function ResearchAreasPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const visibleAreas = useMemo(
    () =>
      activeCategory === "all"
        ? researchAreas
        : researchAreas.filter((area) => area.category === activeCategory),
    [activeCategory],
  );

  return (
    <main className="bg-[#f4f6f9]">
      <section className="relative isolate overflow-hidden bg-[#071c45] text-white">
        <Image
          src="/images/slider-3.jpg"
          alt="Semiconductor research and integrated circuit technology"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-30"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(90deg,#071c45_5%,rgb(7_28_69_/_0.88)_42%,rgb(7_28_69_/_0.25)_100%)]" />
        <div aria-hidden="true" className="absolute inset-0 opacity-35 [background-image:linear-gradient(rgb(125_211_252_/_0.13)_1px,transparent_1px),linear-gradient(90deg,rgb(125_211_252_/_0.13)_1px,transparent_1px)] [background-size:3rem_3rem] [mask-image:linear-gradient(90deg,black,transparent_85%)]" />
        <Container className="relative py-8 sm:py-12 lg:py-16">
          <div className="[&_a]:!text-slate-300 [&_a:hover]:!text-white [&_span]:!text-slate-200 [&_svg]:!text-slate-400">
            <Breadcrumbs
              items={[
                { label: "Home", href: "/" },
                { label: "Research & Innovation", href: "/research" },
                { label: "Research Areas" },
              ]}
            />
          </div>
          <div className="mt-14 max-w-3xl sm:mt-20 lg:mt-24">
            <p className="text-xs font-bold tracking-[0.22em] text-orange-300 uppercase">Research &amp; innovation</p>
            <h1 className="mt-4 font-display text-5xl font-bold leading-[0.95] tracking-[-0.055em] sm:text-6xl lg:text-7xl">
              Research Areas
            </h1>
            <p className="mt-5 max-w-xl text-lg font-semibold leading-relaxed text-sky-100 sm:text-xl">
              Where the path to tomorrow&apos;s semiconductor technology begins
            </p>
          </div>
        </Container>
      </section>

      <section className="border-b border-border bg-white py-14 sm:py-20">
        <Container>
          <div className="mx-auto max-w-5xl">
            <p className="text-xs font-bold tracking-[0.18em] text-orange-700 uppercase">A connected research landscape</p>
            <p className="mt-5 max-w-5xl text-base leading-[1.85] text-slate-600 sm:text-lg">
              {researchAreasIntro}
            </p>
          </div>
        </Container>
      </section>

      <section id="all-research-areas" className="scroll-mt-24 bg-[#f4f6f9] py-14 sm:py-20">
        <Container>
          <div className="text-center">
            <p className="text-xs font-bold tracking-[0.18em] text-orange-700 uppercase">Explore the BSS research programme</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0d213b] sm:text-4xl">All Research Areas</h2>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6 lg:gap-5">
            {categories.map((category) => {
              const Icon = category.icon;
              const selected = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setActiveCategory(category.id)}
                  className="group flex flex-col items-center rounded-2xl p-2 text-center outline-none transition-transform hover:-translate-y-1 focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2"
                >
                  <span
                    className={cn(
                      "flex size-20 items-center justify-center rounded-full ring-1 ring-inset transition-all sm:size-24",
                      selected
                        ? "bg-[#c44732] text-white ring-[#c44732] shadow-[0_12px_28px_rgb(196_71_50_/_0.25)]"
                        : categoryIconClasses[category.tone],
                    )}
                  >
                    <Icon className="size-9 stroke-[1.5] sm:size-10" aria-hidden="true" />
                  </span>
                  <span className={cn("mt-3 text-xs font-semibold leading-snug sm:text-sm", selected ? "text-[#0d213b]" : "text-slate-600 group-hover:text-[#0d213b]")}>{category.label}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-10 border-t border-slate-300 pt-10">
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {visibleAreas.map((area) => {
                const Icon = area.icon;
                return (
                  <article key={area.title} className="group overflow-hidden rounded-[1.25rem] border border-slate-200 bg-white shadow-[0_8px_24px_rgb(13_33_59_/_0.06)] transition-all hover:-translate-y-1 hover:shadow-[0_18px_40px_rgb(13_33_59_/_0.12)]">
                    <div className={cn("flex aspect-[1.35] items-center justify-center shadow-inner", toneClasses[area.tone])}>
                      <span className="flex size-20 items-center justify-center rounded-2xl border border-white/30 bg-white/15 backdrop-blur-sm transition-transform duration-500 group-hover:scale-110">
                        <Icon className="size-11 stroke-[1.35]" aria-hidden="true" />
                      </span>
                    </div>
                    <div className="p-5">
                      <p className="text-[10px] font-bold tracking-[0.16em] text-orange-700 uppercase">Research area</p>
                      <h3 className="mt-2 text-base font-extrabold leading-snug text-[#0d213b]">{area.title}</h3>
                      <p className="mt-3 text-sm leading-relaxed text-slate-600">{area.description}</p>
                      <a href="#research-contact" className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-orange-700 transition-colors hover:text-orange-500">
                        Explore this area
                        <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </Container>
      </section>

      <section id="research-contact" className="bg-[#0d213b] py-14 text-white sm:py-20">
        <Container>
          <div className="grid items-center gap-8 lg:grid-cols-[1fr_auto]">
            <div className="max-w-3xl">
              <p className="text-xs font-bold tracking-[0.18em] text-orange-300 uppercase">Research together</p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">Connect ideas, people and semiconductor capability.</h2>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">BSS welcomes collaboration among students, researchers, universities, industry partners and technology communities working across these research areas.</p>
            </div>
            <a href="/contact" className="inline-flex h-11 items-center justify-center rounded-lg bg-orange-500 px-6 text-sm font-bold text-white transition-colors hover:bg-orange-400">Discuss a research collaboration <span className="ml-2" aria-hidden="true">→</span></a>
          </div>
        </Container>
      </section>
    </main>
  );
}
