import Link from "next/link";
import type { Route } from "next";
import {
  ArrowRight,
  Boxes,
  Building2,
  ChartNetwork,
  Factory,
  FlaskConical,
  Globe,
  GraduationCap,
  Handshake,
  Landmark,
  ShieldCheck,
  UsersRound,
  type LucideIcon,
} from "lucide-react";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { Container } from "@/components/site/container";
import { Reveal } from "@/components/site/reveal";
import type { ProgrammePage } from "@/content/schema";
import { cn } from "@/lib/utils";

type EcosystemItem = {
  title: string;
  description: string;
  icon: LucideIcon;
};

const pillars: EcosystemItem[] = [
  { title: "Industry & business", description: "Companies, manufacturers and commercial partners", icon: Building2 },
  { title: "Research & innovation", description: "Universities, R&D institutions and technology", icon: FlaskConical },
  { title: "Talent & workforce", description: "Education, training and semiconductor professionals", icon: UsersRound },
  { title: "Investment & finance", description: "Capital, banks, funds and foreign investment", icon: Landmark },
  { title: "Infrastructure & supply chain", description: "Labs, clusters and industrial infrastructure", icon: Factory },
  { title: "Policy & standards", description: "Government, regulation, quality and safety", icon: ShieldCheck },
  { title: "Global partnerships", description: "Companies, diaspora and international networks", icon: Globe },
];

const capabilities = ["IC design", "Semiconductor engineering", "Electronics", "Embedded systems", "Research", "Testing & packaging", "Technology services"];

const stakeholders = [
  ["Government", "Ministries, regulatory bodies, investment authorities, technology and industrial agencies"],
  ["Industry", "Semiconductor companies, electronics companies, manufacturers and design houses"],
  ["Academia", "Universities, engineering departments, research institutes, faculty and laboratories"],
  ["Finance", "Banks, financial institutions, venture capital, private equity and development finance"],
  ["Innovation", "Startups, incubators, accelerators and entrepreneurs"],
  ["Research", "Researchers, scientists, R&D centres and centres of excellence"],
  ["Global community", "International companies, investors, diaspora professionals and global organisations"],
] as const;

const collaborationActions = [
  "Curriculum development",
  "Industry-driven research",
  "Internships and training",
  "Joint laboratories",
  "Faculty development",
  "R&D projects",
  "Technology transfer",
  "Commercialisation",
  "Workforce development",
];

const researchAreas = ["Materials", "IC design", "VLSI", "EDA", "Packaging", "Testing", "Electronics", "AI hardware", "MEMS", "Power electronics", "Devices"];

const workforceRoles = ["Engineers", "Designers", "Researchers", "Test engineers", "Verification engineers", "Packaging engineers", "Process engineers", "Technicians", "Supply-chain professionals", "Business professionals"];
const talentPipeline = ["Education", "Training", "Certification", "Internship", "Employment", "Professional development"];

const entrepreneurship = ["Startup ecosystem", "Incubation and acceleration", "University innovation", "Corporate innovation", "Technology commercialisation", "Startup-industry connections", "Investor connections", "Mentorship", "Market access"];
const investment = ["Banks and financial institutions", "Venture capital and private equity", "Institutional investors", "Sovereign wealth funds", "Foreign direct investment", "Family offices", "Development finance", "Corporate investors", "Hedge funds"];
const infrastructure = ["Laboratories and cleanrooms", "Testing and packaging facilities", "R&D centres and design labs", "Technology parks and industrial zones", "Power, utilities and infrastructure", "Logistics and digital infrastructure"];
const clusters = ["Design and engineering", "Testing and packaging", "Electronics manufacturing", "R&D", "Materials and components", "Technology and innovation", "Industrial support"];

const globalIntegration = ["Global semiconductor companies", "Global supply chains", "Foreign investors", "International universities", "Research organisations", "Technology partners", "Global industry associations", "International standards bodies"];
const diasporaGroups = ["Engineers", "Researchers", "Entrepreneurs", "Investors", "Executives", "Academics", "Leaders"];
const diasporaChannels = ["Advisory networks", "Research collaboration", "Mentorship", "Investment", "Technology transfer", "Industry connections", "Visiting experts", "Joint ventures"];
const policyItems = ["Semiconductor policy", "Investment policy", "Tax and duty framework", "IP protection", "Standards and certification", "Export and import policy", "Technology regulation", "R&D policy", "Industrial policy"];
const qualityItems = ["International standards", "Quality systems", "Testing standards", "Reliability and certification", "Accreditation and traceability", "Manufacturing quality", "Laboratory standards"];

const supplyChain = ["Materials", "Equipment", "Design", "Testing", "Packaging", "Electronics", "Distribution", "Global markets"];
const businessLinkages = ["B2B partnerships", "Supplier connections", "Industry partnerships", "Contract manufacturing", "Technology partnerships", "Joint ventures", "Research partnerships", "Corporate-startup collaboration", "Investor-business connections"];
const ecosystemPrograms = ["Semiconductor Industry Forum", "Industry-Academia Roundtable", "Research and Talent Networks", "Diaspora Network", "Investor Forum", "Industry Mentorship Program", "Global Partnership Program", "Technology Transfer Program", "Ecosystem Summit and Events"];
const mappingTargets = ["Companies", "Startups", "Universities", "Institutes", "Suppliers", "Manufacturers", "Government", "Associations", "Experts", "Global partners"];
const gaps = ["Talent gap", "Infrastructure gap", "Research gap", "Investment gap", "Technology gap", "Policy gap", "Industry-academia gap", "Supply-chain gap", "Global linkage gap"];

const roadmap = [
  {
    phase: "Phase I",
    title: "Foundation",
    detail: "Near to short term",
    items: ["Talent development", "Research and innovation", "Chip design", "Testing and packaging", "Policy and business environment"],
  },
  {
    phase: "Phase II",
    title: "Industrialisation",
    detail: "Mid term",
    items: ["OSAT and advanced packaging", "Electronics manufacturing", "Suppliers and materials", "Infrastructure development", "Investment and global partnerships"],
  },
  {
    phase: "Phase III",
    title: "Advanced ecosystem",
    detail: "Long term",
    items: ["Advanced packaging and materials", "Equipment and specialised manufacturing", "Advanced R&D and innovation", "Global value-chain integration", "High-value products and exports"],
  },
];

const bssRoles = [
  ["Connect", "Stakeholders across industry, academia, government, finance and research"],
  ["Coordinate", "Platforms for dialogue, collaboration and joint action"],
  ["Research", "Ecosystem gaps, opportunities and development priorities"],
  ["Facilitate", "Partnerships, knowledge exchange and academia-industry engagement"],
  ["Promote", "Bangladesh's semiconductor capabilities globally"],
  ["Develop", "Talent, research, industry and international partnership programmes"],
] as const;

const mapOutline =
  "M 78.6 68.9 L 78.3 77.9 L 74.0 76.0 L 74.8 86.0 L 71.2 79.5 L 70.5 73.2 L 68.2 67.2 L 62.9 59.9 L 51.5 59.4 L 52.6 64.5 L 48.7 71.5 L 43.4 68.9 L 41.6 71.2 L 38.0 69.9 L 33.2 68.7 L 31.3 58.5 L 27.0 49.1 L 29.1 41.6 L 21.4 38.2 L 24.2 33.7 L 32.0 29.1 L 23.0 22.5 L 27.4 14.0 L 37.2 19.4 L 43.2 20.0 L 44.3 28.7 L 56.2 30.4 L 67.7 30.2 L 74.9 32.3 L 69.2 42.9 L 63.6 43.6 L 59.7 50.7 L 66.6 57.1 L 68.6 49.2 L 72.0 49.1 Z";

function Panel({
  number,
  title,
  subtitle,
  children,
  className,
  dark = false,
}: {
  number: number;
  title: string;
  subtitle: string;
  children: React.ReactNode;
  className?: string;
  dark?: boolean;
}) {
  return (
    <article
      className={cn(
        "relative isolate h-full overflow-hidden rounded-[1.35rem] border p-5 sm:p-6",
        dark
          ? "border-white/10 bg-[#10243e] text-white shadow-[0_18px_50px_rgb(18_42_77_/_0.18)]"
          : "border-navy-900/10 bg-white text-foreground shadow-[0_10px_35px_rgb(18_42_77_/_0.06)]",
        className,
      )}
    >
      <div
        aria-hidden="true"
        className={cn(
          "absolute right-0 top-0 size-28 opacity-40 [background-image:linear-gradient(rgb(249_115_22_/_0.12)_1px,transparent_1px),linear-gradient(90deg,rgb(249_115_22_/_0.12)_1px,transparent_1px)] [background-size:1rem_1rem] [mask-image:linear-gradient(225deg,black,transparent_72%)]",
          dark && "opacity-70",
        )}
      />
      <header className="relative flex items-start gap-3">
        <span className={cn("flex size-7 shrink-0 items-center justify-center rounded-full font-mono text-[10px] font-bold", dark ? "bg-orange-500 text-white" : "bg-[#10243e] text-white")}>{number}</span>
        <div>
          <h2 className={cn("text-base font-extrabold leading-snug tracking-tight sm:text-lg", dark ? "text-white" : "text-foreground")}>{title}</h2>
          <p className={cn("mt-0.5 text-[11px] font-semibold leading-snug", dark ? "text-orange-200" : "text-orange-700")}>{subtitle}</p>
        </div>
      </header>
      <div className="relative mt-5">{children}</div>
    </article>
  );
}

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

function TagCloud({ items }: { items: readonly string[] }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {items.map((item) => (
        <span key={item} className="rounded-md border border-orange-200/70 bg-orange-50 px-2 py-1 text-[10px] font-semibold text-orange-900">
          {item}
        </span>
      ))}
    </div>
  );
}

function EcosystemChipVisual() {
  return (
    <svg viewBox="0 0 600 400" className="w-full drop-shadow-[0_0_34px_rgb(249_115_22_/_0.22)]" aria-hidden="true">
      <g fill="none" stroke="#fb923c" strokeLinecap="round" opacity="0.4">
        <path d="M 0 92 H 118 L 168 142 H 235 M 0 144 H 108 L 154 188 H 224 M 0 254 H 116 L 166 206 H 230" strokeWidth="2" />
        <path d="M 600 82 H 490 L 438 134 H 374 M 600 158 H 484 L 440 197 H 380 M 600 266 H 486 L 436 214 H 372" strokeWidth="2" />
        <path d="M 110 400 V 332 L 208 234 M 494 400 V 330 L 392 230" strokeWidth="1.5" />
      </g>
      <g fill="#fb923c">
        {["118,92", "108,144", "116,254", "490,82", "484,158", "486,266"].map((point) => {
          const [cx, cy] = point.split(",");
          return <circle key={point} cx={cx} cy={cy} r="4" />;
        })}
      </g>
      <g transform="translate(182 42)">
        <rect width="236" height="236" rx="30" fill="#10243e" stroke="#fb923c" strokeWidth="3" />
        <rect x="12" y="12" width="212" height="212" rx="23" fill="none" stroke="#fed7aa" strokeOpacity="0.35" strokeWidth="1.5" />
        <g stroke="#fb923c" strokeWidth="4" strokeLinecap="round">
          <path d="M 48 0 V -16 M 80 0 V -16 M 112 0 V -16 M 144 0 V -16 M 176 0 V -16 M 48 236 V 252 M 80 236 V 252 M 112 236 V 252 M 144 236 V 252 M 176 236 V 252" />
          <path d="M 0 48 H -16 M 0 80 H -16 M 0 112 H -16 M 0 144 H -16 M 0 176 H -16 M 236 48 H 252 M 236 80 H 252 M 236 112 H 252 M 236 144 H 252 M 236 176 H 252" />
        </g>
        <g transform="translate(28 24) scale(1.85)">
          <path d={mapOutline} fill="none" stroke="#fed7aa" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 50 39 L 66 30 M 39 50 L 30 48 M 50 61 L 35 66 M 61 50 L 66 57" fill="none" stroke="#fb923c" strokeWidth="1.6" strokeLinecap="round" />
          <rect x="39" y="39" width="22" height="22" rx="4.5" fill="#10243e" stroke="#fb923c" strokeWidth="2.5" />
          <rect x="44" y="44" width="12" height="12" rx="2.5" fill="#fed7aa" />
        </g>
      </g>
    </svg>
  );
}

function EcosystemWheel() {
  const nodes = [
    { x: 250, y: 40, label: "Government" },
    { x: 405, y: 118, label: "Industry" },
    { x: 405, y: 282, label: "Technology" },
    { x: 250, y: 360, label: "Global" },
    { x: 95, y: 282, label: "Investors" },
    { x: 72, y: 178, label: "Talent" },
    { x: 126, y: 80, label: "Academia" },
  ];

  return (
    <svg viewBox="0 0 500 400" className="mx-auto w-full" role="img" aria-label="A connected semiconductor ecosystem diagram">
      <circle cx="250" cy="200" r="142" fill="none" stroke="#fed7aa" strokeWidth="1.5" strokeDasharray="4 9" />
      {nodes.map((node) => (
        <g key={node.label}>
          <path d={`M 250 200 L ${node.x} ${node.y}`} stroke="#fdba74" strokeWidth="1.5" />
          <circle cx={node.x} cy={node.y} r="35" fill="#fff" stroke="#fdba74" strokeWidth="2" />
          <text x={node.x} y={node.y + 4} textAnchor="middle" fill="#122a4d" fontSize="10" fontWeight="700">{node.label}</text>
        </g>
      ))}
      <circle cx="250" cy="200" r="68" fill="#10243e" stroke="#f97316" strokeWidth="3" />
      <text x="250" y="193" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="800">SEMICONDUCTOR</text>
      <text x="250" y="211" textAnchor="middle" fill="#fed7aa" fontSize="11" fontWeight="700">ECOSYSTEM</text>
    </svg>
  );
}

function CollaborationTriangle() {
  return (
    <div className="relative mx-auto aspect-[5/3] max-w-sm">
      <svg viewBox="0 0 500 300" className="absolute inset-0 size-full" aria-hidden="true">
        <path d="M250 45 L75 245 H425 Z" fill="none" stroke="#fb923c" strokeWidth="2" strokeDasharray="6 7" />
      </svg>
      {[
        { label: "Government", icon: Landmark, className: "left-1/2 top-0 -translate-x-1/2" },
        { label: "Academia", icon: GraduationCap, className: "bottom-0 left-0" },
        { label: "Industry", icon: Factory, className: "bottom-0 right-0" },
      ].map((item) => {
        const Icon = item.icon;
        return (
          <div key={item.label} className={cn("absolute flex w-24 flex-col items-center rounded-xl border border-orange-200 bg-white p-3 text-center shadow-sm", item.className)}>
            <Icon className="size-5 text-orange-600" aria-hidden="true" />
            <span className="mt-1 text-[10px] font-bold text-foreground">{item.label}</span>
          </div>
        );
      })}
      <div className="absolute left-1/2 top-1/2 flex size-24 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full bg-[#10243e] text-center text-white shadow-lg">
        <Handshake className="size-5 text-orange-300" aria-hidden="true" />
        <span className="mt-1 text-[9px] font-bold leading-tight">COLLABORATION<br />FOR GROWTH</span>
      </div>
    </div>
  );
}

function ClusterMap() {
  const pins = [
    { x: 43, y: 27, color: "#f97316" },
    { x: 54, y: 42, color: "#2563eb" },
    { x: 47, y: 57, color: "#16a34a" },
    { x: 61, y: 63, color: "#9333ea" },
    { x: 36, y: 46, color: "#eab308" },
    { x: 68, y: 34, color: "#0891b2" },
    { x: 40, y: 69, color: "#64748b" },
  ];
  return (
    <svg viewBox="0 0 100 100" className="mx-auto h-44 w-full" role="img" aria-label="Conceptual map of semiconductor clusters across Bangladesh">
      <path d={mapOutline} fill="#dcfce7" stroke="#16a34a" strokeWidth="1.5" strokeLinejoin="round" />
      {pins.map((pin, index) => (
        <g key={`${pin.x}-${pin.y}`}>
          <circle cx={pin.x} cy={pin.y} r="4" fill={pin.color} stroke="#fff" strokeWidth="1.5" />
          <text x={pin.x} y={pin.y + 1.5} textAnchor="middle" fill="#fff" fontSize="4" fontWeight="800">{index + 1}</text>
        </g>
      ))}
    </svg>
  );
}

function SectionLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href as Route} className="mt-5 flex items-center justify-between rounded-lg bg-orange-500 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-orange-400">
      {children}
      <ArrowRight className="size-3.5" aria-hidden="true" />
    </Link>
  );
}

export function EcosystemDevelopmentPage({ programme }: { programme: ProgrammePage }) {
  const [approach, ecosystem] = programme.sections;

  return (
    <>
      <section className="relative isolate overflow-hidden bg-[#10243e] text-white">
        <div aria-hidden="true" className="absolute inset-0 opacity-30 [background-image:linear-gradient(rgb(255_255_255_/_0.05)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255_/_0.05)_1px,transparent_1px)] [background-size:2.25rem_2.25rem]" />
        <div aria-hidden="true" className="absolute -right-28 top-0 size-[32rem] rounded-full bg-orange-500/10 blur-3xl" />
        <Container className="relative py-16 sm:py-20 lg:py-24">
          <div className="[&_a]:!text-slate-300 [&_a:hover]:!text-white [&_span]:!text-slate-200 [&_svg]:!text-slate-500">
            <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Industry & Ecosystem", href: "/industry" }, { label: programme.title }]} />
          </div>
          <div className="mt-10 grid items-center gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16">
            <Reveal>
              <p className="text-xs font-bold tracking-[0.18em] text-orange-300 uppercase">Ecosystem development</p>
              <h1 className="mt-4 max-w-2xl font-display text-4xl font-bold leading-[0.98] tracking-[-0.05em] text-balance sm:text-5xl lg:text-6xl">
                Building a connected semiconductor ecosystem for Bangladesh
              </h1>
              <p className="mt-6 max-w-2xl text-sm font-semibold leading-relaxed text-orange-200 sm:text-base">{programme.tagline}</p>
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-200">{programme.description}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#ecosystem-atlas" className="inline-flex h-11 items-center gap-2 rounded-lg bg-orange-500 px-5 text-sm font-semibold text-white transition-colors hover:bg-orange-400 focus-visible:ring-2 focus-visible:ring-white">
                  Explore the ecosystem <ArrowRight className="size-4" aria-hidden="true" />
                </a>
                <Link href="/contact" className="inline-flex h-11 items-center gap-2 rounded-lg border border-white/25 px-5 text-sm font-semibold text-white transition-colors hover:border-orange-300 hover:bg-white/5 focus-visible:ring-2 focus-visible:ring-white">
                  Join the ecosystem <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
            <Reveal delay={0.1} className="mx-auto w-full max-w-2xl lg:max-w-none"><EcosystemChipVisual /></Reveal>
          </div>
        </Container>
      </section>

      <section className="border-b border-border bg-white py-12 sm:py-16">
        <Container>
          <Reveal>
            <div className="text-center">
              <p className="text-xs font-bold tracking-[0.18em] text-orange-700 uppercase">National capability framework</p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">The seven pillars of Bangladesh&apos;s semiconductor ecosystem</h2>
            </div>
          </Reveal>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7">
            {pillars.map((pillar, index) => {
              const Icon = pillar.icon;
              return (
                <Reveal key={pillar.title} delay={(index % 4) * 0.04}>
                  <article className="group h-full rounded-xl border border-navy-900/10 bg-white p-4 text-center shadow-[0_8px_24px_rgb(18_42_77_/_0.05)] transition-all hover:-translate-y-1 hover:border-orange-300/70 hover:shadow-[0_14px_34px_rgb(249_115_22_/_0.1)]">
                    <div className="flex items-start justify-between text-left">
                      <span className="font-mono text-xs font-bold text-orange-700">{String(index + 1).padStart(2, "0")}</span>
                      <span className="flex size-10 items-center justify-center rounded-xl bg-orange-50 text-orange-700 transition-colors group-hover:bg-orange-500 group-hover:text-white"><Icon className="size-5" aria-hidden="true" /></span>
                    </div>
                    <h3 className="mt-5 text-sm font-bold leading-snug text-foreground">{pillar.title}</h3>
                    <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{pillar.description}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>
          <Reveal delay={0.08}>
            <div className="mt-8 grid items-center gap-5 rounded-[1.25rem] border border-orange-200/70 bg-orange-50/60 p-5 lg:grid-cols-[15rem_1fr]">
              <div>
                <p className="text-[10px] font-bold tracking-[0.16em] text-orange-700 uppercase">Existing BSS framework</p>
                <h3 className="mt-1 text-base font-extrabold text-foreground">{approach.heading}</h3>
              </div>
              <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
                {approach.bullets?.map((item) => {
                  const [label, detail] = item.split(": ");
                  return <div key={item} className="rounded-lg bg-white px-3 py-2.5 shadow-sm"><p className="text-xs font-bold text-foreground">{label}</p><p className="mt-1 text-[10px] leading-relaxed text-muted-foreground">{detail}</p></div>;
                })}
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      <section id="ecosystem-atlas" className="scroll-mt-28 bg-slate-50 py-14 sm:py-20">
        <Container>
          <Reveal>
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-xs font-bold tracking-[0.18em] text-orange-700 uppercase">Bangladesh semiconductor ecosystem atlas</p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">From connection to coordinated national growth</h2>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">Twenty-one connected modules describe the stakeholders, capabilities, systems and programmes required to build a competitive ecosystem.</p>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-4 xl:grid-cols-3">
            <Reveal>
              <Panel number={1} title="What is a semiconductor ecosystem?" subtitle="Connecting people, knowledge, capital and infrastructure">
                <EcosystemWheel />
                <p className="mt-3 rounded-lg bg-orange-50 px-3 py-2 text-center text-[11px] font-semibold leading-relaxed text-orange-900">A connected system turns specialised capabilities into a globally competitive industry.</p>
              </Panel>
            </Reveal>
            <Reveal delay={0.05}>
              <Panel number={2} title="Bangladesh semiconductor ecosystem" subtitle="Building around Bangladesh's strengths">
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {capabilities.map((item) => <div key={item} className="flex min-h-16 flex-col items-center justify-center rounded-lg border border-border bg-slate-50 p-2 text-center"><Boxes className="size-4 text-orange-600" aria-hidden="true" /><span className="mt-1.5 text-[10px] font-semibold leading-tight text-foreground">{item}</span></div>)}
                </div>
                <p className="mt-4 text-[10px] font-bold tracking-[0.14em] text-orange-700 uppercase">{ecosystem.heading}</p>
                <div className="mt-2"><TagCloud items={ecosystem.bullets ?? []} /></div>
                <p className="mt-4 rounded-lg bg-emerald-50 px-3 py-2 text-[10px] leading-relaxed text-emerald-900">Near-term priorities can build on chip design and testing and packaging, while fabrication develops through longer-term capability and partnership.</p>
              </Panel>
            </Reveal>
            <Reveal delay={0.1}>
              <Panel number={3} title="Ecosystem stakeholders" subtitle="Connecting the semiconductor community">
                <div className="space-y-2">
                  {stakeholders.map(([title, description], index) => (
                    <div key={title} className="grid grid-cols-[1.75rem_6.25rem_1fr] items-center gap-2 rounded-lg bg-slate-50 p-2">
                      <span className="flex size-7 items-center justify-center rounded-md bg-orange-100 font-mono text-[9px] font-bold text-orange-700">{index + 1}</span>
                      <span className="text-[11px] font-bold text-foreground">{title}</span>
                      <span className="text-[10px] leading-relaxed text-muted-foreground">{description}</span>
                    </div>
                  ))}
                </div>
              </Panel>
            </Reveal>
          </div>

          <div className="mt-4 grid gap-4 xl:grid-cols-3">
            <Reveal>
              <Panel number={4} title="Industry-academia-government collaboration" subtitle="Connecting the three pillars">
                <CollaborationTriangle />
                <div className="mt-4"><BulletList items={collaborationActions} columns={2} /></div>
              </Panel>
            </Reveal>
            <Reveal delay={0.05}>
              <Panel number={5} title="Research & innovation ecosystem" subtitle="From research to commercialisation">
                <div className="grid grid-cols-4 gap-2">
                  {["Research", "Prototype", "Validation", "IP / technology"].map((item, index) => (
                    <div key={item} className="relative rounded-lg border border-orange-200 bg-orange-50 p-2 text-center">
                      <FlaskConical className="mx-auto size-4 text-orange-700" aria-hidden="true" />
                      <span className="mt-1 block text-[10px] font-semibold leading-tight text-foreground">{item}</span>
                      {index < 3 ? <ArrowRight className="absolute -right-3 top-1/2 z-10 size-4 -translate-y-1/2 text-orange-500" aria-hidden="true" /> : null}
                    </div>
                  ))}
                </div>
                <div className="mt-3 flex items-center justify-center gap-3 rounded-lg bg-[#10243e] px-3 py-2 text-[10px] font-semibold text-white"><Factory className="size-4 text-orange-300" aria-hidden="true" />Commercialisation and industry application</div>
                <p className="mt-5 text-[10px] font-bold tracking-[0.14em] text-orange-700 uppercase">Key areas</p>
                <div className="mt-2"><TagCloud items={researchAreas} /></div>
              </Panel>
            </Reveal>
            <Reveal delay={0.1}>
              <Panel number={6} title="Talent & workforce ecosystem" subtitle="Building the people behind the industry">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div><p className="mb-3 text-[10px] font-bold tracking-[0.14em] text-orange-700 uppercase">Ecosystem roles</p><BulletList items={workforceRoles} /></div>
                  <div className="rounded-xl border border-orange-200 bg-orange-50/60 p-3"><p className="text-center text-[10px] font-bold tracking-[0.14em] text-orange-700 uppercase">Talent pipeline</p><ol className="mt-3 space-y-2">{talentPipeline.map((item, index) => <li key={item} className="flex items-center gap-2"><span className="flex size-5 items-center justify-center rounded-full bg-orange-500 font-mono text-[8px] font-bold text-white">{index + 1}</span><span className="text-[10px] font-semibold text-foreground">{item}</span></li>)}</ol></div>
                </div>
              </Panel>
            </Reveal>
          </div>

          <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            <Reveal><Panel number={7} title="Innovation & entrepreneurship" subtitle="From ideas to industry"><BulletList items={entrepreneurship} columns={2} /><SectionLink href="/industry/startups-and-entrepreneurship">Explore startups & entrepreneurship</SectionLink></Panel></Reveal>
            <Reveal delay={0.04}><Panel number={8} title="Investment & financial ecosystem" subtitle="Capital for ecosystem growth"><BulletList items={investment} columns={2} /><SectionLink href="/industry/investment-and-business-development">Explore investment & business development</SectionLink></Panel></Reveal>
            <Reveal delay={0.08}><Panel number={9} title="Infrastructure ecosystem" subtitle="Building infrastructure for growth"><div className="grid grid-cols-2 gap-2">{infrastructure.map((item) => <div key={item} className="rounded-lg border border-border bg-slate-50 p-2 text-center"><Factory className="mx-auto size-4 text-orange-600" aria-hidden="true" /><span className="mt-1.5 block text-[10px] font-semibold leading-tight text-foreground">{item}</span></div>)}</div></Panel></Reveal>
            <Reveal delay={0.12}><Panel number={10} title="Industrial clusters" subtitle="Creating semiconductor and electronics clusters"><ClusterMap /><ol className="mt-2 space-y-1">{clusters.map((item, index) => <li key={item} className="flex items-center gap-2 text-[10px] text-slate-600"><span className="size-2 rounded-full bg-orange-500" style={{ opacity: 1 - index * 0.08 }} />{item}</li>)}</ol><a href="#intelligence" className="mt-4 flex items-center justify-between rounded-lg bg-[#10243e] px-3 py-2 text-xs font-semibold text-white">Explore ecosystem map <ArrowRight className="size-3.5" aria-hidden="true" /></a></Panel></Reveal>
          </div>

          <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            <Reveal><Panel number={11} title="Regional & global integration" subtitle="Connecting Bangladesh to the global network"><Globe className="mb-5 size-12 text-orange-600" aria-hidden="true" /><BulletList items={globalIntegration} /></Panel></Reveal>
            <Reveal delay={0.04}><Panel number={12} title="Diaspora engagement" subtitle="Connecting with global Bangladeshi expertise"><p className="text-[10px] font-bold text-orange-700 uppercase">Engage</p><div className="mt-2"><TagCloud items={diasporaGroups} /></div><p className="mt-5 text-[10px] font-bold text-orange-700 uppercase">Through</p><div className="mt-2"><BulletList items={diasporaChannels} columns={2} /></div><UsersRound className="mx-auto mt-5 size-14 text-orange-600" aria-hidden="true" /></Panel></Reveal>
            <Reveal delay={0.08}><Panel number={13} title="Policy & regulatory ecosystem" subtitle="Creating an enabling business environment"><BulletList items={policyItems} columns={2} /><div className="mt-5 rounded-lg border border-orange-200 bg-orange-50 p-3"><p className="text-[10px] font-bold text-orange-800">BSS role</p><p className="mt-1 text-[10px] leading-relaxed text-orange-900">Research + dialogue + recommendations + stakeholder engagement</p></div></Panel></Reveal>
            <Reveal delay={0.12}><Panel number={14} title="Standards & quality ecosystem" subtitle="Building trust through standards"><ShieldCheck className="mb-5 size-12 text-orange-600" aria-hidden="true" /><BulletList items={qualityItems} /></Panel></Reveal>
          </div>

          <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-5">
            <Reveal><Panel number={15} title="Supply-chain ecosystem" subtitle="Connecting the value chain"><div className="grid grid-cols-4 gap-2">{supplyChain.map((item, index) => <div key={item} className="text-center"><span className="mx-auto flex size-8 items-center justify-center rounded-lg bg-orange-50 font-mono text-[10px] font-bold text-orange-700">{index + 1}</span><span className="mt-1 block text-[9px] font-semibold leading-tight text-slate-600">{item}</span></div>)}</div><SectionLink href="/industry/supply-chain-and-manufacturing-ecosystem">Explore supply chain</SectionLink></Panel></Reveal>
            <Reveal delay={0.03}><Panel number={16} title="Business & industry linkages" subtitle="Connecting companies across the ecosystem"><BulletList items={businessLinkages} columns={2} /></Panel></Reveal>
            <Reveal delay={0.06}><Panel number={17} title="Ecosystem programs" subtitle="Programs by BSS"><BulletList items={ecosystemPrograms} /></Panel></Reveal>
            <Reveal delay={0.09}><Panel number={18} title="Ecosystem intelligence & mapping" subtitle="Mapping Bangladesh's ecosystem"><div id="intelligence" className="grid grid-cols-2 gap-2">{mappingTargets.map((item) => <div key={item} className="flex items-center gap-2 rounded-lg bg-slate-50 p-2"><ChartNetwork className="size-3.5 shrink-0 text-orange-600" aria-hidden="true" /><span className="text-[10px] font-semibold text-foreground">{item}</span></div>)}</div><SectionLink href="/contact">Develop the ecosystem directory</SectionLink></Panel></Reveal>
            <Reveal delay={0.12}><Panel number={19} title="Ecosystem gaps & priorities" subtitle="Identifying what the ecosystem needs"><BulletList items={gaps} columns={2} /><p className="mt-5 rounded-lg bg-emerald-50 px-3 py-2 text-[10px] font-semibold leading-relaxed text-emerald-900">From identifying gaps to developing practical solutions.</p></Panel></Reveal>
          </div>

          <div className="mt-4 grid gap-4 xl:grid-cols-[1.6fr_1fr]">
            <Reveal>
              <Panel number={20} title="Bangladesh semiconductor ecosystem roadmap" subtitle="A phased path to ecosystem maturity">
                <div className="grid gap-3 lg:grid-cols-3">
                  {roadmap.map((phase, index) => (
                    <div key={phase.phase} className="relative rounded-xl border border-orange-200 bg-orange-50/60 p-4">
                      {index < roadmap.length - 1 ? <ArrowRight className="absolute -right-5 top-1/2 z-10 hidden size-5 -translate-y-1/2 text-orange-500 lg:block" aria-hidden="true" /> : null}
                      <p className="font-mono text-[10px] font-bold tracking-[0.12em] text-orange-700 uppercase">{phase.phase}</p>
                      <h3 className="mt-1 text-sm font-extrabold text-foreground">{phase.title}</h3>
                      <p className="text-[10px] font-semibold text-muted-foreground">{phase.detail}</p>
                      <div className="mt-3"><BulletList items={phase.items} /></div>
                    </div>
                  ))}
                </div>
              </Panel>
            </Reveal>
            <Reveal delay={0.06}>
              <Panel number={21} title="How BSS helps develop the ecosystem" subtitle="Connecting, coordinating and enabling" dark>
                <div className="space-y-2.5">
                  {bssRoles.map(([role, description], index) => (
                    <div key={role} className="grid grid-cols-[1.75rem_4.5rem_1fr] items-start gap-2 rounded-lg bg-white/[0.05] p-2.5">
                      <span className="flex size-7 items-center justify-center rounded-md bg-orange-500/15 font-mono text-[9px] font-bold text-orange-300">{index + 1}</span>
                      <span className="pt-1 text-[11px] font-bold text-white">{role}</span>
                      <span className="pt-1 text-[10px] leading-relaxed text-slate-300">{description}</span>
                    </div>
                  ))}
                </div>
              </Panel>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="bg-white py-14 sm:py-20">
        <Container>
          <Reveal>
            <div className="relative isolate overflow-hidden rounded-[1.75rem] bg-[#10243e] p-7 text-white shadow-[0_28px_80px_rgb(18_42_77_/_0.24)] sm:p-10 lg:p-12">
              <div aria-hidden="true" className="absolute -right-20 -top-20 size-80 rounded-full border border-orange-400/20" />
              <div aria-hidden="true" className="absolute -bottom-40 right-24 size-80 rounded-full bg-orange-500/10 blur-3xl" />
              <div className="relative grid items-end gap-8 lg:grid-cols-[1fr_auto]">
                <div className="max-w-3xl">
                  <p className="text-xs font-bold tracking-[0.18em] text-orange-300 uppercase">Together, we can build Bangladesh&apos;s semiconductor ecosystem</p>
                  <h2 className="mt-3 font-display text-3xl font-bold leading-tight tracking-[-0.04em] sm:text-4xl">A globally competitive industry requires more than companies. It requires connected institutions, skilled people, research, capital, infrastructure, policy and international partnerships.</h2>
                </div>
                <div className="flex flex-wrap gap-2 lg:max-w-xs lg:justify-end">
                  <Link href="/industry" className="inline-flex h-10 items-center gap-2 rounded-lg bg-orange-500 px-4 text-xs font-semibold text-white hover:bg-orange-400">Explore the ecosystem <ArrowRight className="size-3.5" aria-hidden="true" /></Link>
                  <Link href="/contact" className="inline-flex h-10 items-center gap-2 rounded-lg border border-white/20 px-4 text-xs font-semibold text-white hover:border-orange-300 hover:bg-white/5">Partner with BSS <ArrowRight className="size-3.5" aria-hidden="true" /></Link>
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
