import Image from "next/image";
import Link from "next/link";
import type { Route } from "next";
import {
  ArrowRight,
  BarChart3,
  Building2,
  CalendarDays,
  CircuitBoard,
  Cpu,
  Factory,
  FlaskConical,
  Globe,
  GraduationCap,
  Handshake,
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
import { getArticlesByCategory } from "@/content/articles";
import type { Article, ProgrammePage } from "@/content/schema";
import { formatDate } from "@/lib/format";
import { cn } from "@/lib/utils";

type IconItem = {
  title: string;
  description: string;
  icon: LucideIcon;
};

type IndustryCard = {
  title: string;
  items: readonly string[];
  icon: LucideIcon;
};

const valueChain: IconItem[] = [
  { title: "Research & materials", description: "Science, devices and materials", icon: FlaskConical },
  { title: "Chip design", description: "Architecture and integrated circuits", icon: CircuitBoard },
  { title: "EDA & semiconductor IP", description: "Tools, verification and reusable IP", icon: Cpu },
  { title: "Wafer fabrication", description: "Process technology and cleanrooms", icon: Factory },
  { title: "Assembly, packaging & testing", description: "Reliability and product quality", icon: PackageCheck },
  { title: "Electronic systems & applications", description: "Products, systems and end markets", icon: Layers3 },
];

const industryTracks: IndustryCard[] = [
  {
    title: "Semiconductor R&D",
    items: ["Materials", "Devices", "Microelectronics", "Advanced architectures", "Process technologies"],
    icon: FlaskConical,
  },
  {
    title: "IC & chip design",
    items: ["Digital design", "Analog / mixed-signal", "SoC / ASIC / FPGA", "Embedded systems", "System architecture"],
    icon: CircuitBoard,
  },
  {
    title: "EDA & semiconductor IP",
    items: ["EDA tools", "Verification", "Design automation", "IP cores", "Design libraries"],
    icon: Cpu,
  },
  {
    title: "Wafer fabrication",
    items: ["Semiconductor fabs", "Process technology", "Cleanroom infrastructure", "Process engineering", "Yield & reliability"],
    icon: Factory,
  },
  {
    title: "Packaging & testing",
    items: ["Assembly", "Advanced packaging", "OSAT", "Reliability", "Testing & quality"],
    icon: PackageCheck,
  },
  {
    title: "Materials & equipment",
    items: ["Silicon wafers", "Chemicals & gases", "Manufacturing equipment", "Cleanroom systems", "Tools & components"],
    icon: Building2,
  },
];

const emergingTechnologies: IconItem[] = [
  { title: "AI accelerators", description: "", icon: Cpu },
  { title: "Advanced process nodes", description: "", icon: CircuitBoard },
  { title: "Chiplets", description: "", icon: Layers3 },
  { title: "3D ICs", description: "", icon: PackageCheck },
  { title: "Advanced packaging", description: "", icon: Factory },
  { title: "RISC-V", description: "", icon: Cpu },
  { title: "Silicon photonics", description: "", icon: Network },
  { title: "Power semiconductors", description: "", icon: BarChart3 },
  { title: "MEMS", description: "", icon: CircuitBoard },
  { title: "Quantum semiconductors", description: "", icon: FlaskConical },
  { title: "Compound semiconductors", description: "", icon: Layers3 },
];

const applications: IconItem[] = [
  { title: "Artificial intelligence", description: "", icon: Cpu },
  { title: "Telecommunications", description: "5G / 6G", icon: Network },
  { title: "Automotive", description: "EV and mobility", icon: CircuitBoard },
  { title: "Consumer electronics", description: "", icon: Layers3 },
  { title: "Healthcare", description: "Medical devices", icon: ShieldCheck },
  { title: "Industrial automation", description: "", icon: Factory },
  { title: "IoT & smart devices", description: "", icon: Network },
  { title: "Data centers", description: "Cloud infrastructure", icon: Building2 },
  { title: "Aerospace & defense", description: "", icon: Globe },
  { title: "Energy", description: "Smart grid", icon: BarChart3 },
  { title: "Robotics", description: "", icon: Cpu },
  { title: "Smart infrastructure", description: "Smart cities", icon: Landmark },
];

const globalNodes = [
  ["United States", "Design, EDA & IP"],
  ["Taiwan", "Advanced foundries"],
  ["South Korea", "Memory & manufacturing"],
  ["Japan", "Materials & equipment"],
  ["China", "Manufacturing & supply chain"],
  ["Netherlands", "Semiconductor equipment"],
] as const;

const bangladeshCapabilities: IconItem[] = [
  { title: "IC design", description: "Design and engineering capability", icon: CircuitBoard },
  { title: "VLSI & embedded systems", description: "Architecture, verification and integration", icon: Cpu },
  { title: "EDA & verification", description: "Design automation and validation", icon: Network },
  { title: "Packaging & testing", description: "Assembly, reliability and quality", icon: PackageCheck },
  { title: "Electronics manufacturing", description: "Systems, components and applications", icon: Factory },
  { title: "R&D & innovation", description: "Research, materials and devices", icon: FlaskConical },
  { title: "Workforce & talent", description: "Engineers, researchers and professionals", icon: UsersRound },
  { title: "Supply-chain materials", description: "Equipment, suppliers and logistics", icon: Layers3 },
];

const ecosystemMap: IconItem[] = [
  { title: "Industry", description: "Companies and manufacturers", icon: Factory },
  { title: "Universities", description: "Education and research", icon: GraduationCap },
  { title: "Research labs", description: "R&D and innovation", icon: FlaskConical },
  { title: "Startups", description: "Technology ventures", icon: Rocket },
  { title: "Government", description: "Policy and facilitation", icon: Landmark },
  { title: "Suppliers", description: "Materials and equipment", icon: Building2 },
  { title: "Investors", description: "Capital and growth", icon: BarChart3 },
  { title: "Professionals", description: "Skills and expertise", icon: UsersRound },
];

const infrastructure = ["Design centers & labs", "Cleanrooms", "Testing facilities", "Packaging facilities", "EDA infrastructure", "Technology parks", "Industry clusters"];
const workforce = ["Chip designers", "VLSI engineers", "Verification engineers", "Process engineers", "Test engineers", "Materials scientists", "Researchers & innovators"];
const challenges = ["High capital requirements", "Technology access", "Talent shortages", "Supply-chain dependency", "Advanced equipment needs", "IP and technology barriers", "R&D infrastructure"];
const opportunities = ["IC design & verification", "Advanced packaging", "Semiconductor testing", "Electronics manufacturing", "R&D & innovation", "Global partnerships", "Workforce development"];
const intelligence = ["Market intelligence", "Technology trends", "Industry reports", "Investment intelligence", "Supply-chain intelligence", "Policy & regulatory", "Workforce intelligence"];

const roles = [
  { title: "Research", description: "Advancing semiconductor knowledge through research, innovation and technology development.", icon: FlaskConical },
  { title: "Talent", description: "Developing skilled professionals and nurturing the next generation of semiconductor leaders.", icon: UsersRound },
  { title: "Industry", description: "Connecting companies, researchers, universities and experts to strengthen industry collaboration.", icon: Factory },
  { title: "Policy & ecosystem", description: "Supporting policy, infrastructure and cooperation to strengthen long-term industry growth.", icon: Landmark },
] as const;

const updateImages = ["/images/slider-1.jpg", "/images/slider-6.jpg", "/images/slider-4.jpg", "/images/slider-5.jpg"] as const;

function BulletList({ items, columns = 1, light = false }: { items: readonly string[]; columns?: 1 | 2; light?: boolean }) {
  return (
    <ul className={cn("grid gap-x-5 gap-y-2", columns === 2 && "sm:grid-cols-2")}>
      {items.map((item) => (
        <li key={item} className={cn("flex items-start gap-2 text-xs leading-relaxed", light ? "text-slate-300" : "text-slate-600")}>
          <span className="mt-[0.42rem] size-1.5 shrink-0 rounded-full bg-orange-500" aria-hidden="true" />
          {item}
        </li>
      ))}
    </ul>
  );
}

function AtlasPanel({
  title,
  subtitle,
  children,
  className,
  dark = false,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
  className?: string;
  dark?: boolean;
}) {
  return (
    <article className={cn("relative isolate h-full overflow-hidden rounded-[1.35rem] border p-5 sm:p-6", dark ? "border-white/10 bg-[#0d213b] text-white shadow-[0_18px_50px_rgb(18_42_77_/_0.18)]" : "border-navy-900/10 bg-white text-foreground shadow-[0_10px_35px_rgb(18_42_77_/_0.06)]", className)}>
      <div aria-hidden="true" className={cn("absolute right-0 top-0 size-28 opacity-45 [background-image:linear-gradient(rgb(249_115_22_/_0.12)_1px,transparent_1px),linear-gradient(90deg,rgb(249_115_22_/_0.12)_1px,transparent_1px)] [background-size:1rem_1rem] [mask-image:linear-gradient(225deg,black,transparent_72%)]", dark && "opacity-70")} />
      <header className="relative">
        <h2 className={cn("text-base font-extrabold leading-snug tracking-tight sm:text-lg", dark ? "text-white" : "text-foreground")}>{title}</h2>
        <p className={cn("mt-1 text-[11px] font-semibold leading-snug", dark ? "text-orange-200" : "text-orange-700")}>{subtitle}</p>
      </header>
      <div className="relative mt-5">{children}</div>
    </article>
  );
}

function IndustryTrackCard({ track }: { track: IndustryCard }) {
  const Icon = track.icon;
  return (
    <article className="group flex h-full flex-col rounded-2xl border border-navy-900/10 bg-white p-5 shadow-[0_10px_30px_rgb(18_42_77_/_0.05)] transition-all hover:-translate-y-1 hover:border-orange-300 hover:shadow-[0_18px_40px_rgb(249_115_22_/_0.1)]">
      <span className="flex size-12 items-center justify-center rounded-xl bg-orange-50 text-orange-700 transition-colors group-hover:bg-orange-500 group-hover:text-white"><Icon className="size-6" aria-hidden="true" /></span>
      <h3 className="mt-5 text-base font-extrabold leading-snug text-foreground">{track.title}</h3>
      <ul className="mt-4 flex-1 space-y-2">
        {track.items.map((item) => <li key={item} className="flex items-start gap-2 text-xs leading-relaxed text-slate-600"><span className="mt-[0.42rem] size-1.5 shrink-0 rounded-full bg-orange-500" aria-hidden="true" />{item}</li>)}
      </ul>
    </article>
  );
}

function WorldNetworkVisual() {
  return (
    <svg viewBox="0 0 620 280" className="w-full" role="img" aria-label="Conceptual map of global semiconductor industry connections">
      <defs>
        <linearGradient id="world-fill" x1="0" x2="1">
          <stop offset="0" stopColor="#dbeafe" />
          <stop offset="1" stopColor="#eff6ff" />
        </linearGradient>
      </defs>
      <path d="M82 93l38-26 41 7 28-19 47 14 15 25 39 6 18 28-18 15-43-4-24 25-36-4-28 18-44-17-16-27-36-11 19-30zm315 24 31-18 41 12 28-9 41 25-14 22-28-3-17 25-34-8-27 16-25-25 18-16-18-18zM286 190l25-12 27 17-9 21-34 1-16-12 7-15z" fill="url(#world-fill)" stroke="#bfdbfe" strokeWidth="2" />
      <g fill="none" stroke="#60a5fa" strokeWidth="1.5" strokeDasharray="4 6" opacity="0.7">
        <path d="M146 101C250 74 327 96 438 117" />
        <path d="M188 94C264 141 357 133 437 119" />
        <path d="M438 119C479 113 505 122 526 139" />
        <path d="M146 101C230 166 346 172 438 119" />
      </g>
      <g fill="#f97316" stroke="#fff" strokeWidth="3">
        <circle cx="146" cy="101" r="7" /><circle cx="188" cy="94" r="7" /><circle cx="438" cy="119" r="7" /><circle cx="477" cy="143" r="7" /><circle cx="526" cy="139" r="7" /><circle cx="347" cy="154" r="7" />
      </g>
      <g fill="#0d213b" fontSize="11" fontWeight="700">
        <text x="130" y="82">United States</text><text x="171" y="75">Taiwan</text><text x="422" y="101">Japan</text><text x="463" y="164">South Korea</text><text x="505" y="160">China</text><text x="321" y="181">Europe</text>
      </g>
    </svg>
  );
}

function UpdateCard({ article, image }: { article: Article; image: string }) {
  return (
    <Link href={`/news/${article.slug}` as Route} className="group flex h-full flex-col overflow-hidden rounded-2xl border border-navy-900/10 bg-white shadow-[0_10px_30px_rgb(18_42_77_/_0.05)] transition-all hover:-translate-y-1 hover:border-orange-300 hover:shadow-[0_18px_40px_rgb(249_115_22_/_0.1)]">
      <div className="relative h-40 overflow-hidden bg-slate-200">
        <Image src={image} alt="" fill sizes="(min-width: 1280px) 25vw, (min-width: 768px) 50vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
        <span className="absolute left-3 top-3 rounded-md bg-[#0d213b]/85 px-2 py-1 text-[9px] font-bold tracking-wide text-white uppercase">{article.kicker}</span>
      </div>
      <div className="flex flex-1 flex-col p-4">
        <h3 className="text-sm font-extrabold leading-snug text-foreground group-hover:text-orange-700">{article.title}</h3>
        <p className="mt-2 line-clamp-3 flex-1 text-xs leading-relaxed text-muted-foreground">{article.excerpt}</p>
        <span className="mt-4 inline-flex items-center gap-1.5 border-t border-border pt-3 text-[10px] font-semibold text-slate-500"><CalendarDays className="size-3" aria-hidden="true" />{formatDate(article.date)}<ArrowRight className="ml-auto size-3.5 text-orange-700" aria-hidden="true" /></span>
      </div>
    </Link>
  );
}

export function SemiconductorIndustryPage({ programme }: { programme: ProgrammePage }) {
  const [research, design, manufacturing] = programme.sections;
  const industryScope = [
    "Semiconductor research",
    "IC design and semiconductor IP",
    "EDA and design technologies",
    "Manufacturing and packaging",
    "Materials and equipment",
    "Startups and technology ventures",
    "Workforce and capability development",
  ];
  const scopeDetails = [research, design, manufacturing];
  const metrics = [
    { value: valueChain.length, label: "Value-chain stages", icon: CircuitBoard },
    { value: industryTracks.length, label: "Core capability tracks", icon: Factory },
    { value: emergingTechnologies.length, label: "Emerging technologies", icon: Cpu },
    { value: applications.length, label: "Application sectors", icon: Layers3 },
    { value: roles.length, label: "BSS advancing roles", icon: Handshake },
  ];
  const latestArticles = [
    getArticlesByCategory("industry")[0],
    getArticlesByCategory("global")[0],
    getArticlesByCategory("research")[0],
    getArticlesByCategory("publication")[0],
  ].filter((article): article is Article => Boolean(article));

  return (
    <>
      <section className="relative isolate overflow-hidden bg-[#0d213b] text-white">
        <div className="absolute inset-y-0 right-0 w-full lg:w-[62%]">
          <Image src="/images/slider-1.jpg" alt="Semiconductor chip and circuit technology" fill priority sizes="(min-width: 1024px) 62vw, 100vw" className="object-cover" />
          <div className="absolute inset-0 bg-[#0d213b]/62 lg:bg-gradient-to-r lg:from-[#0d213b] lg:via-[#0d213b]/35 lg:to-[#0d213b]/10" />
        </div>
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-[#0d213b] via-[#0d213b]/82 to-[#0d213b]/10" />
        <div aria-hidden="true" className="absolute inset-0 opacity-30 [background-image:linear-gradient(rgb(255_255_255_/_0.06)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255_/_0.06)_1px,transparent_1px)] [background-size:2.5rem_2.5rem] [mask-image:linear-gradient(90deg,black,transparent_78%)]" />
        <Container className="relative py-14 sm:py-20 lg:py-24">
          <div className="[&_a]:!text-slate-300 [&_a:hover]:!text-white [&_span]:!text-slate-200 [&_svg]:!text-slate-500">
            <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Industry & Ecosystem", href: "/industry" }, { label: programme.title }]} />
          </div>
          <div className="mt-10 w-full min-w-0 max-w-3xl">
            <p className="text-xs font-bold tracking-[0.18em] text-orange-300 uppercase">Industry & ecosystem</p>
            <h1 className="mt-4 w-full max-w-[18ch] whitespace-normal break-words font-display text-3xl font-bold leading-[0.98] tracking-[-0.05em] text-balance sm:max-w-full sm:text-5xl lg:text-6xl">{programme.title}</h1>
            <p className="mt-5 max-w-[25ch] whitespace-normal break-words text-lg font-semibold leading-relaxed text-orange-200 sm:max-w-2xl sm:text-xl">Powering the technologies, shaping the future.</p>
            <p className="mt-3 max-w-[27ch] whitespace-normal break-words text-base font-semibold leading-relaxed text-slate-100 sm:max-w-2xl">{programme.tagline}</p>
            <p className="mt-4 max-w-[40ch] whitespace-normal break-words text-sm leading-relaxed text-slate-200 sm:max-w-2xl sm:text-base">{programme.description}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#value-chain" className="inline-flex h-11 items-center gap-2 rounded-lg bg-orange-500 px-5 text-sm font-semibold text-white transition-colors hover:bg-orange-400 focus-visible:ring-2 focus-visible:ring-white">Explore the value chain <ArrowRight className="size-4" aria-hidden="true" /></a>
              <a href="#bangladesh-industry" className="inline-flex h-11 items-center gap-2 rounded-lg border border-white/30 px-5 text-sm font-semibold text-white transition-colors hover:border-orange-300 hover:bg-white/5 focus-visible:ring-2 focus-visible:ring-white">Bangladesh semiconductor ecosystem <ArrowRight className="size-4" aria-hidden="true" /></a>
            </div>
          </div>
        </Container>
      </section>

      <section className="relative z-10 -mt-5 pb-4 sm:-mt-8 sm:pb-7">
        <Container>
          <div className="grid overflow-hidden rounded-2xl border border-navy-900/10 bg-white shadow-[0_18px_45px_rgb(18_42_77_/_0.14)] sm:grid-cols-2 lg:grid-cols-5">
            {metrics.map((metric, index) => {
              const Icon = metric.icon;
              return <div key={metric.label} className={cn("flex items-center gap-3 border-navy-900/10 p-4 sm:p-5 lg:border-l lg:first:border-l-0", index > 0 && "sm:border-l", index > 1 && "lg:border-l")}><Icon className="size-8 shrink-0 text-orange-700" aria-hidden="true" /><div><p className="font-display text-2xl font-bold leading-none text-[#0d213b] sm:text-3xl">{metric.value}</p><p className="mt-1 text-[10px] font-semibold leading-snug text-slate-600">{metric.label}</p></div></div>;
            })}
          </div>
        </Container>
      </section>

      <section className="bg-white pb-14 pt-8 sm:pb-20 sm:pt-12">
        <Container>
          <Reveal>
            <div className="grid gap-4 rounded-[1.35rem] border border-orange-200/70 bg-orange-50/60 p-5 lg:grid-cols-[15rem_1fr] lg:items-center">
              <div><p className="text-[10px] font-bold tracking-[0.16em] text-orange-700 uppercase">BSS industry lens</p><h2 className="mt-1 text-xl font-extrabold tracking-tight text-foreground">A complete view of the semiconductor industry</h2></div>
              <div>
                <div className="flex flex-wrap gap-2">{industryScope.map((item) => <span key={item} className="rounded-md border border-orange-200 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-orange-900">{item}</span>)}</div>
                <div className="mt-4 grid gap-2 sm:grid-cols-3">{scopeDetails.map((section) => <div key={section.heading} className="rounded-lg bg-white/70 px-3 py-2"><p className="text-[10px] font-bold text-foreground">{section.heading}</p>{section.paragraphs?.map((paragraph) => <p key={paragraph} className="mt-1 text-[10px] leading-relaxed text-muted-foreground">{paragraph}</p>)}</div>)}</div>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      <section id="value-chain" className="scroll-mt-28 border-y border-border bg-white py-14 sm:py-20">
        <Container>
          <Reveal>
            <div className="text-center"><p className="text-xs font-bold tracking-[0.18em] text-orange-700 uppercase">The connected value chain</p><h2 className="mt-2 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">The semiconductor value chain</h2><p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">From research to real-world applications, a complex, global and interconnected ecosystem.</p></div>
          </Reveal>
          <div className="relative mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
            <div aria-hidden="true" className="absolute left-[8%] right-[8%] top-9 hidden h-px bg-gradient-to-r from-orange-200 via-orange-500 to-orange-200 lg:block" />
            {valueChain.map((stage, index) => { const Icon = stage.icon; return <Reveal key={stage.title} delay={index * 0.04}><article className="relative h-full rounded-2xl border border-navy-900/10 bg-white p-4 text-center lg:border-transparent lg:shadow-none"><span className="relative z-10 mx-auto flex size-16 items-center justify-center rounded-full border border-orange-200 bg-orange-50 text-orange-700 shadow-[0_0_0_7px_white]"><Icon className="size-7" aria-hidden="true" /></span><span className="mt-3 block font-mono text-[10px] font-bold text-orange-700">0{index + 1}</span><h3 className="mt-1 text-sm font-extrabold leading-snug text-foreground">{stage.title}</h3><p className="mt-2 text-[10px] leading-relaxed text-muted-foreground">{stage.description}</p></article></Reveal>; })}
          </div>
          <Reveal><div className="mt-8 text-center"><a href="#industry-tracks" className="inline-flex items-center gap-1.5 text-xs font-bold text-orange-700">Explore the full value chain <ArrowRight className="size-3.5" aria-hidden="true" /></a></div></Reveal>
        </Container>
      </section>

      <section id="industry-tracks" className="scroll-mt-28 bg-slate-50 py-14 sm:py-20">
        <Container>
          <Reveal><div className="text-center"><p className="text-xs font-bold tracking-[0.18em] text-orange-700 uppercase">Core capabilities</p><h2 className="mt-2 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">Explore the semiconductor industry</h2></div></Reveal>
          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{industryTracks.map((track, index) => <Reveal key={track.title} delay={(index % 3) * 0.04}><IndustryTrackCard track={track} /></Reveal>)}</div>
        </Container>
      </section>

      <section className="border-b border-border bg-white py-14 sm:py-20">
        <Container>
          <Reveal><div className="text-center"><p className="text-xs font-bold tracking-[0.18em] text-orange-700 uppercase">Where the industry is moving</p><h2 className="mt-2 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">Emerging semiconductor technologies</h2></div></Reveal>
          <div className="mt-8 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-6 xl:grid-cols-11">{emergingTechnologies.map((technology, index) => { const Icon = technology.icon; return <Reveal key={technology.title} delay={(index % 6) * 0.03}><article className="group flex min-h-28 flex-col items-center justify-center rounded-xl border border-navy-900/10 bg-white p-3 text-center shadow-[0_7px_20px_rgb(18_42_77_/_0.04)] transition-colors hover:border-orange-300 hover:bg-orange-50"><Icon className="size-6 text-orange-700" aria-hidden="true" /><h3 className="mt-3 text-[10px] font-bold leading-tight text-foreground">{technology.title}</h3></article></Reveal>; })}</div>
          <Reveal><div className="mt-7 text-center"><a href="#bangladesh-industry" className="inline-flex items-center gap-1.5 text-xs font-bold text-orange-700">View the industry context <ArrowRight className="size-3.5" aria-hidden="true" /></a></div></Reveal>
        </Container>
      </section>

      <section className="bg-slate-50 py-14 sm:py-20">
        <Container>
          <Reveal><div className="text-center"><p className="text-xs font-bold tracking-[0.18em] text-orange-700 uppercase">Semiconductors at work</p><h2 className="mt-2 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">Powering the modern economy</h2></div></Reveal>
          <div className="mt-8 grid grid-cols-2 overflow-hidden rounded-2xl border border-navy-900/10 bg-white sm:grid-cols-3 lg:grid-cols-6 xl:grid-cols-12">{applications.map((application, index) => { const Icon = application.icon; return <Reveal key={application.title} delay={(index % 6) * 0.03}><article className="flex min-h-32 flex-col items-center justify-center border-b border-r border-navy-900/10 p-3 text-center xl:border-b-0"><Icon className="size-5 text-orange-700" aria-hidden="true" /><h3 className="mt-3 text-[10px] font-bold leading-tight text-foreground">{application.title}</h3>{application.description ? <p className="mt-1 text-[9px] leading-tight text-muted-foreground">{application.description}</p> : null}</article></Reveal>; })}</div>
          <Reveal><div className="mt-7 text-center"><a href="#bangladesh-industry" className="inline-flex items-center gap-1.5 text-xs font-bold text-orange-700">Explore all applications <ArrowRight className="size-3.5" aria-hidden="true" /></a></div></Reveal>
        </Container>
      </section>

      <section id="bangladesh-industry" className="scroll-mt-28 border-y border-border bg-white py-14 sm:py-20">
        <Container>
          <div className="grid gap-4 lg:grid-cols-2">
            <Reveal><AtlasPanel title="A globally connected industry" subtitle="Semiconductor capability crosses borders"><WorldNetworkVisual /><div className="mt-4 grid gap-2 sm:grid-cols-2">{globalNodes.map(([name, detail]) => <div key={name} className="flex items-start gap-2 rounded-lg bg-slate-50 p-2.5"><Globe className="mt-0.5 size-4 shrink-0 text-orange-700" aria-hidden="true" /><div><p className="text-[10px] font-bold text-foreground">{name}</p><p className="mt-0.5 text-[9px] leading-relaxed text-muted-foreground">{detail}</p></div></div>)}</div><Link href="/industry/ecosystem-development" className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-orange-700">Explore the global ecosystem <ArrowRight className="size-3.5" aria-hidden="true" /></Link></AtlasPanel></Reveal>
            <Reveal delay={0.06}><AtlasPanel title="Bangladesh semiconductor industry" subtitle="Building from capability, talent and opportunity"><p className="text-sm leading-relaxed text-slate-600">Bangladesh has the opportunity to build a strong position in selected segments of the global semiconductor value chain through talent, research, design capabilities, electronics manufacturing and strategic partnerships.</p><p className="mt-6 text-[10px] font-bold tracking-[0.14em] text-orange-700 uppercase">Where Bangladesh can compete</p><div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">{bangladeshCapabilities.map((capability) => { const Icon = capability.icon; return <div key={capability.title} className="rounded-lg border border-border bg-slate-50 p-3 text-center"><Icon className="mx-auto size-5 text-orange-700" aria-hidden="true" /><p className="mt-2 text-[10px] font-bold leading-tight text-foreground">{capability.title}</p><p className="mt-1 text-[9px] leading-relaxed text-muted-foreground">{capability.description}</p></div>; })}</div><Link href="/industry/ecosystem-development" className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-orange-700">Discover Bangladesh&apos;s potential <ArrowRight className="size-3.5" aria-hidden="true" /></Link></AtlasPanel></Reveal>
          </div>
        </Container>
      </section>

      <section className="bg-slate-50 py-14 sm:py-20">
        <Container>
          <div className="grid gap-4 lg:grid-cols-[1.05fr_0.95fr_1.05fr_1.25fr]">
            <Reveal><AtlasPanel title="Semiconductor ecosystem map" subtitle="Explore organizations and stakeholders"><div className="grid grid-cols-2 gap-2">{ecosystemMap.map((item) => { const Icon = item.icon; return <div key={item.title} className="rounded-lg border border-border bg-white p-3 text-center"><Icon className="mx-auto size-5 text-orange-700" aria-hidden="true" /><p className="mt-2 text-[10px] font-bold text-foreground">{item.title}</p><p className="mt-1 text-[9px] text-muted-foreground">{item.description}</p></div>; })}</div><Link href="/industry/ecosystem-development" className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-orange-700">Explore ecosystem map <ArrowRight className="size-3.5" aria-hidden="true" /></Link></AtlasPanel></Reveal>
            <Reveal delay={0.04}><AtlasPanel title="Industry infrastructure" subtitle="Systems that enable capability"><BulletList items={infrastructure} /></AtlasPanel></Reveal>
            <Reveal delay={0.08}><AtlasPanel title="Industry workforce" subtitle="People behind the value chain"><BulletList items={workforce} /><Link href="/education" className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-orange-700">Develop your career <ArrowRight className="size-3.5" aria-hidden="true" /></Link></AtlasPanel></Reveal>
            <Reveal delay={0.12}><AtlasPanel title="Challenges & opportunities" subtitle="From constraints to practical pathways"><div className="grid gap-5 sm:grid-cols-2"><div><p className="mb-3 text-[10px] font-bold tracking-[0.14em] text-orange-700 uppercase">Challenges</p><BulletList items={challenges} /></div><div><p className="mb-3 text-[10px] font-bold tracking-[0.14em] text-orange-700 uppercase">Opportunities</p><BulletList items={opportunities} /></div></div><Link href="/industry/investment-and-business-development" className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-orange-700">Explore opportunities <ArrowRight className="size-3.5" aria-hidden="true" /></Link></AtlasPanel></Reveal>
          </div>
        </Container>
      </section>

      <section className="border-y border-border bg-white py-14 sm:py-20">
        <Container>
          <div className="grid gap-4 lg:grid-cols-[0.8fr_1.2fr]">
            <Reveal><AtlasPanel title="Industry intelligence" subtitle="Actionable insight for a fast-moving sector"><p className="text-sm leading-relaxed text-slate-600">Use market, technology, industry, investment, supply-chain, policy and workforce intelligence to understand the industry and navigate opportunity.</p><div className="mt-5 grid grid-cols-2 gap-2">{intelligence.map((item) => <div key={item} className="rounded-lg border border-border bg-slate-50 p-3 text-center"><BarChart3 className="mx-auto size-4 text-orange-700" aria-hidden="true" /><p className="mt-2 text-[10px] font-bold leading-tight text-foreground">{item}</p></div>)}</div><Link href="/publications" className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-orange-700">Explore industry intelligence <ArrowRight className="size-3.5" aria-hidden="true" /></Link></AtlasPanel></Reveal>
            <Reveal delay={0.06}><AtlasPanel title="Latest industry updates" subtitle="Knowledge, research and sector developments"><div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">{latestArticles.map((article, index) => <UpdateCard key={article.id} article={article} image={updateImages[index]} />)}</div><Link href="/more/news-updates" className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-orange-700">View all updates <ArrowRight className="size-3.5" aria-hidden="true" /></Link></AtlasPanel></Reveal>
          </div>
        </Container>
      </section>

      <section className="bg-white py-14 sm:py-20">
        <Container>
          <Reveal><div className="text-center"><p className="text-xs font-bold tracking-[0.18em] text-orange-700 uppercase">The BSS contribution</p><h2 className="mt-2 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">Our role in advancing the semiconductor industry</h2></div></Reveal>
          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{roles.map((role, index) => { const Icon = role.icon; return <Reveal key={role.title} delay={index * 0.05}><article className="flex h-full gap-4 rounded-2xl border border-navy-900/10 bg-white p-5 shadow-[0_10px_30px_rgb(18_42_77_/_0.05)]"><span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-orange-700"><Icon className="size-6" aria-hidden="true" /></span><div><h3 className="text-base font-extrabold text-foreground">{role.title}</h3><p className="mt-2 text-xs leading-relaxed text-muted-foreground">{role.description}</p></div></article></Reveal>; })}</div>
        </Container>
      </section>

      <section className="bg-white pb-14 sm:pb-20">
        <Container>
          <Reveal>
            <div className="relative isolate overflow-hidden rounded-[1.75rem] bg-[#0d213b] p-7 text-white shadow-[0_28px_80px_rgb(18_42_77_/_0.24)] sm:p-10 lg:p-12">
              <Image src="/images/slider-5.jpg" alt="" fill sizes="100vw" className="-z-20 object-cover opacity-20" />
              <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0d213b] via-[#0d213b]/95 to-[#0d213b]/55" />
              <div className="relative grid items-end gap-8 lg:grid-cols-[1fr_auto]">
                <div className="max-w-3xl"><p className="text-xs font-bold tracking-[0.18em] text-orange-300 uppercase">Build Bangladesh&apos;s semiconductor future</p><h2 className="mt-3 font-display text-3xl font-bold leading-tight tracking-[-0.04em] sm:text-4xl">Together, we can build a resilient, innovative and globally competitive semiconductor industry.</h2><p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-300">Connect with BSS across research, talent, industry, policy and ecosystem development.</p></div>
                <div className="flex flex-wrap gap-2 lg:max-w-sm lg:justify-end"><Link href="/contact" className="inline-flex h-10 items-center gap-2 rounded-lg bg-orange-500 px-4 text-xs font-semibold text-white hover:bg-orange-400"><Handshake className="size-3.5" aria-hidden="true" /> Partner with BSS</Link><Link href="/industry" className="inline-flex h-10 items-center gap-2 rounded-lg border border-white/25 px-4 text-xs font-semibold text-white hover:border-orange-300 hover:bg-white/5">Explore industry & ecosystem <ArrowRight className="size-3.5" aria-hidden="true" /></Link><Link href="/research" className="inline-flex h-10 items-center gap-2 rounded-lg border border-white/25 px-4 text-xs font-semibold text-white hover:border-orange-300 hover:bg-white/5">Explore research <ArrowRight className="size-3.5" aria-hidden="true" /></Link></div>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
