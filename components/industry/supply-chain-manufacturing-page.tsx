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
  Landmark,
  Layers3,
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
import { ButtonLink } from "@/components/ui/button";
import type { ProgrammePage } from "@/content/schema";
import { cn } from "@/lib/utils";

type IconItem = { title: string; description: string; icon: LucideIcon };
type Segment = { title: string; items: readonly string[]; icon: LucideIcon };

const supplyPath: IconItem[] = [
  { title: "Materials & chemicals", description: "Inputs for devices and production", icon: FlaskConical },
  { title: "Equipment & tooling", description: "Tools, machines and metrology", icon: Building2 },
  { title: "Research & design", description: "Devices, architecture and systems", icon: GraduationCap },
  { title: "EDA & semiconductor IP", description: "Automation, verification and IP", icon: CircuitBoard },
  { title: "Wafer fabrication", description: "Process technology and cleanrooms", icon: Globe },
  { title: "Assembly & packaging", description: "Integration and advanced packaging", icon: PackageCheck },
  { title: "Testing & quality", description: "Reliability, validation and assurance", icon: ShieldCheck },
  { title: "Electronics manufacturing", description: "Systems, PCB, SMT and products", icon: Factory },
  { title: "Distribution & logistics", description: "Trade, delivery and supply", icon: Network },
  { title: "End applications", description: "Products and real-world markets", icon: Cpu },
];

const supplyChainHeroDescription =
  "From semiconductor materials and equipment to design, fabrication, packaging, testing, electronics manufacturing and distribution, BSS works to advance understanding and development of the interconnected ecosystem that enables semiconductor production.";

const supplySegments: Segment[] = [
  { title: "Materials & chemicals", items: ["Silicon wafers", "Specialty chemicals", "Electronic gases", "Photoresists", "Packaging materials", "Cleanroom consumables"], icon: FlaskConical },
  { title: "Equipment & tooling", items: ["Manufacturing equipment", "Metrology equipment", "Testing equipment", "Packaging equipment", "Cleanroom equipment", "Precision tools"], icon: Building2 },
  { title: "Design & EDA", items: ["IC design", "Verification", "EDA tools", "Semiconductor IP", "Design services"], icon: CircuitBoard },
  { title: "Wafer fabrication", items: ["Wafer processing", "Process engineering", "Cleanrooms", "Process control", "Yield management"], icon: Globe },
  { title: "Packaging & testing", items: ["Assembly", "Advanced packaging", "OSAT services", "Reliability testing", "Quality assurance"], icon: PackageCheck },
  { title: "Electronics manufacturing", items: ["PCB & SMT", "System integration", "Consumer electronics", "OEM / ODM", "Consumer & industrial electronics"], icon: Factory },
  { title: "Distribution & logistics", items: ["Component distribution", "International logistics", "Warehousing", "Customs clearance", "Supply-chain management"], icon: Network },
];

const bangladeshPhases = [
  { title: "Current / emerging strengths", items: ["IC design & engineering", "Verification & validation", "EDA & CAD services", "Embedded systems", "R&D & innovation", "Electronics manufacturing"], color: "border-emerald-200 bg-emerald-50 text-emerald-800" },
  { title: "Near-term opportunities", items: ["Semiconductor testing", "Assembly & packaging", "OSAT services", "Advanced packaging", "Design centers", "Testing laboratories"], color: "border-blue-200 bg-blue-50 text-blue-800" },
  { title: "Long-term opportunities", items: ["Specialized manufacturing", "Semiconductor materials", "Equipment ecosystem", "Advanced packaging", "Potential fabrication", "Integrated industrial clusters"], color: "border-violet-200 bg-violet-50 text-violet-800" },
] as const;

const manufacturingOpportunities: IconItem[] = [
  { title: "IC design & engineering centers", description: "Build design houses and engineering capabilities.", icon: CircuitBoard },
  { title: "Testing & validation", description: "Develop test infrastructure and ATE capabilities.", icon: ShieldCheck },
  { title: "Assembly & packaging", description: "Establish packaging facilities and advanced packaging.", icon: PackageCheck },
  { title: "OSAT services", description: "Grow outsourced assembly and test capability.", icon: Cpu },
  { title: "Electronics manufacturing", description: "Strengthen EMS, PCB, SMT and system manufacturing.", icon: Factory },
  { title: "R&D & innovation centers", description: "Invest in labs, research and technology development.", icon: FlaskConical },
  { title: "Materials & components", description: "Develop materials, consumables and components ecosystems.", icon: Layers3 },
  { title: "Equipment & services", description: "Build equipment support, maintenance and engineering services.", icon: Building2 },
];

const manufacturingInfrastructure = ["Cleanrooms", "EDA infrastructure", "Calibration facilities", "Technology parks", "Testing facilities", "Packaging facilities", "R&D centers", "Industrial parks", "Reliable power & utilities", "High-speed connectivity"];
const ecosystemMap = ["Companies", "Manufacturers", "Design houses", "Packaging & testing", "Suppliers", "Universities & labs", "Government", "Investors", "Logistics & services", "Industrial zones"];
const supplierEcosystem = ["Materials suppliers", "Equipment suppliers", "Packaging & assembly suppliers", "Testing & quality suppliers", "Logistics & services", "Engineering & support services"];
const clusters = ["Electronics manufacturing clusters", "Semiconductor design clusters", "Packaging & testing clusters", "R&D & innovation clusters", "Industrial parks & economic zones", "Export processing zones", "Specialized technology zones"];
const finance = ["FDI & global investment", "Domestic investment", "Project finance", "Equipment financing", "Venture capital", "Development finance", "Export & trade finance", "Government incentives", "Corporate investment"];
const policy = ["Semiconductor policy & strategy", "Investment incentives", "Tax & duty benefits", "Import / export facilitation", "IP protection & enforcement", "Public infrastructure support", "Skills development programs", "Ease of doing business"];
const workforce = ["Process & manufacturing engineers", "Packaging & testing engineers", "Equipment engineers", "Materials scientists", "Quality & reliability engineers", "Supply-chain professionals", "Technicians & operators", "Training & certification"];
const quality = ["Quality management systems", "Manufacturing standards", "Testing & reliability standards", "Packaging standards", "International standards (ISO, IEC, JEDEC)", "Product certification", "Traceability & compliance", "Continuous improvement"];
const logistics = ["International freight (air & sea)", "Customs & regulatory compliance", "Warehousing & distribution", "Secure transportation", "Export procedures", "Import of equipment & materials", "Supply-chain visibility", "Risk management"];
const resilience = ["Supply-chain diversification", "Alternative suppliers", "Geopolitical risk management", "Critical materials security", "Strategic inventory", "Business continuity planning", "Regional partnerships", "Resilient & sustainable ecosystem"];

const roadmap = [
  { phase: "Phase I", title: "Capability building", detail: "Short term", items: ["IC design & EDA", "Testing & verification", "Engineering services", "Talent development", "R&D ecosystem", "Electronics manufacturing"], color: "border-emerald-200 bg-emerald-50" },
  { phase: "Phase II", title: "Industrial expansion", detail: "Medium term", items: ["OSAT & packaging", "Advanced testing", "Supplier ecosystem", "Industrial clusters", "Technology parks", "Investment attraction"], color: "border-blue-200 bg-blue-50" },
  { phase: "Phase III", title: "Advanced manufacturing", detail: "Long term", items: ["Advanced packaging", "Materials ecosystem", "Equipment manufacturing", "Specialized manufacturing", "Potential fabrication", "Global integration"], color: "border-violet-200 bg-violet-50" },
] as const;

const stakeholderNodes = [
  { title: "Government & regulators", icon: Landmark }, { title: "Entrepreneurs & startups", icon: Rocket }, { title: "Industry & manufacturers", icon: Factory }, { title: "Workforce & talent", icon: UsersRound }, { title: "Suppliers & service providers", icon: Building2 }, { title: "Research & universities", icon: GraduationCap }, { title: "Financial institutions & investors", icon: BarChart3 }, { title: "Logistics & distribution", icon: Network },
] as const;

const bssSupport: IconItem[] = [
  { title: "Knowledge & intelligence", description: "Research, industry insights, reports and data.", icon: FlaskConical },
  { title: "Industry development", description: "Connect companies, suppliers and manufacturers.", icon: Factory },
  { title: "Workforce development", description: "Training, certification and talent pipeline.", icon: UsersRound },
  { title: "Policy & ecosystem advocacy", description: "Engage with government and international partners.", icon: Landmark },
];

const impact = ["Stronger industry", "Quality standards", "Technology growth", "Export opportunities", "Sustainable development", "Global competitiveness"];

function BulletList({ items, columns = 1, light = false }: { items: readonly string[]; columns?: 1 | 2; light?: boolean }) {
  return <ul className={cn("grid gap-x-4 gap-y-2", columns === 2 && "sm:grid-cols-2")}>{items.map((item) => <li key={item} className={cn("flex items-start gap-2 text-xs leading-relaxed", light ? "text-slate-300" : "text-slate-600")}><span className="mt-[0.42rem] size-1.5 shrink-0 rounded-full bg-orange-500" aria-hidden="true" />{item}</li>)}</ul>;
}

function Panel({ number, title, subtitle, children, className, dark = false }: { number?: number; title: string; subtitle: string; children: React.ReactNode; className?: string; dark?: boolean }) {
  return <article className={cn("relative isolate h-full overflow-hidden rounded-[1.35rem] border p-5 sm:p-6", dark ? "border-white/10 bg-[#0d213b] text-white shadow-[0_18px_50px_rgb(18_42_77_/_0.18)]" : "border-navy-900/10 bg-white text-foreground shadow-[0_10px_35px_rgb(18_42_77_/_0.06)]", className)}><div aria-hidden="true" className={cn("absolute right-0 top-0 size-28 opacity-45 [background-image:linear-gradient(rgb(249_115_22_/_0.12)_1px,transparent_1px),linear-gradient(90deg,rgb(249_115_22_/_0.12)_1px,transparent_1px)] [background-size:1rem_1rem] [mask-image:linear-gradient(225deg,black,transparent_72%)]", dark && "opacity-70")} /><header className="relative flex items-start gap-3">{number ? <span className={cn("flex size-7 shrink-0 items-center justify-center rounded-full font-mono text-[10px] font-bold", dark ? "bg-orange-500 text-white" : "bg-[#0d213b] text-white")}>{number}</span> : null}<div><h2 className={cn("text-base font-extrabold leading-snug tracking-tight sm:text-lg", dark ? "text-white" : "text-foreground")}>{title}</h2><p className={cn("mt-1 text-[11px] font-semibold leading-snug", dark ? "text-orange-200" : "text-orange-700")}>{subtitle}</p></div></header><div className="relative mt-5">{children}</div></article>;
}

function GlobalSupplyMap() {
  const pins = [{ x: 116, y: 88, color: "#2563eb" }, { x: 292, y: 85, color: "#16a34a" }, { x: 356, y: 110, color: "#9333ea" }, { x: 402, y: 82, color: "#f97316" }, { x: 455, y: 110, color: "#eab308" }];
  return <svg viewBox="0 0 520 210" className="w-full" role="img" aria-label="Conceptual map of global semiconductor supply-chain hubs"><path d="M55 76l52-31 46 13 29-17 44 16 25 30 59 3 21 28-32 17-57-5-27 22-49-5-34 15-54-19-17-32-38-15zM312 83l33-23 45 13 32-8 44 24-12 24-32-1-22 23-36-9-27 14-29-21 20-17-17-17zM251 152l32-17 33 16-8 27-39 4-21-15z" fill="#e0f2fe" stroke="#93c5fd" strokeWidth="2" /><g fill="none" stroke="#60a5fa" strokeDasharray="4 6" opacity="0.75"><path d="M116 88C188 55 286 71 356 110" /><path d="M292 85C339 80 375 81 402 82" /><path d="M356 110C395 114 429 113 455 110" /></g>{pins.map((pin, index) => <circle key={index} cx={pin.x} cy={pin.y} r="7" fill={pin.color} stroke="#fff" strokeWidth="3" />)}</svg>;
}

function StakeholderMap() {
  return <div className="relative mx-auto grid max-w-md grid-cols-2 gap-2 rounded-2xl border border-dashed border-orange-300 bg-orange-50/40 p-4 sm:grid-cols-4"><div className="col-span-2 flex flex-col items-center justify-center rounded-full bg-[#0d213b] p-5 text-center text-white shadow-lg sm:col-span-4"><Network className="size-7 text-orange-300" aria-hidden="true" /><span className="mt-2 text-xs font-bold">BSS ecosystem connector</span></div>{stakeholderNodes.map((node) => { const Icon = node.icon; return <div key={node.title} className="flex min-h-20 flex-col items-center justify-center rounded-xl border border-orange-200 bg-white p-2 text-center"><Icon className="size-4 text-orange-700" aria-hidden="true" /><span className="mt-2 text-[9px] font-semibold leading-tight text-foreground">{node.title}</span></div>; })}</div>;
}

export function SupplyChainManufacturingPage({ programme }: { programme: ProgrammePage }) {
  const [manufacturing, supporting] = programme.sections;
  return <>
    <section className="relative isolate overflow-hidden bg-[#0d213b] text-white"><div className="absolute inset-y-0 right-0 w-full lg:w-[62%]"><Image src="/images/slider-1.jpg" alt="Semiconductor chip and circuit technology" fill priority sizes="(min-width: 1024px) 62vw, 100vw" className="object-cover" /><div className="absolute inset-0 bg-[#0d213b]/65 lg:bg-gradient-to-r lg:from-[#0d213b] lg:via-[#0d213b]/35 lg:to-[#0d213b]/10" /></div><div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-[#0d213b] via-[#0d213b]/88 to-[#0d213b]/10" /><Container className="relative py-14 sm:py-20 lg:py-24"><div className="[&_a]:!text-slate-300 [&_a:hover]:!text-white [&_span]:!text-slate-200 [&_svg]:!text-slate-500"><Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Industry & Ecosystem", href: "/industry" }, { label: programme.title }]} /></div><div className="mt-10 w-full max-w-3xl"><p className="text-xs font-bold tracking-[0.18em] text-orange-300 uppercase">Supply chain & manufacturing</p><h1 className="mt-4 max-w-[18ch] font-display text-4xl font-bold leading-[0.98] tracking-[-0.05em] sm:max-w-full sm:text-5xl lg:text-6xl">{programme.title}</h1><p className="mt-5 max-w-[28ch] text-lg font-semibold leading-relaxed text-orange-200 sm:max-w-2xl sm:text-xl">Building the industrial foundations of Bangladesh&apos;s semiconductor future</p><p className="mt-3 max-w-[40ch] text-sm leading-relaxed text-slate-100 sm:max-w-2xl sm:text-base">{supplyChainHeroDescription}</p><div className="mt-8 flex flex-wrap gap-3"><ButtonLink href="#supply-chain" className="h-11 rounded-lg px-5 text-sm font-semibold">Explore the supply chain <ArrowRight className="size-4" aria-hidden="true" /></ButtonLink><ButtonLink href="#manufacturing-opportunities" variant="outline" className="h-11 rounded-lg border-white/30 bg-transparent px-5 text-sm font-semibold text-white hover:border-orange-300 hover:bg-white/5">Bangladesh manufacturing opportunities <ArrowRight className="size-4" aria-hidden="true" /></ButtonLink></div></div></Container></section>

    <section id="supply-chain" className="scroll-mt-28 bg-white py-10 sm:py-14"><Container><div className="grid gap-4 xl:grid-cols-[1.7fr_0.8fr]"><Reveal><Panel number={1} title="Semiconductor supply chain: the complete pathway" subtitle="From inputs to end applications"><div className="grid grid-cols-2 gap-2 sm:grid-cols-5">{supplyPath.map((stage, index) => { const Icon = stage.icon; return <div key={stage.title} className="relative flex min-h-28 flex-col items-center justify-center rounded-lg border border-border bg-slate-50 p-2 text-center"><span className="font-mono text-[9px] font-bold text-orange-700">{String(index + 1).padStart(2, "0")}</span><Icon className="mt-1 size-5 text-orange-700" aria-hidden="true" /><span className="mt-2 text-[10px] font-bold leading-tight text-foreground">{stage.title}</span></div>; })}</div></Panel></Reveal><Reveal delay={0.05}><Panel number={2} title="Global supply chain overview" subtitle="Specialized hubs around the world"><GlobalSupplyMap /><div className="mt-4 grid grid-cols-2 gap-2">{[["Design hubs", "bg-blue-600"], ["Foundry hubs", "bg-green-600"], ["Packaging hubs", "bg-violet-600"], ["Materials hubs", "bg-orange-500"], ["Equipment hubs", "bg-yellow-500"]].map(([item, color]) => <div key={item} className="flex items-center gap-2 text-[10px] font-semibold text-slate-600"><span className={cn("size-2 rounded-full", color)} />{item}</div>)}</div><p className="mt-4 text-xs leading-relaxed text-muted-foreground">The semiconductor industry is global and interconnected. Different stages of the value chain are distributed across specialized ecosystems.</p></Panel></Reveal></div></Container></section>

    <section className="border-y border-border bg-slate-50 py-14 sm:py-20"><Container><Reveal><div className="text-center"><p className="text-xs font-bold tracking-[0.18em] text-orange-700 uppercase">Industry systems</p><h2 className="mt-2 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">Supply chain segments</h2></div></Reveal><div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7">{supplySegments.map((segment, index) => { const Icon = segment.icon; return <Reveal key={segment.title} delay={(index % 4) * 0.04}><article className="h-full rounded-2xl border border-navy-900/10 bg-white p-4 shadow-[0_10px_30px_rgb(18_42_77_/_0.05)]"><Icon className="size-6 text-orange-700" aria-hidden="true" /><h3 className="mt-3 text-sm font-extrabold leading-snug text-foreground">{segment.title}</h3><div className="mt-4"><BulletList items={segment.items} /></div></article></Reveal>; })}</div></Container></section>

    <section id="manufacturing-opportunities" className="scroll-mt-28 bg-white py-14 sm:py-20"><Container><div className="grid gap-4 xl:grid-cols-[1.2fr_1.8fr]"><Reveal><Panel number={4} title="Bangladesh in the global semiconductor supply chain" subtitle="A phased, strategic approach to capability"><p className="text-sm leading-relaxed text-muted-foreground">Bangladesh has opportunities to build a competitive position in selected stages of the value chain through a phased strategy that strengthens capability, partnership and industrial foundations.</p><div className="mt-5 grid gap-3">{bangladeshPhases.map((phase) => <div key={phase.title} className={cn("rounded-xl border p-4", phase.color)}><h3 className="text-xs font-extrabold">{phase.title}</h3><div className="mt-3"><BulletList items={phase.items} columns={2} /></div></div>)}</div></Panel></Reveal><Reveal delay={0.06}><Panel number={5} title="Bangladesh manufacturing opportunities" subtitle="Where industrial capability can be developed"><div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">{manufacturingOpportunities.map((opportunity) => { const Icon = opportunity.icon; return <article key={opportunity.title} className="rounded-xl border border-border bg-slate-50 p-4"><Icon className="size-5 text-orange-700" aria-hidden="true" /><h3 className="mt-3 text-xs font-extrabold leading-snug text-foreground">{opportunity.title}</h3><p className="mt-2 text-[10px] leading-relaxed text-muted-foreground">{opportunity.description}</p></article>; })}</div></Panel></Reveal></div><Reveal><div className="mt-4 rounded-[1.25rem] border border-orange-200/70 bg-orange-50/60 p-5"><p className="text-[10px] font-bold tracking-[0.16em] text-orange-700 uppercase">Existing BSS scope</p><h2 className="mt-1 text-xl font-extrabold tracking-tight text-foreground">{manufacturing.heading}</h2><div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">{manufacturing.bullets?.map((item) => <div key={item} className="rounded-lg bg-white px-3 py-2.5 text-xs font-semibold text-foreground shadow-sm">{item}</div>)}</div></div></Reveal></Container></section>

    <section className="border-y border-border bg-slate-50 py-14 sm:py-20"><Container><div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5"><Reveal><Panel number={6} title="Semiconductor manufacturing infrastructure" subtitle="Physical and digital systems for production"><BulletList items={manufacturingInfrastructure} columns={2} /></Panel></Reveal><Reveal delay={0.03}><Panel number={7} title="Bangladesh ecosystem map" subtitle="Organizations and stakeholders across the country"><div className="grid grid-cols-2 gap-2">{ecosystemMap.map((item) => <div key={item} className="flex items-center gap-2 rounded-lg border border-border bg-slate-50 p-2"><Network className="size-3.5 shrink-0 text-orange-700" aria-hidden="true" /><span className="text-[10px] font-semibold text-foreground">{item}</span></div>)}</div><Link href="/industry/ecosystem-development" className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-orange-700">Explore ecosystem development <ArrowRight className="size-3.5" aria-hidden="true" /></Link></Panel></Reveal><Reveal delay={0.06}><Panel number={8} title="Supplier ecosystem" subtitle="Inputs, services and industrial support"><BulletList items={supplierEcosystem} /></Panel></Reveal><Reveal delay={0.09}><Panel number={9} title="Industrial clusters & zones" subtitle="Places for specialized capability"><BulletList items={clusters} /><Link href="/industry/investment-and-business-development" className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-orange-700">Explore investment pathways <ArrowRight className="size-3.5" aria-hidden="true" /></Link></Panel></Reveal><Reveal delay={0.12}><Panel number={10} title="Supply chain finance & investment" subtitle="Capital for the industrial ecosystem"><BulletList items={finance} /></Panel></Reveal></div></Container></section>

    <section className="bg-white py-14 sm:py-20"><Container><div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5"><Reveal><Panel number={11} title="Government & policy support" subtitle="Conditions for industrial development"><BulletList items={policy} /></Panel></Reveal><Reveal delay={0.03}><Panel number={12} title="Workforce & industrial capability" subtitle="People behind production"><BulletList items={workforce} /><p className="mt-5 rounded-lg bg-orange-50 px-3 py-2 text-[10px] font-semibold text-orange-900">Developing the right talent for the industry.</p></Panel></Reveal><Reveal delay={0.06}><Panel number={13} title="Quality, standards & certification" subtitle="Trust, reliability and market access"><BulletList items={quality} /></Panel></Reveal><Reveal delay={0.09}><Panel number={14} title="Logistics & trade" subtitle="Moving materials, equipment and products"><BulletList items={logistics} /></Panel></Reveal><Reveal delay={0.12}><Panel number={15} title="Supply chain resilience" subtitle="Building a durable industrial ecosystem"><BulletList items={resilience} /></Panel></Reveal></div><Reveal><div className="mt-4 rounded-[1.25rem] border border-navy-900/10 bg-white p-5"><p className="text-[10px] font-bold tracking-[0.16em] text-orange-700 uppercase">Supporting the ecosystem</p><h2 className="mt-1 text-xl font-extrabold tracking-tight text-foreground">{supporting.heading}</h2><div className="mt-4 flex flex-wrap gap-2">{supporting.bullets?.map((item) => <span key={item} className="rounded-md border border-orange-200 bg-orange-50 px-2.5 py-1.5 text-[11px] font-semibold text-orange-900">{item}</span>)}</div></div></Reveal></Container></section>

    <section className="border-y border-border bg-slate-50 py-14 sm:py-20"><Container><div className="grid gap-4 xl:grid-cols-[1.4fr_1fr_1fr_0.85fr]"><Reveal><Panel number={16} title="Bangladesh: strategic roadmap" subtitle="A phased route to industrial capability"><div className="grid gap-3 lg:grid-cols-3">{roadmap.map((phase, index) => <div key={phase.phase} className={cn("relative rounded-xl border p-4", phase.color)}>{index < roadmap.length - 1 ? <ArrowRight className="absolute -right-5 top-1/2 z-10 hidden size-5 -translate-y-1/2 text-orange-600 lg:block" aria-hidden="true" /> : null}<p className="font-mono text-[10px] font-bold text-orange-700">{phase.phase}</p><h3 className="mt-1 text-sm font-extrabold text-foreground">{phase.title}</h3><p className="mt-1 text-[10px] font-semibold text-muted-foreground">{phase.detail}</p><div className="mt-4"><BulletList items={phase.items} /></div></div>)}</div></Panel></Reveal><Reveal delay={0.04}><Panel number={17} title="Ecosystem stakeholders" subtitle="BSS connects the supply-chain community"><StakeholderMap /></Panel></Reveal><Reveal delay={0.08}><Panel number={18} title="How BSS supports the ecosystem" subtitle="Knowledge, connection and advocacy"><div className="grid gap-2">{bssSupport.map((support) => { const Icon = support.icon; return <div key={support.title} className="rounded-lg border border-border bg-slate-50 p-3"><Icon className="size-4 text-orange-700" aria-hidden="true" /><h3 className="mt-2 text-[11px] font-bold text-foreground">{support.title}</h3><p className="mt-1 text-[10px] leading-relaxed text-muted-foreground">{support.description}</p></div>; })}</div></Panel></Reveal><Reveal delay={0.12}><Panel number={19} title="Our vision" subtitle="A resilient supply chain for Bangladesh" className="bg-[#0d213b] text-white"><p className="font-display text-2xl font-bold leading-tight tracking-tight text-white">Building a resilient, competitive and globally connected semiconductor supply chain and manufacturing ecosystem for Bangladesh.</p><Globe className="mt-8 size-14 text-orange-300" aria-hidden="true" /></Panel></Reveal></div></Container></section>

    <section className="bg-white pb-14 pt-2 sm:pb-20"><Container><Reveal><div className="relative isolate overflow-hidden rounded-[1.75rem] bg-[#0d213b] p-7 text-white shadow-[0_28px_80px_rgb(18_42_77_/_0.24)] sm:p-10 lg:p-12"><Image src="/images/slider-1.jpg" alt="" fill sizes="100vw" className="-z-20 object-cover opacity-20" /><div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0d213b] via-[#0d213b]/95 to-[#0d213b]/55" /><div className="relative grid items-end gap-8 lg:grid-cols-[1fr_auto]"><div className="max-w-3xl"><p className="text-xs font-bold tracking-[0.18em] text-orange-300 uppercase">Let&apos;s build Bangladesh&apos;s semiconductor future together</p><h2 className="mt-3 font-display text-3xl font-bold leading-tight tracking-[-0.04em] sm:text-4xl">Strong supply chains, advanced manufacturing and strategic partnerships will power Bangladesh&apos;s position in the global semiconductor industry.</h2><div className="mt-5 grid grid-cols-2 gap-2 text-xs text-slate-300 sm:grid-cols-3">{impact.map((item) => <span key={item} className="flex items-center gap-2"><span className="size-1.5 rounded-full bg-orange-400" />{item}</span>)}</div></div><div className="flex flex-wrap gap-2 lg:max-w-sm lg:justify-end"><ButtonLink href="/contact" className="h-10 rounded-lg px-4 text-xs font-semibold">Partner with BSS <ArrowRight className="size-3.5" aria-hidden="true" /></ButtonLink><ButtonLink href="/industry/investment-and-business-development" variant="outline" className="h-10 rounded-lg border-white/25 bg-transparent px-4 text-xs font-semibold text-white hover:border-orange-300 hover:bg-white/5">Explore opportunities <ArrowRight className="size-3.5" aria-hidden="true" /></ButtonLink><ButtonLink href="/contact" variant="outline" className="h-10 rounded-lg border-white/25 bg-transparent px-4 text-xs font-semibold text-white hover:border-orange-300 hover:bg-white/5">Contact us <ArrowRight className="size-3.5" aria-hidden="true" /></ButtonLink></div></div></div></Reveal></Container></section>
  </>;
}
