"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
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
  X,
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
  orange: "bg-orange-600 text-white shadow-orange-700/20",
  teal: "bg-navy-800 text-white shadow-navy-900/20",
  blue: "bg-navy-700 text-white shadow-navy-900/20",
  green: "bg-orange-700 text-white shadow-orange-900/20",
  violet: "bg-navy-600 text-white shadow-navy-800/20",
  gold: "bg-amber-400 text-[#122a4d] shadow-amber-500/20",
} as const;

const categoryIconClasses = {
  orange: "bg-orange-600 text-white",
  teal: "bg-navy-50 text-navy-800 ring-navy-200",
  blue: "bg-navy-50 text-navy-700 ring-navy-200",
  green: "bg-orange-50 text-orange-800 ring-orange-200",
  violet: "bg-navy-100 text-navy-800 ring-navy-200",
  gold: "bg-amber-50 text-amber-800 ring-amber-200",
} as const;

export { researchAreasIntro };

export function ResearchAreasPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [isCapacityNoticeOpen, setIsCapacityNoticeOpen] = useState(true);
  const visibleAreas = useMemo(
    () =>
      activeCategory === "all"
        ? researchAreas
        : researchAreas.filter((area) => area.category === activeCategory),
    [activeCategory],
  );

  useEffect(() => {
    if (!isCapacityNoticeOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setIsCapacityNoticeOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [isCapacityNoticeOpen]);

  function closeCapacityNotice() {
    setIsCapacityNoticeOpen(false);
  }

  return (
    <main className="bg-[#f8f5ee]">
      <section className="relative isolate overflow-hidden bg-[#122a4d] text-white">
        <Image
          src="/images/slider-3.jpg"
          alt="Semiconductor research and integrated circuit technology"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-30"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(90deg,#122a4d_5%,rgb(18_42_77_/_0.9)_42%,rgb(18_42_77_/_0.25)_100%)]" />
        <div aria-hidden="true" className="absolute inset-0 opacity-35 [background-image:linear-gradient(rgb(243_205_103_/_0.13)_1px,transparent_1px),linear-gradient(90deg,rgb(243_205_103_/_0.13)_1px,transparent_1px)] [background-size:3rem_3rem] [mask-image:linear-gradient(90deg,black,transparent_85%)]" />
        <Container className="relative py-8 sm:py-12 lg:py-16">
          <div className="[&_a]:!text-slate-300 [&_a:hover]:!text-white [&_span]:!text-slate-200 [&_svg]:!text-slate-400">
            <Breadcrumbs
              items={[
                { label: "Home", href: "/" },
                { label: "Research Areas" },
              ]}
            />
          </div>
          <div className="mt-14 max-w-3xl sm:mt-20 lg:mt-24">
            <p className="text-xs font-bold tracking-[0.22em] text-orange-300 uppercase">Semiconductor research</p>
            <h1 className="mt-4 font-display text-5xl font-bold leading-[0.95] tracking-[-0.055em] sm:text-6xl lg:text-7xl">
              Research Areas
            </h1>
              <p className="mt-5 max-w-xl text-lg font-semibold leading-relaxed text-orange-50 sm:text-xl">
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

      <section id="all-research-areas" className="scroll-mt-24 bg-[#f8f5ee] py-14 sm:py-20">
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
                        ? "bg-[#d66b1d] text-white ring-[#d66b1d] shadow-[0_12px_28px_rgb(214_107_29_/_0.25)]"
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

      <section id="research-contact" className="bg-[#122a4d] py-14 text-white sm:py-20">
        <Container>
          <div className="grid items-center gap-8 lg:grid-cols-[1fr_auto]">
            <div className="max-w-3xl">
              <p className="text-xs font-bold tracking-[0.18em] text-orange-300 uppercase">Research together</p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">Connect ideas, people and semiconductor capability.</h2>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">BSS welcomes collaboration among students, researchers, universities, industry partners and technology communities working across these research areas.</p>
            </div>
            <Link href="/get-involved/contact-us" className="inline-flex h-11 items-center justify-center rounded-lg bg-orange-500 px-6 text-sm font-bold text-white transition-colors hover:bg-orange-400">Discuss a research collaboration <span className="ml-2" aria-hidden="true">→</span></Link>
          </div>
        </Container>
      </section>

      {isCapacityNoticeOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#07182e]/65 p-4 backdrop-blur-[3px] sm:p-6"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeCapacityNotice();
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="research-capacity-notice-title"
            className="relative flex h-auto w-full max-w-none flex-col justify-center overflow-visible border border-[#e8e3d9] bg-white px-7 py-10 shadow-[0_28px_90px_rgb(0_0_0_/_0.28)] sm:w-[80vw] sm:px-12 sm:py-12 md:px-16"
          >
            <div aria-hidden="true" className="absolute inset-x-0 top-0 h-2 bg-[#122a4d]">
              <span className="block h-full w-1/4 bg-[#d66b1d]" />
            </div>
            <button
              type="button"
              onClick={closeCapacityNotice}
              aria-label="Close research capability notice"
              className="absolute top-5 right-5 inline-flex size-10 items-center justify-center rounded-full text-[#263b59] transition-colors hover:bg-[#f1eee8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d66b1d]"
            >
              <X className="size-5" aria-hidden="true" />
            </button>

            <div className="max-w-3xl">
              <p className="text-xs font-bold tracking-[0.2em] text-[#b84b12] uppercase">BSS research team note</p>
              <h2 id="research-capacity-notice-title" className="mt-4 font-display text-3xl font-bold leading-tight tracking-[-0.035em] text-[#122a4d] sm:text-4xl lg:text-5xl">
                Building Bangladesh’s semiconductor capacity together
              </h2>
              <p className="mt-6 text-base leading-relaxed text-[#536276] sm:text-lg">
                Some semiconductor capabilities are not yet available at scale in Bangladesh. BSS will work with international universities, research institutions and industry partners to help develop these capabilities through collaboration.
              </p>
              <div className="mt-6 border-l-4 border-[#d66b1d] bg-[#f8f5ee] px-5 py-4 sm:px-6">
                <p className="text-sm leading-relaxed text-[#40516a] sm:text-base">
                  The research-area cards below are currently under review by the BSS specialist team. Their scope and priorities may be refined as the assessment progresses.
                </p>
              </div>
              <button
                type="button"
                onClick={closeCapacityNotice}
                className="mt-8 inline-flex min-h-12 items-center justify-center bg-[#122a4d] px-7 text-sm font-semibold text-white transition-colors hover:bg-[#203d66] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d66b1d]"
              >
                View research areas
              </button>
            </div>
          </section>
        </div>
      )}
    </main>
  );
}
