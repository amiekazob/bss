import Image from "next/image";
import Link from "next/link";
import type { Route } from "next";
import {
  ArrowRight,
  BarChart3,
  Building2,
  CircuitBoard,
  Cpu,
  FlaskConical,
  Globe,
  Handshake,
  Landmark,
  Network,
  Rocket,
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
  description?: string;
  icon: LucideIcon;
};

type CapitalGroup = {
  title: string;
  items: readonly string[];
};

const whyBangladesh: IconItem[] = [
  { title: "Engineering talent", description: "Large pool of skilled engineers and researchers", icon: UsersRound },
  { title: "Competitive costs", description: "Cost-efficient operations and engineering services", icon: BarChart3 },
  { title: "Growing ecosystem", description: "Expanding electronics and technology industry", icon: CircuitBoard },
  { title: "Strategic location", description: "Gateway to South Asia and global markets", icon: Globe },
  { title: "Emerging capabilities", description: "IC design, testing, packaging and related strengths", icon: Cpu },
  { title: "R&D potential", description: "Strong universities and research base", icon: FlaskConical },
  { title: "Export potential", description: "Opportunities to access regional and global markets", icon: Rocket },
  { title: "Policy support", description: "Government incentives and investment facilitation", icon: Landmark },
];

const businessOpportunities = [
  "IC design and engineering",
  "Testing and validation",
  "Packaging and OSAT",
  "Electronics manufacturing",
  "Materials and components",
  "Equipment and engineering services",
  "R&D and technology centers",
  "Industrial and digital infrastructure",
  "Supply chain and logistics",
  "Technology services",
  "Component manufacturing",
];

const investmentOpportunities = [
  "Design and engineering centers",
  "Testing facilities",
  "Packaging and OSAT projects",
  "Electronics manufacturing",
  "R&D centers",
  "Materials and components",
  "Equipment and industrial services",
  "Industrial infrastructure projects",
  "Expansion and modernization projects",
  "Technology and innovation projects",
];

const fdiItems = [
  "Greenfield investment",
  "Joint ventures",
  "Strategic foreign investment",
  "Technology manufacturing",
  "Global R&D centers",
  "Technology partnerships",
  "Regional supply-chain partnerships",
  "Cross-border business development",
];

const globalCapital = [
  "International hedge funds",
  "Private equity funds",
  "Venture capital funds",
  "Growth equity funds",
  "Sovereign wealth funds",
  "Family offices",
  "Global asset managers",
  "Pension and insurance funds",
  "Strategic corporate investors",
  "Development finance institutions",
  "International banks",
  "Private credit and infrastructure funds",
];

const capitalGroups: CapitalGroup[] = [
  { title: "Institutional capital", items: ["Global asset managers", "Pension funds", "Insurance companies", "Endowment funds", "Institutional investors"] },
  { title: "Alternative capital", items: ["International hedge funds", "Private equity", "Venture capital", "Private credit", "Infrastructure funds", "Special situations funds", "Opportunistic capital"] },
  { title: "Sovereign & strategic capital", items: ["Sovereign wealth funds", "Sovereign investment entities", "Government-backed funds", "Strategic corporate investors"] },
  { title: "Private capital", items: ["Family offices", "High-net-worth investors", "Angel investors", "Strategic private investors"] },
];

const financialInstitutions = [
  "Commercial banks",
  "International banks",
  "Investment banks",
  "Development banks",
  "Non-bank financial institutions",
  "Export credit agencies",
  "Development finance institutions",
];

const financingSolutions = [
  "Project finance",
  "Equipment finance",
  "Asset finance",
  "Working capital",
  "Trade finance",
  "Export finance",
  "Supply chain finance",
  "Corporate finance",
  "Structured finance",
];

const islamicFinance = [
  "Islamic banking",
  "Shariah-compliant investment",
  "Sukuk (Islamic bonds)",
  "Islamic project finance",
  "Islamic investment funds",
  "Shariah-compliant corporate financing",
];

const developmentFinance = [
  "Development finance institutions",
  "Government-backed funds",
  "Innovation and technology funds",
  "Public investment programs",
  "Export development finance",
  "International development finance",
  "Matching funds",
  "Blended finance",
];

const growthStages = [
  { title: "Early stage", items: ["Grants", "Angel capital", "Venture capital"], icon: Rocket, color: "bg-emerald-700" },
  { title: "Growth stage", items: ["Growth equity", "Corporate investment", "Private equity"], icon: TrendingNode, color: "bg-blue-700" },
  { title: "Expansion stage", items: ["Bank finance", "Project finance", "Private credit", "Strategic investment"], icon: Building2, color: "bg-violet-700" },
  { title: "Large-scale development", items: ["Infrastructure funds", "Institutional capital", "Sovereign capital", "FDI and joint ventures"], icon: Globe, color: "bg-orange-600" },
] as const;

const strategicPartnerships = [
  "Company-to-company",
  "International company-to-Bangladesh company",
  "Investor-to-business",
  "Technology provider-to-manufacturer",
  "Equipment provider-to-facility",
  "Bank-to-industrial project",
  "Research institution-to-industry",
  "Corporate-to-technology venture",
  "Foreign investor-to-local partner",
];

const jointVentures = [
  "Equity joint ventures",
  "Strategic alliances",
  "Technology transfer",
  "Technology licensing",
  "Co-development",
  "Contract manufacturing",
  "R&D partnerships",
  "Manufacturing partnerships",
  "Supply-chain partnerships",
  "Cross-border technology collaboration",
];

const businessExpansion = [
  "Market entry",
  "Local partnerships",
  "Production and operations",
  "Supply chain integration",
  "Capacity expansion",
  "New markets",
  "Export development",
  "Regional expansion",
  "Global growth",
];

const commercialOpportunities = [
  "Supplier-buyer connections",
  "Technology sourcing",
  "Manufacturing partnerships",
  "Contract manufacturing",
  "Distribution partnerships",
  "Technology licensing",
  "Corporate procurement",
  "Strategic sourcing",
  "International business matching",
];

const globalMarket = [
  "Export development",
  "International customers",
  "Global supply chains",
  "Regional market access",
  "Cross-border partnerships",
  "International distribution",
  "Global manufacturing relationships",
  "Strategic international alliances",
];

const governmentSupport = [
  "Investment incentives",
  "Tax measures",
  "Import and export policies",
  "Industrial and economic zones",
  "Technology parks",
  "Regulatory facilitation",
  "Public-private partnerships",
  "Government investment programs",
];

const facilitation = [
  "Information and intelligence",
  "Opportunity identification",
  "Stakeholder connections",
  "Partner identification",
  "Industry engagement",
  "Ecosystem navigation",
  "Post-investment engagement",
];

const intelligence = [
  "Market and industry trends",
  "Investment and FDI trends",
  "Regional landscape",
  "Industry economics",
  "Supply-chain intelligence",
  "Market opportunities",
  "Technology investment trends",
  "Business environment",
  "Risks and opportunity analysis",
];

const portalInvestment = ["Manufacturing projects", "OSAT and packaging projects", "Testing facilities", "R&D technology projects", "Industrial infrastructure"];
const portalBusiness = ["Joint ventures", "Strategic partnerships", "Technology partnerships", "Supplier partnerships", "Contract manufacturing", "Licensing and IP collaboration"];

const networkGroups: CapitalGroup[] = [
  { title: "Investor network", items: ["Institutional investors", "Hedge funds", "Private equity", "Venture capital", "Sovereign wealth funds", "Family offices", "Strategic investors"] },
  { title: "Business network", items: ["Semiconductor companies", "Electronics manufacturers", "Design houses", "Technology companies", "Equipment providers", "Materials suppliers", "Logistics companies", "Technology service organizations"] },
  { title: "Financial network", items: ["Banks and financial institutions", "Investment banks", "Development finance institutions", "Development banks", "Export finance institutions", "Private credit providers"] },
];

const eventFormats = [
  { title: "Investment forums", icon: Landmark },
  { title: "Semiconductor summits", icon: Cpu },
  { title: "Investor roundtables", icon: UsersRound },
  { title: "FDI forums", icon: Globe },
  { title: "B2B meetings", icon: Handshake },
  { title: "Business delegations", icon: Building2 },
  { title: "Roadshows", icon: Rocket },
];

function TrendingNode(props: React.ComponentProps<typeof BarChart3>) {
  return <BarChart3 {...props} />;
}

function splitPrinciple(value: string) {
  const separator = value.indexOf(":");
  return separator === -1
    ? { title: value, description: "" }
    : { title: value.slice(0, separator), description: value.slice(separator + 1).trim() };
}

function AtlasPanel({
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
          ? "border-white/10 bg-[#0d213b] text-white shadow-[0_18px_50px_rgb(18_42_77_/_0.18)]"
          : "border-navy-900/10 bg-white text-foreground shadow-[0_10px_35px_rgb(18_42_77_/_0.06)]",
        className,
      )}
    >
      <div
        aria-hidden="true"
        className={cn(
          "absolute right-0 top-0 size-28 opacity-45 [background-image:linear-gradient(rgb(249_115_22_/_0.12)_1px,transparent_1px),linear-gradient(90deg,rgb(249_115_22_/_0.12)_1px,transparent_1px)] [background-size:1rem_1rem] [mask-image:linear-gradient(225deg,black,transparent_72%)]",
          dark && "opacity-70",
        )}
      />
      <header className="relative flex items-start gap-3">
        <span className={cn("flex size-7 shrink-0 items-center justify-center rounded-full font-mono text-[10px] font-bold", dark ? "bg-orange-500 text-white" : "bg-[#0d213b] text-white")}>{number}</span>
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

function MiniLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href as Route} className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-orange-700 transition-colors hover:text-orange-500">
      {children} <ArrowRight className="size-3.5" aria-hidden="true" />
    </Link>
  );
}

function CapitalNetworkVisual() {
  const nodes = [
    { x: 270, y: 36, title: "Investors", icon: UsersRound },
    { x: 470, y: 124, title: "Partnerships", icon: Handshake },
    { x: 460, y: 304, title: "Innovation", icon: Rocket },
    { x: 264, y: 382, title: "Growth", icon: BarChart3 },
    { x: 72, y: 298, title: "Capital", icon: Landmark },
  ];
  return (
    <svg viewBox="0 0 540 420" className="mx-auto w-full max-w-xl" role="img" aria-label="Connected investment, capital, partnership, innovation and growth diagram">
      <defs>
        <radialGradient id="investment-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fb923c" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#fb923c" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="270" cy="210" r="188" fill="url(#investment-glow)" />
      <g fill="none" stroke="#fb923c" strokeOpacity="0.45" strokeWidth="1.5" strokeDasharray="5 8">
        {nodes.map((node) => <path key={node.title} d={`M 270 210 L ${node.x} ${node.y}`} />)}
        <circle cx="270" cy="210" r="154" />
      </g>
      {nodes.map((node) => {
        const Icon = node.icon;
        return (
          <g key={node.title}>
            <circle cx={node.x} cy={node.y} r="34" fill="#102b4b" stroke="#fdba74" strokeWidth="1.5" />
            <foreignObject x={node.x - 10} y={node.y - 13} width="20" height="20"><Icon className="size-5 text-orange-300" /></foreignObject>
            <text x={node.x} y={node.y + 55} textAnchor="middle" fill="#fed7aa" fontSize="10" fontWeight="700">{node.title.toUpperCase()}</text>
          </g>
        );
      })}
      <g transform="translate(196 136)">
        <rect width="148" height="148" rx="24" fill="#102b4b" stroke="#fb923c" strokeWidth="3" />
        <rect x="10" y="10" width="128" height="128" rx="18" fill="none" stroke="#fed7aa" strokeOpacity="0.35" />
        <g stroke="#fb923c" strokeWidth="3.5" strokeLinecap="round">
          <path d="M 30 0V-13M55 0V-13M80 0V-13M105 0V-13M30 148v13M55 148v13M80 148v13M105 148v13M0 30H-13M0 55H-13M0 80H-13M0 105H-13M148 30h13M148 55h13M148 80h13M148 105h13" />
        </g>
        <path d="M 42 90 L 42 61 L 65 44 L 105 58 L 105 94 L 84 109 L 57 106 Z" fill="none" stroke="#fed7aa" strokeWidth="2" strokeLinejoin="round" />
        <path d="M 62 80 L 76 64 L 91 80 L 76 94 Z" fill="#fb923c" />
        <text x="74" y="127" textAnchor="middle" fill="#fff" fontSize="8" fontWeight="800">ECOSYSTEM</text>
      </g>
    </svg>
  );
}

function FlowStack() {
  const layers = [
    { label: "Public capital", color: "bg-emerald-700" },
    { label: "Development finance", color: "bg-blue-700" },
    { label: "Private capital", color: "bg-violet-700" },
    { label: "Corporate / strategic investment", color: "bg-orange-600" },
  ];
  return (
    <div className="space-y-2">
      {layers.map((layer, index) => (
        <div key={layer.label}>
          <div className={cn("rounded-md px-3 py-2 text-center text-[11px] font-bold text-white", layer.color)}>{layer.label}</div>
          {index < layers.length - 1 ? <span className="mx-auto my-1 block text-center text-sm font-bold text-orange-600">+</span> : null}
        </div>
      ))}
      <span className="mx-auto my-1 block text-center text-sm font-bold text-orange-600">=</span>
      <div className="rounded-md bg-[#0d213b] px-3 py-2 text-center text-[11px] font-bold text-white">Industrial and technology projects</div>
    </div>
  );
}

function NumberedList({ items }: { items: readonly string[] }) {
  return (
    <ol className="space-y-2.5">
      {items.map((item, index) => (
        <li key={item} className="flex items-center gap-2.5">
          <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-[#0d213b] font-mono text-[9px] font-bold text-white">{index + 1}</span>
          <span className="text-xs font-semibold leading-snug text-slate-700">{item}</span>
        </li>
      ))}
    </ol>
  );
}

export function InvestmentBusinessDevelopmentPage({ programme }: { programme: ProgrammePage }) {
  const [approach, landscape] = programme.sections;

  return (
    <>
      <section className="relative isolate overflow-hidden bg-[#0d213b] text-white">
        <div className="absolute inset-y-0 right-0 w-full lg:w-[62%]">
          <Image src="/images/slider-6.jpg" alt="Global technology network representing international investment" fill priority sizes="(min-width: 1024px) 62vw, 100vw" className="object-cover" />
          <div className="absolute inset-0 bg-[#0d213b]/75 lg:bg-gradient-to-r lg:from-[#0d213b] lg:via-[#0d213b]/45 lg:to-[#0d213b]/20" />
        </div>
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-[#0d213b] via-[#0d213b]/95 to-transparent" />
        <div aria-hidden="true" className="absolute inset-0 opacity-30 [background-image:linear-gradient(rgb(255_255_255_/_0.06)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255_/_0.06)_1px,transparent_1px)] [background-size:2.5rem_2.5rem] [mask-image:linear-gradient(90deg,black,transparent_78%)]" />
        <Container className="relative py-14 sm:py-20 lg:py-24">
          <div className="[&_a]:!text-slate-300 [&_a:hover]:!text-white [&_span]:!text-slate-200 [&_svg]:!text-slate-500">
            <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Industry & Ecosystem", href: "/industry" }, { label: programme.title }]} />
          </div>
          <div className="mt-10 grid items-center gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <Reveal className="max-w-3xl">
              <p className="text-xs font-bold tracking-[0.18em] text-orange-300 uppercase">Investment & business</p>
              <h1 className="mt-4 font-display text-4xl font-bold leading-[0.98] tracking-[-0.05em] text-balance sm:text-5xl lg:text-6xl">{programme.title}</h1>
              <p className="mt-5 text-lg font-semibold leading-relaxed text-orange-200 sm:text-xl">Invest. Partner. Build. Grow.</p>
              <p className="mt-3 max-w-2xl text-base font-semibold leading-relaxed text-slate-100">Connecting capital, businesses and global opportunities across Bangladesh&apos;s semiconductor ecosystem.</p>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-200 sm:text-base">{programme.description}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#investment-atlas" className="inline-flex h-11 items-center gap-2 rounded-lg bg-orange-500 px-5 text-sm font-semibold text-white transition-colors hover:bg-orange-400 focus-visible:ring-2 focus-visible:ring-white">Explore investment opportunities <ArrowRight className="size-4" aria-hidden="true" /></a>
                <a href="#business-opportunities" className="inline-flex h-11 items-center gap-2 rounded-lg border border-white/30 px-5 text-sm font-semibold text-white transition-colors hover:border-orange-300 hover:bg-white/5 focus-visible:ring-2 focus-visible:ring-white">Explore business opportunities <ArrowRight className="size-4" aria-hidden="true" /></a>
              </div>
            </Reveal>
            <Reveal delay={0.1} className="hidden lg:block"><CapitalNetworkVisual /></Reveal>
          </div>
        </Container>
      </section>

      <section className="border-b border-border bg-white py-12 sm:py-16">
        <Container>
          <Reveal>
            <div className="grid gap-5 rounded-[1.4rem] border border-orange-200/70 bg-orange-50/60 p-5 lg:grid-cols-[16rem_1fr] lg:items-center">
              <div>
                <p className="text-[10px] font-bold tracking-[0.16em] text-orange-700 uppercase">Existing BSS framework</p>
                <h2 className="mt-1 text-xl font-extrabold tracking-tight text-foreground">{approach.heading}</h2>
              </div>
              <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
                {approach.bullets?.map((item, index) => {
                  const principle = splitPrinciple(item);
                  return <div key={item} className="rounded-lg bg-white px-3 py-3 shadow-sm"><span className="font-mono text-[9px] font-bold text-orange-700">0{index + 1}</span><p className="mt-1 text-xs font-bold text-foreground">{principle.title}</p><p className="mt-1 text-[10px] leading-relaxed text-muted-foreground">{principle.description}</p></div>;
                })}
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.05}>
            <div className="mt-4 grid gap-4 rounded-[1.25rem] border border-navy-900/10 bg-white p-5 sm:grid-cols-[14rem_1fr] sm:items-center">
              <div><p className="text-[10px] font-bold tracking-[0.16em] text-orange-700 uppercase">Investment scope</p><h2 className="mt-1 text-base font-extrabold text-foreground">{landscape.heading}</h2></div>
              <div className="flex flex-wrap gap-2">{landscape.bullets?.map((item) => <span key={item} className="rounded-md border border-orange-200 bg-orange-50 px-2.5 py-1.5 text-[11px] font-semibold text-orange-900">{item}</span>)}</div>
            </div>
          </Reveal>
        </Container>
      </section>

      <section id="investment-atlas" className="scroll-mt-28 bg-slate-50 py-14 sm:py-20">
        <Container>
          <Reveal>
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-xs font-bold tracking-[0.18em] text-orange-700 uppercase">Bangladesh investment and business atlas</p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">Capital, capability and commercial opportunity in one system</h2>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">Twenty-one connected modules map the investment context, capital pathways, partnerships, market access and ecosystem support required for long-term growth.</p>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-4 xl:grid-cols-[1.35fr_0.8fr_0.8fr]">
            <Reveal>
              <AtlasPanel number={1} title="Why invest and do business in Bangladesh?" subtitle="An emerging semiconductor and technology context">
                <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
                  {whyBangladesh.map((item) => {
                    const Icon = item.icon;
                    return <div key={item.title} className="rounded-lg border border-border bg-slate-50 p-3 text-center"><Icon className="mx-auto size-5 text-orange-700" aria-hidden="true" /><p className="mt-2 text-[11px] font-bold leading-tight text-foreground">{item.title}</p><p className="mt-1 text-[9px] leading-relaxed text-muted-foreground">{item.description}</p></div>;
                  })}
                </div>
              </AtlasPanel>
            </Reveal>
            <Reveal delay={0.05}>
              <AtlasPanel number={2} title="Business opportunities" subtitle="Where businesses can participate">
                <BulletList items={businessOpportunities} />
                <MiniLink href="#business-opportunities">Explore all business opportunities</MiniLink>
              </AtlasPanel>
            </Reveal>
            <Reveal delay={0.1}>
              <AtlasPanel number={3} title="Investment opportunities" subtitle="Areas for long-term investment">
                <BulletList items={investmentOpportunities} />
                <MiniLink href="#opportunity-portal">Explore all investment opportunities</MiniLink>
              </AtlasPanel>
            </Reveal>
          </div>

          <div id="business-opportunities" className="mt-4 scroll-mt-28 grid gap-4 xl:grid-cols-[1.2fr_0.9fr_0.9fr]">
            <Reveal>
              <AtlasPanel number={4} title="Foreign direct investment and global capital" subtitle="Connecting global investors with Bangladesh's semiconductor opportunities" dark>
                <div className="grid gap-5 lg:grid-cols-[1fr_0.95fr] lg:items-center">
                  <BulletList items={fdiItems} light />
                  <CapitalNetworkVisual />
                </div>
                <div className="mt-5 border-t border-white/10 pt-4"><p className="text-[10px] font-bold tracking-[0.14em] text-orange-300 uppercase">Global capital we seek to engage</p><div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">{globalCapital.map((item) => <div key={item} className="rounded-md bg-white/[0.06] px-2 py-2 text-center text-[9px] font-semibold leading-snug text-slate-200">{item}</div>)}</div></div>
              </AtlasPanel>
            </Reveal>
            <Reveal delay={0.05}>
              <AtlasPanel number={5} title="Global institutional and alternative capital" subtitle="Capital across investment mandates">
                <div className="space-y-3">
                  {capitalGroups.map((group) => <div key={group.title} className="rounded-lg bg-slate-50 p-3"><p className="text-[11px] font-bold text-orange-700">{group.title}</p><div className="mt-2"><BulletList items={group.items} columns={2} /></div></div>)}
                </div>
              </AtlasPanel>
            </Reveal>
            <Reveal delay={0.1}>
              <AtlasPanel number={6} title="Banking and financial ecosystem" subtitle="Building financial infrastructure for industry growth">
                <div className="rounded-xl bg-[#0d213b] p-4 text-white"><Landmark className="size-8 text-orange-300" aria-hidden="true" /><p className="mt-2 text-xs font-bold">Financial institutions</p><div className="mt-3"><BulletList items={financialInstitutions} light /></div></div>
                <div className="mt-5"><p className="mb-3 text-[10px] font-bold tracking-[0.14em] text-orange-700 uppercase">Financing solutions</p><BulletList items={financingSolutions} columns={2} /></div>
              </AtlasPanel>
            </Reveal>
          </div>

          <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            <Reveal><AtlasPanel number={7} title="Islamic finance" subtitle="Shariah-compliant solutions for business and industry growth"><Landmark className="mb-5 size-11 text-emerald-700" aria-hidden="true" /><BulletList items={islamicFinance} /></AtlasPanel></Reveal>
            <Reveal delay={0.04}><AtlasPanel number={8} title="Development and public finance" subtitle="Mobilizing public and development capital for strategic projects"><Building2 className="mb-5 size-11 text-blue-700" aria-hidden="true" /><BulletList items={developmentFinance} /></AtlasPanel></Reveal>
            <Reveal delay={0.08}><AtlasPanel number={9} title="Blended finance" subtitle="Combining public and private capital to unlock large-scale opportunities"><FlowStack /></AtlasPanel></Reveal>
            <Reveal delay={0.12}><AtlasPanel number={10} title="Capital for every stage of growth" subtitle="The right capital at the right stage"><div className="grid gap-2">{growthStages.map((stage) => { const Icon = stage.icon; return <div key={stage.title} className="grid grid-cols-[7.25rem_1fr] gap-3 rounded-lg border border-border bg-slate-50 p-2.5"><div className={cn("flex flex-col items-center justify-center rounded-md p-2 text-center text-white", stage.color)}><Icon className="size-4" aria-hidden="true" /><span className="mt-1 text-[9px] font-bold leading-tight">{stage.title}</span></div><BulletList items={stage.items} /></div>; })}</div></AtlasPanel></Reveal>
          </div>

          <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-5">
            <Reveal><AtlasPanel number={11} title="Strategic partnerships" subtitle="Creating value through collaboration"><BulletList items={strategicPartnerships} /></AtlasPanel></Reveal>
            <Reveal delay={0.03}><AtlasPanel number={12} title="Joint ventures and technology partnerships" subtitle="Mobilizing international and domestic collaboration"><BulletList items={jointVentures} /></AtlasPanel></Reveal>
            <Reveal delay={0.06}><AtlasPanel number={13} title="Business expansion" subtitle="Enter, expand and scale your business in Bangladesh"><Rocket className="mb-4 size-10 text-emerald-700" aria-hidden="true" /><BulletList items={businessExpansion} /></AtlasPanel></Reveal>
            <Reveal delay={0.09}><AtlasPanel number={14} title="B2B and commercial opportunities" subtitle="Connect with the right partners across the ecosystem"><Network className="mb-4 size-10 text-blue-700" aria-hidden="true" /><BulletList items={commercialOpportunities} /></AtlasPanel></Reveal>
            <Reveal delay={0.12}><AtlasPanel number={15} title="Market entry and globalization" subtitle="From Bangladesh to global markets"><Globe className="mb-4 size-10 text-orange-700" aria-hidden="true" /><BulletList items={globalMarket} /></AtlasPanel></Reveal>
          </div>

          <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            <Reveal><AtlasPanel number={16} title="Government and investment support" subtitle="Ecosystem information and connections"><p className="mb-4 text-[10px] leading-relaxed text-muted-foreground">Official approvals and services are provided by relevant authorities.</p><BulletList items={governmentSupport} /></AtlasPanel></Reveal>
            <Reveal delay={0.04}><AtlasPanel number={17} title="Investment facilitation" subtitle="From opportunity identification to ecosystem integration"><NumberedList items={facilitation} /></AtlasPanel></Reveal>
            <Reveal delay={0.08}><AtlasPanel number={18} title="Investment and business intelligence" subtitle="Data, insights and analysis for better decisions"><BarChart3 className="mb-4 size-10 text-orange-700" aria-hidden="true" /><BulletList items={intelligence} /></AtlasPanel></Reveal>
            <Reveal delay={0.12}><AtlasPanel number={19} title="Investment and business opportunity portal" subtitle="Discover opportunity areas and connect">
              <div id="opportunity-portal" className="scroll-mt-28"><p className="rounded-md bg-blue-700 px-3 py-2 text-[10px] font-bold text-white">Investment opportunities</p><div className="mt-2 grid grid-cols-2 gap-2">{portalInvestment.map((item) => <div key={item} className="rounded-lg bg-slate-50 p-2 text-center text-[9px] font-semibold leading-tight text-foreground">{item}</div>)}</div><p className="mt-4 rounded-md bg-violet-700 px-3 py-2 text-[10px] font-bold text-white">Business opportunities</p><div className="mt-2 grid grid-cols-2 gap-2">{portalBusiness.map((item) => <div key={item} className="rounded-lg bg-slate-50 p-2 text-center text-[9px] font-semibold leading-tight text-foreground">{item}</div>)}</div><MiniLink href="/contact">Explore opportunities</MiniLink></div>
            </AtlasPanel></Reveal>
          </div>

          <div className="mt-4 grid gap-4 xl:grid-cols-[1.35fr_0.8fr_0.85fr]">
            <Reveal>
              <AtlasPanel number={20} title="Investor and business network" subtitle="A strong network for a stronger ecosystem">
                <div className="grid gap-3 md:grid-cols-3">
                  {networkGroups.map((group) => <div key={group.title} className="rounded-xl border border-border bg-slate-50 p-3"><p className="text-[11px] font-bold text-orange-700">{group.title}</p><div className="mt-3"><BulletList items={group.items} /></div></div>)}
                </div>
              </AtlasPanel>
            </Reveal>
            <Reveal delay={0.05}>
              <AtlasPanel number={21} title="Investment and business events" subtitle="Bringing the ecosystem together">
                <div className="grid grid-cols-2 gap-2">
                  {eventFormats.map((event) => { const Icon = event.icon; return <div key={event.title} className="flex min-h-20 flex-col items-center justify-center rounded-lg border border-border bg-slate-50 p-2 text-center"><Icon className="size-5 text-orange-700" aria-hidden="true" /><span className="mt-2 text-[10px] font-semibold leading-tight text-foreground">{event.title}</span></div>; })}
                </div>
              </AtlasPanel>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="relative isolate flex h-full flex-col justify-between overflow-hidden rounded-[1.35rem] bg-[#0d213b] p-6 text-white shadow-[0_18px_50px_rgb(18_42_77_/_0.18)]">
                <Image src="/images/slider-6.jpg" alt="" fill sizes="(min-width: 1280px) 30vw, 100vw" className="-z-20 object-cover opacity-20" />
                <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-br from-[#0d213b] via-[#0d213b]/95 to-[#0d213b]/60" />
                <div><p className="text-xs font-bold tracking-[0.18em] text-orange-300 uppercase">Invest. Partner. Build. Grow.</p><h2 className="mt-3 font-display text-3xl font-bold leading-tight tracking-[-0.04em]">Be part of Bangladesh&apos;s semiconductor future.</h2><p className="mt-4 text-sm leading-relaxed text-slate-300">Whether you are an investor, financial institution, business, technology provider or international partner, connect with opportunities in Bangladesh&apos;s growing semiconductor ecosystem.</p></div>
                <div className="mt-7 flex flex-wrap gap-2"><a href="#investment-atlas" className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-orange-500 px-3 text-[11px] font-semibold text-white hover:bg-orange-400">Explore investment opportunities <ArrowRight className="size-3" aria-hidden="true" /></a><a href="#business-opportunities" className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-white/25 px-3 text-[11px] font-semibold text-white hover:border-orange-300 hover:bg-white/5">Explore business opportunities <ArrowRight className="size-3" aria-hidden="true" /></a><Link href="/contact" className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-white/25 px-3 text-[11px] font-semibold text-white hover:border-orange-300 hover:bg-white/5">Contact BSS <ArrowRight className="size-3" aria-hidden="true" /></Link></div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="bg-white pb-14 pt-2 sm:pb-20">
        <Container>
          <Reveal>
            <div className="relative isolate overflow-hidden rounded-[1.75rem] bg-[#0d213b] p-7 text-white shadow-[0_28px_80px_rgb(18_42_77_/_0.24)] sm:p-10 lg:p-12">
              <div aria-hidden="true" className="absolute -right-20 -top-20 size-80 rounded-full border border-orange-400/20" />
              <div aria-hidden="true" className="absolute -bottom-40 right-24 size-80 rounded-full bg-orange-500/10 blur-3xl" />
              <div className="relative grid items-end gap-8 lg:grid-cols-[1fr_auto]">
                <div className="max-w-3xl">
                  <p className="text-xs font-bold tracking-[0.18em] text-orange-300 uppercase">A connected investment ecosystem</p>
                  <h2 className="mt-3 font-display text-3xl font-bold leading-tight tracking-[-0.04em] sm:text-4xl">Investment follows capability, collaboration and credible long-term opportunity.</h2>
                  <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-300">BSS helps strengthen the connections among capital, technology, talent, industry, research and global markets needed to grow Bangladesh&apos;s semiconductor ecosystem.</p>
                </div>
                <div className="flex flex-wrap gap-2 lg:max-w-sm lg:justify-end"><Link href="/contact" className="inline-flex h-10 items-center gap-2 rounded-lg bg-orange-500 px-4 text-xs font-semibold text-white hover:bg-orange-400"><Handshake className="size-3.5" aria-hidden="true" /> Partner with BSS</Link><a href="#investment-atlas" className="inline-flex h-10 items-center gap-2 rounded-lg border border-white/25 px-4 text-xs font-semibold text-white hover:border-orange-300 hover:bg-white/5">Explore the atlas <ArrowRight className="size-3.5" aria-hidden="true" /></a></div>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
