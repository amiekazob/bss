import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Building2,
  CircuitBoard,
  Cpu,
  Factory,
  FlaskConical,
  Globe,
  GraduationCap,
  Handshake,
  Landmark,
  Network,
  PackageCheck,
  Rocket,
  ShieldCheck,
  UsersRound,
  type LucideIcon,
} from "lucide-react";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { Container } from "@/components/site/container";
import { Reveal } from "@/components/site/reveal";
import type { ProgrammePage } from "@/content/schema";
import { cn } from "@/lib/utils";

type IconItem = {
  title: string;
  description: string;
  icon: LucideIcon;
};

type EcosystemColumn = {
  title: string;
  items: readonly string[];
  icon: LucideIcon;
  tone: string;
};

const startupMomentum: IconItem[] = [
  { title: "Innovate", description: "Turn ideas and research into technology", icon: FlaskConical },
  { title: "Build", description: "Develop prototypes and strong startups", icon: Rocket },
  { title: "Connect", description: "Access mentors, industry and ecosystem", icon: Network },
  { title: "Finance", description: "Secure funding and financial support", icon: Landmark },
  { title: "Commercialize", description: "Validate with industry and scale globally", icon: BarChart3 },
];

const startupHeroDescription =
  "BSS empowers entrepreneurs and innovators to build globally competitive semiconductor and deep-tech ventures by connecting ideas, talent, research, industry, investment and government support.";

const ecosystemColumns: EcosystemColumn[] = [
  {
    title: "Entrepreneurship & innovation",
    items: ["Semiconductor startups", "Deep-tech ventures", "University spin-offs", "Research commercialization", "Technology entrepreneurship", "Hardware innovation", "Technology-based SMEs", "Founder development"],
    icon: Rocket,
    tone: "border-blue-300 bg-blue-50 text-blue-700",
  },
  {
    title: "Startup development & support",
    items: ["Mentorship & technical advisory", "Business mentorship", "Research & laboratory connections", "Industry & talent connections", "Incubation & acceleration", "Capacity building", "Founder networking", "Go-to-market support"],
    icon: UsersRound,
    tone: "border-emerald-300 bg-emerald-50 text-emerald-700",
  },
  {
    title: "Government & public-sector support",
    items: ["Government startup programs", "Public funding & grants", "Innovation & R&D programs", "Public procurement opportunities", "Policy & regulatory support", "Entrepreneurship incentives", "Public-private partnerships", "Government agencies & institutions"],
    icon: Landmark,
    tone: "border-violet-300 bg-violet-50 text-violet-700",
  },
  {
    title: "Banking & financial ecosystem",
    items: ["Commercial & development banks", "Non-bank financial institutions", "Startup & SME financing", "Working capital & project finance", "Technology & equipment financing", "Trade & export finance", "Financial advisory & services", "Corporate & institutional banking"],
    icon: Building2,
    tone: "border-teal-300 bg-teal-50 text-teal-700",
  },
  {
    title: "Investment & capital",
    items: ["Venture capital", "Corporate venture capital", "Angel investors", "Impact investors", "Institutional investors", "Strategic investors", "Private equity", "Government-backed investment", "International investors"],
    icon: BarChart3,
    tone: "border-orange-300 bg-orange-50 text-orange-700",
  },
  {
    title: "Grants & funding opportunities",
    items: ["Government grants & schemes", "Startup support programs", "Competitions & awards", "Research grants", "Accelerator & incubation support", "Development partner funding", "Subsidies & incentives", "Soft loans & credit support"],
    icon: PackageCheck,
    tone: "border-rose-300 bg-rose-50 text-rose-700",
  },
  {
    title: "Industry & corporate connections",
    items: ["Industry partnerships", "Technology validation & pilots", "B2B connections", "Supplier & customer linkages", "Technology licensing", "Joint ventures", "Corporate investment", "Commercialization & deployment"],
    icon: Handshake,
    tone: "border-sky-300 bg-sky-50 text-sky-700",
  },
  {
    title: "Research & university entrepreneurship",
    items: ["University spin-offs", "Research commercialization", "Technology transfer", "IP licensing & management", "Faculty entrepreneurship", "Student entrepreneurship", "R&D to market", "Labs to startups"],
    icon: GraduationCap,
    tone: "border-green-300 bg-green-50 text-green-700",
  },
];

const journey = [
  { title: "Idea", icon: FlaskConical },
  { title: "Research", icon: GraduationCap },
  { title: "Prototype", icon: CircuitBoard },
  { title: "Validation", icon: ShieldCheck },
  { title: "Incubation", icon: Rocket },
  { title: "Acceleration", icon: BarChart3 },
  { title: "Funding", icon: Landmark },
  { title: "Industry pilot", icon: Factory },
  { title: "Commercialization", icon: PackageCheck },
  { title: "Scale-up & globalization", icon: Globe },
] as const;

const connectorNodes = [
  { title: "Government & regulators", icon: Landmark },
  { title: "Banks & financial institutions", icon: Building2 },
  { title: "Investors & VCs", icon: BarChart3 },
  { title: "Industry & corporates", icon: Factory },
  { title: "Incubators & accelerators", icon: Rocket },
  { title: "Founders & startups", icon: UsersRound },
  { title: "International partners", icon: Globe },
  { title: "Universities & researchers", icon: GraduationCap },
] as const;

const startupOpportunities = [
  "IC design & VLSI", "Photonics", "EDA & design automation", "Advanced packaging", "Semiconductor IP", "Testing & verification", "AI hardware", "Materials & chemicals", "Embedded systems", "Equipment & tools", "RISC-V & open hardware", "Electronics manufacturing", "Sensors & MEMS", "IoT & edge devices", "Power electronics", "Chiplets & 3D ICs", "Hardware security",
];

const supportPrograms: IconItem[] = [
  { title: "Startup accelerator", description: "", icon: Rocket },
  { title: "Founder fellowship", description: "", icon: UsersRound },
  { title: "Mentorship program", description: "", icon: Handshake },
  { title: "Innovation challenges", description: "", icon: FlaskConical },
  { title: "Demo day & pitch sessions", description: "", icon: BarChart3 },
  { title: "Investor forum", description: "", icon: Landmark },
  { title: "Demo & developer forum", description: "", icon: CircuitBoard },
  { title: "University venture program", description: "", icon: GraduationCap },
  { title: "Technical workshops", description: "", icon: Cpu },
];

const fundingModels: IconItem[] = [
  { title: "Grants", description: "Government and organization-based non-dilutive funding", icon: Landmark },
  { title: "Investment (equity)", description: "VCs, angels, corporate and institutional investment", icon: BarChart3 },
  { title: "Financing (debt)", description: "Bank loans, venture debt, working capital and project finance", icon: Building2 },
  { title: "Competitions & rewards", description: "Cash prizes, innovation challenges and hackathons", icon: Rocket },
  { title: "Accelerator & incubation", description: "Program support, seed funding and mentoring", icon: UsersRound },
];

function splitPrinciple(value: string) {
  const separator = value.indexOf(":");
  return separator === -1 ? { title: value, description: "" } : { title: value.slice(0, separator), description: value.slice(separator + 1).trim() };
}

function BulletList({ items, columns = 1 }: { items: readonly string[]; columns?: 1 | 2 }) {
  return <ul className={cn("grid gap-x-4 gap-y-2", columns === 2 && "sm:grid-cols-2")}>{items.map((item) => <li key={item} className="flex items-start gap-2 text-xs leading-relaxed text-slate-600"><span className="mt-[0.42rem] size-1.5 shrink-0 rounded-full bg-orange-500" aria-hidden="true" />{item}</li>)}</ul>;
}

function Panel({ title, subtitle, children, className }: { title: string; subtitle: string; children: React.ReactNode; className?: string }) {
  return <article className={cn("relative isolate h-full overflow-hidden rounded-[1.35rem] border border-navy-900/10 bg-white p-5 shadow-[0_10px_35px_rgb(18_42_77_/_0.06)] sm:p-6", className)}><div aria-hidden="true" className="absolute right-0 top-0 size-28 opacity-45 [background-image:linear-gradient(rgb(249_115_22_/_0.12)_1px,transparent_1px),linear-gradient(90deg,rgb(249_115_22_/_0.12)_1px,transparent_1px)] [background-size:1rem_1rem] [mask-image:linear-gradient(225deg,black,transparent_72%)]" /><header className="relative"><h2 className="text-base font-extrabold leading-snug tracking-tight text-foreground sm:text-lg">{title}</h2><p className="mt-1 text-[11px] font-semibold leading-snug text-orange-700">{subtitle}</p></header><div className="relative mt-5">{children}</div></article>;
}

function StartupConnector() {
  return <div className="relative mx-auto grid max-w-md grid-cols-2 gap-2 rounded-2xl border border-dashed border-orange-300 bg-orange-50/40 p-4 sm:grid-cols-4"><div className="col-span-2 flex flex-col items-center justify-center rounded-full bg-[#0d213b] p-5 text-center text-white shadow-lg sm:col-span-4"><Network className="size-7 text-orange-300" aria-hidden="true" /><span className="mt-2 text-xs font-bold">BSS ecosystem connector</span></div>{connectorNodes.map((node) => { const Icon = node.icon; return <div key={node.title} className="flex min-h-20 flex-col items-center justify-center rounded-xl border border-orange-200 bg-white p-2 text-center"><Icon className="size-4 text-orange-700" aria-hidden="true" /><span className="mt-2 text-[9px] font-semibold leading-tight text-foreground">{node.title}</span></div>; })}</div>;
}

export function StartupsEntrepreneurshipPage({ programme }: { programme: ProgrammePage }) {
  const [approach, startupAreas] = programme.sections;
  return <>
    <section className="relative isolate overflow-hidden bg-[#0d213b] text-white">
      <div className="absolute inset-y-0 right-0 w-full lg:w-[62%]"><Image src="/images/slider-5.jpg" alt="Semiconductor circuitry representing a technology venture" fill priority sizes="(min-width: 1024px) 62vw, 100vw" className="object-cover" /><div className="absolute inset-0 bg-[#0d213b]/65 lg:bg-gradient-to-r lg:from-[#0d213b] lg:via-[#0d213b]/35 lg:to-[#0d213b]/10" /></div>
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-[#0d213b] via-[#0d213b]/88 to-[#0d213b]/10" />
      <Container className="relative py-14 sm:py-20 lg:py-24"><div className="[&_a]:!text-slate-300 [&_a:hover]:!text-white [&_span]:!text-slate-200 [&_svg]:!text-slate-500"><Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Industry & Ecosystem", href: "/industry" }, { label: programme.title }]} /></div><div className="mt-10 w-full max-w-3xl"><p className="text-xs font-bold tracking-[0.18em] text-orange-300 uppercase">Startup ecosystem</p><h1 className="mt-4 max-w-[16ch] font-display text-4xl font-bold leading-[0.98] tracking-[-0.05em] sm:max-w-full sm:text-5xl lg:text-6xl">{programme.title}</h1><p className="mt-5 max-w-[28ch] text-lg font-semibold leading-relaxed text-orange-200 sm:max-w-2xl sm:text-xl">Building the next generation of semiconductor ventures</p><p className="mt-3 max-w-[40ch] text-sm leading-relaxed text-slate-100 sm:max-w-2xl sm:text-base">{startupHeroDescription}</p><div className="mt-8 flex flex-wrap gap-3"><a href="#startup-opportunities" className="inline-flex h-11 items-center gap-2 rounded-lg bg-orange-500 px-5 text-sm font-semibold text-white hover:bg-orange-400">Explore opportunities <ArrowRight className="size-4" aria-hidden="true" /></a><Link href="/contact" className="inline-flex h-11 items-center gap-2 rounded-lg border border-white/30 px-5 text-sm font-semibold text-white hover:border-orange-300 hover:bg-white/5">Partner with BSS <ArrowRight className="size-4" aria-hidden="true" /></Link></div></div></Container>
    </section>

    <section className="relative z-10 -mt-5 pb-4 sm:-mt-8 sm:pb-7"><Container><div className="grid overflow-hidden rounded-2xl border border-navy-900/10 bg-white shadow-[0_18px_45px_rgb(18_42_77_/_0.14)] sm:grid-cols-2 lg:grid-cols-5">{startupMomentum.map((item, index) => { const Icon = item.icon; return <article key={item.title} className={cn("flex gap-3 border-navy-900/10 p-4 sm:p-5 lg:border-l lg:first:border-l-0", index > 0 && "sm:border-l", index > 1 && "lg:border-l")}><Icon className="size-8 shrink-0 text-orange-700" aria-hidden="true" /><div><h2 className="text-sm font-extrabold text-foreground">{item.title}</h2><p className="mt-1 text-[10px] leading-relaxed text-muted-foreground">{item.description}</p></div></article>; })}</div></Container></section>

    <section className="bg-slate-50 py-14 sm:py-20"><Container><Reveal><div className="mx-auto max-w-3xl text-center"><p className="text-xs font-bold tracking-[0.18em] text-orange-700 uppercase">A connected venture platform</p><h2 className="mt-2 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">The semiconductor entrepreneurship ecosystem</h2></div></Reveal><div className="mt-9 grid gap-4 md:grid-cols-2 xl:grid-cols-4">{ecosystemColumns.map((column, index) => { const Icon = column.icon; return <Reveal key={column.title} delay={(index % 4) * 0.04}><article className="h-full overflow-hidden rounded-2xl border border-navy-900/10 bg-white shadow-[0_10px_30px_rgb(18_42_77_/_0.05)]"><div className={cn("flex items-center gap-3 border-b px-4 py-3", column.tone)}><Icon className="size-5" aria-hidden="true" /><h3 className="text-sm font-extrabold leading-snug">{column.title}</h3></div><div className="p-4"><BulletList items={column.items} /></div></article></Reveal>; })}</div></Container></section>

    <section id="startup-opportunities" className="scroll-mt-28 border-y border-border bg-white py-14 sm:py-20"><Container><div className="grid gap-4 xl:grid-cols-3"><Reveal><Panel title="Startup journey: from idea to impact" subtitle="Ten stages from discovery to global scale"><div className="grid grid-cols-2 gap-2 sm:grid-cols-5">{journey.map((stage, index) => { const Icon = stage.icon; return <div key={stage.title} className="relative flex min-h-24 flex-col items-center justify-center rounded-lg border border-border bg-slate-50 p-2 text-center"><span className="font-mono text-[9px] font-bold text-orange-700">{index + 1}</span><Icon className="mt-1 size-4 text-orange-700" aria-hidden="true" /><span className="mt-1 text-[9px] font-bold leading-tight text-foreground">{stage.title}</span></div>; })}</div><p className="mt-5 text-xs leading-relaxed text-muted-foreground">BSS connects founders with relevant ecosystem partners at every stage of the journey.</p></Panel></Reveal><Reveal delay={0.05}><Panel title="Ecosystem map" subtitle="BSS connects the venture ecosystem"><StartupConnector /></Panel></Reveal><Reveal delay={0.1}><Panel title="Semiconductor startup opportunities" subtitle="Technology domains for venture development"><div className="grid grid-cols-2 gap-2">{startupOpportunities.map((item) => <div key={item} className="flex items-center gap-2 rounded-lg border border-border bg-slate-50 p-2.5"><Cpu className="size-3.5 shrink-0 text-orange-700" aria-hidden="true" /><span className="text-[10px] font-semibold leading-tight text-foreground">{item}</span></div>)}</div></Panel></Reveal></div></Container></section>

    <section className="bg-white py-14 sm:py-20"><Container><Reveal><div className="text-center"><p className="text-xs font-bold tracking-[0.18em] text-orange-700 uppercase">BSS startup support</p><h2 className="mt-2 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">Startup support programs</h2></div></Reveal><div className="mt-8 grid grid-cols-2 overflow-hidden rounded-2xl border border-navy-900/10 bg-white sm:grid-cols-3 lg:grid-cols-5 xl:grid-cols-9">{supportPrograms.map((program, index) => { const Icon = program.icon; return <Reveal key={program.title} delay={(index % 5) * 0.03}><article className="flex min-h-32 flex-col items-center justify-center border-b border-r border-navy-900/10 p-3 text-center xl:border-b-0"><Icon className="size-6 text-orange-700" aria-hidden="true" /><h3 className="mt-3 text-[10px] font-bold leading-tight text-foreground">{program.title}</h3></article></Reveal>; })}</div><Reveal><div className="mt-8 grid gap-4 rounded-[1.35rem] border border-orange-200/70 bg-orange-50/60 p-5 lg:grid-cols-[15rem_1fr] lg:items-center"><div><p className="text-[10px] font-bold tracking-[0.16em] text-orange-700 uppercase">Existing BSS framework</p><h2 className="mt-1 text-xl font-extrabold tracking-tight text-foreground">{approach.heading}</h2></div><div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-5">{approach.bullets?.map((item, index) => { const principle = splitPrinciple(item); return <div key={item} className="rounded-lg bg-white px-3 py-3 shadow-sm"><span className="font-mono text-[9px] font-bold text-orange-700">0{index + 1}</span><p className="mt-1 text-xs font-bold text-foreground">{principle.title}</p><p className="mt-1 text-[10px] leading-relaxed text-muted-foreground">{principle.description}</p></div>; })}</div></div></Reveal></Container></section>

    <section className="border-y border-border bg-slate-50 py-14 sm:py-20"><Container><div className="grid gap-4 xl:grid-cols-4"><Reveal><Panel title="Funding ecosystem at a glance" subtitle="Pathways to finance startup development"><div className="space-y-3">{fundingModels.map((model) => { const Icon = model.icon; return <div key={model.title} className="flex gap-3 rounded-lg bg-slate-50 p-2.5"><Icon className="mt-0.5 size-4 shrink-0 text-orange-700" aria-hidden="true" /><div><h3 className="text-[11px] font-bold text-foreground">{model.title}</h3><p className="mt-1 text-[10px] leading-relaxed text-muted-foreground">{model.description}</p></div></div>; })}</div></Panel></Reveal><Reveal delay={0.04}><Panel title="Key ecosystem connections" subtitle="Organizations BSS can help founders engage"><div className="space-y-4">{[["Government & public programs", "Innovation, research and entrepreneurship support"], ["Banks & financial institutions", "Financing, advisory and financial services"], ["Investors & venture capital", "Investment, capital and mentorship pathways"]].map(([title, detail]) => <div key={title} className="rounded-lg border border-border bg-slate-50 p-3"><h3 className="text-[11px] font-bold text-orange-700">{title}</h3><p className="mt-1 text-[10px] leading-relaxed text-muted-foreground">{detail}</p></div>)}</div></Panel></Reveal><Reveal delay={0.08}><Panel title="Startup directory" subtitle="A growing view of venture activity"><p className="text-xs leading-relaxed text-muted-foreground">Explore startups building the future of semiconductor innovation in Bangladesh as they engage with BSS.</p><div className="mt-5 grid grid-cols-2 gap-2">{["Startups", "University spin-offs", "Incubators & accelerators", "Investors"].map((item) => <div key={item} className="rounded-lg border border-border bg-slate-50 p-3 text-center"><p className="font-mono text-lg font-bold text-[#0d213b]">00+</p><p className="mt-1 text-[9px] font-semibold text-muted-foreground">{item}</p></div>)}</div><Link href="/contact" className="mt-5 inline-flex h-9 items-center gap-1.5 rounded-lg bg-orange-500 px-3 text-xs font-semibold text-white hover:bg-orange-400">Explore directory <ArrowRight className="size-3.5" aria-hidden="true" /></Link></Panel></Reveal><Reveal delay={0.12}><Panel title="Opportunity areas" subtitle="Ways to participate in the startup ecosystem"><div className="space-y-2">{["Semiconductor startup challenges", "Innovation and research grants", "Hardware accelerator pathways", "Deep-tech demo and pitch sessions"].map((item) => <div key={item} className="flex items-center gap-2 rounded-lg border border-border bg-slate-50 p-3"><Rocket className="size-4 shrink-0 text-orange-700" aria-hidden="true" /><span className="text-[11px] font-semibold text-foreground">{item}</span></div>)}</div><Link href="/contact" className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-orange-700">Discuss an opportunity <ArrowRight className="size-3.5" aria-hidden="true" /></Link></Panel></Reveal></div><Reveal><div className="mt-4 rounded-[1.25rem] border border-navy-900/10 bg-white p-5"><p className="text-[10px] font-bold tracking-[0.16em] text-orange-700 uppercase">Semiconductor startup areas</p><h2 className="mt-1 text-xl font-extrabold tracking-tight text-foreground">{startupAreas.heading}</h2><div className="mt-4 flex flex-wrap gap-2">{startupAreas.bullets?.map((item) => <span key={item} className="rounded-md border border-orange-200 bg-orange-50 px-2.5 py-1.5 text-[11px] font-semibold text-orange-900">{item}</span>)}</div></div></Reveal></Container></section>

    <section className="bg-white pb-14 pt-2 sm:pb-20"><Container><Reveal><div className="relative isolate overflow-hidden rounded-[1.75rem] bg-[#0d213b] p-7 text-white shadow-[0_28px_80px_rgb(18_42_77_/_0.24)] sm:p-10 lg:p-12"><Image src="/images/slider-5.jpg" alt="" fill sizes="100vw" className="-z-20 object-cover opacity-20" /><div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0d213b] via-[#0d213b]/95 to-[#0d213b]/55" /><div className="relative grid items-end gap-8 lg:grid-cols-[1fr_auto]"><div className="max-w-3xl"><p className="text-xs font-bold tracking-[0.18em] text-orange-300 uppercase">Build Bangladesh&apos;s semiconductor future together</p><h2 className="mt-3 font-display text-3xl font-bold leading-tight tracking-[-0.04em] sm:text-4xl">There is a place for founders, researchers, investors, bankers, policymakers and industry leaders in the entrepreneurship ecosystem.</h2><p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-300">BSS connects ideas, talent, research, industry, investment and public-sector support for technology ventures.</p></div><div className="flex flex-wrap gap-2 lg:max-w-sm lg:justify-end"><Link href="/contact" className="inline-flex h-10 items-center gap-2 rounded-lg bg-orange-500 px-4 text-xs font-semibold text-white hover:bg-orange-400">For founders <ArrowRight className="size-3.5" aria-hidden="true" /></Link><Link href="/contact" className="inline-flex h-10 items-center gap-2 rounded-lg border border-white/25 px-4 text-xs font-semibold text-white hover:border-orange-300 hover:bg-white/5">For investors <ArrowRight className="size-3.5" aria-hidden="true" /></Link><Link href="/contact" className="inline-flex h-10 items-center gap-2 rounded-lg border border-white/25 px-4 text-xs font-semibold text-white hover:border-orange-300 hover:bg-white/5">For industry <ArrowRight className="size-3.5" aria-hidden="true" /></Link></div></div></div></Reveal></Container></section>
  </>;
}
