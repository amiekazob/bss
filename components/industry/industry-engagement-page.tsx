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
  GraduationCap,
  Handshake,
  Landmark,
  MapPin,
  MessageCircle,
  Network,
  Presentation,
  Rocket,
  UsersRound,
  type LucideIcon,
} from "lucide-react";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { Container } from "@/components/site/container";
import { Reveal } from "@/components/site/reveal";
import { getArticlesByCategory } from "@/content/articles";
import type { Article, ProgrammePage } from "@/content/schema";
import { getPublishedEvents } from "@/lib/content";
import { formatDate } from "@/lib/format";

type IconItem = {
  title: string;
  description: string;
  icon: LucideIcon;
};

const ecosystemStakeholders: IconItem[] = [
  {
    title: "Industry",
    description: "Companies, manufacturers, design houses and suppliers",
    icon: Factory,
  },
  {
    title: "Academia",
    description: "Universities, laboratories, educators and researchers",
    icon: GraduationCap,
  },
  {
    title: "Government",
    description: "Policymakers, regulators and public institutions",
    icon: Landmark,
  },
  {
    title: "Professionals",
    description: "Engineers, scientists, technology professionals and leaders",
    icon: UsersRound,
  },
  {
    title: "Investors & entrepreneurs",
    description: "Investors, founders and technology ventures",
    icon: BarChart3,
  },
];

const engagementDetails = [
  {
    description: "Sharing industry experience, technology insight, and practical knowledge.",
    icon: Presentation,
  },
  {
    description: "Convening focused discussion on technological, workforce, and industry challenges.",
    icon: MessageCircle,
  },
  {
    description: "Connecting the community with specialist perspectives and professional experience.",
    icon: UsersRound,
  },
  {
    description: "Creating space for universities and industry to identify shared priorities.",
    icon: Handshake,
  },
  {
    description: "Building sustained relationships across the semiconductor community.",
    icon: Network,
  },
  {
    description: "Providing visibility for relevant technologies, capabilities, and ideas.",
    icon: CircuitBoard,
  },
] as const;

const partnerIcons: LucideIcon[] = [
  Cpu,
  CircuitBoard,
  Factory,
  Building2,
  FlaskConical,
  Rocket,
  GraduationCap,
  UsersRound,
];

const articleImages = [
  "/images/slider-5.jpg",
  "/images/slider-6.jpg",
  "/images/slider-2.jpg",
] as const;

function splitPrinciple(value: string) {
  const separator = value.indexOf(":");
  return separator === -1
    ? { title: value, description: "" }
    : { title: value.slice(0, separator), description: value.slice(separator + 1).trim() };
}

function EngagementCard({ item, description, icon: Icon }: { item: string; description: string; icon: LucideIcon }) {
  return (
    <article className="group flex h-full gap-4 rounded-2xl border border-navy-900/10 bg-white p-5 shadow-[0_10px_32px_rgb(18_42_77_/_0.06)] transition-all hover:-translate-y-1 hover:border-orange-300 hover:shadow-[0_18px_40px_rgb(249_115_22_/_0.1)] sm:p-6">
      <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-orange-700 transition-colors group-hover:bg-orange-500 group-hover:text-white">
        <Icon className="size-6" aria-hidden="true" />
      </span>
      <div className="flex min-w-0 flex-1 flex-col">
        <h3 className="text-base font-extrabold leading-snug text-foreground">{item}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{description}</p>
        <a href="#partner-network" className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-orange-700">
          Explore <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}

function ArticleRow({ article, image }: { article: Article; image: string }) {
  return (
    <Link
      href={`/news/${article.slug}` as Route}
      className="group grid grid-cols-[6.25rem_1fr] gap-4 rounded-xl border border-transparent p-2 transition-colors hover:border-orange-200 hover:bg-orange-50/50 sm:grid-cols-[8rem_1fr]"
    >
      <span className="relative min-h-24 overflow-hidden rounded-lg bg-slate-200">
        <Image
          src={image}
          alt=""
          fill
          sizes="128px"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </span>
      <span className="py-1">
        <span className="text-[10px] font-bold tracking-[0.14em] text-orange-700 uppercase">{article.kicker}</span>
        <span className="mt-1 block text-sm font-extrabold leading-snug text-foreground group-hover:text-orange-700">{article.title}</span>
        <span className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-muted-foreground">{article.excerpt}</span>
        <span className="mt-2 inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-500">
          <CalendarDays className="size-3" aria-hidden="true" /> {formatDate(article.date)}
        </span>
      </span>
    </Link>
  );
}

function HeroCircuit() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden opacity-50">
      <svg viewBox="0 0 900 460" className="absolute right-0 top-0 h-full w-[70rem] max-w-none">
        <g fill="none" stroke="#fb923c" strokeLinecap="round" opacity="0.34">
          <path d="M900 80H770l-54 54H590M900 150H795l-75 75H620M900 242H810l-48-48H650M900 332H770l-72-72H575" />
          <path d="M620 0v62l-50 50v66M730 0v60l-42 42v65M555 460v-70l58-58v-54M700 460v-58l-46-46v-68" />
        </g>
        <g fill="#fb923c">
          <circle cx="716" cy="134" r="3" />
          <circle cx="720" cy="225" r="3" />
          <circle cx="762" cy="194" r="3" />
          <circle cx="698" cy="260" r="3" />
          <circle cx="570" cy="112" r="3" />
          <circle cx="613" cy="332" r="3" />
        </g>
      </svg>
    </div>
  );
}

export async function IndustryEngagementPage({ programme }: { programme: ProgrammePage }) {
  const [approach, partners, activities] = programme.sections;
  const publishedEvents = await getPublishedEvents();
  const featuredEvent = publishedEvents[0];
  const engagementArticles = [
    getArticlesByCategory("industry")[0],
    getArticlesByCategory("global")[0],
    getArticlesByCategory("research")[0],
  ].filter((article): article is Article => Boolean(article));
  const metrics = [
    { value: approach.bullets?.length ?? 0, label: "Engagement principles", icon: Handshake },
    { value: partners.bullets?.length ?? 0, label: "Potential partner groups", icon: Building2 },
    { value: activities.bullets?.length ?? 0, label: "Engagement activities", icon: MessageCircle },
    { value: publishedEvents.length, label: "Published forum", icon: CalendarDays },
  ];

  return (
    <>
      <section className="relative isolate overflow-hidden bg-[#0d213b] text-white">
        <div className="absolute inset-y-0 right-0 w-full lg:w-[58%]">
          <Image
            src="/images/slider-5.jpg"
            alt="Semiconductor circuitry representing industry engagement"
            fill
            priority
            sizes="(min-width: 1024px) 58vw, 100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-[#0d213b]/78 lg:bg-gradient-to-r lg:from-[#0d213b] lg:via-[#0d213b]/45 lg:to-[#0d213b]/20" />
        </div>
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-[#0d213b] via-[#0d213b]/95 to-transparent" />
        <HeroCircuit />
        <Container className="relative py-14 sm:py-20 lg:py-24">
          <div className="[&_a]:!text-slate-300 [&_a:hover]:!text-white [&_span]:!text-slate-200 [&_svg]:!text-slate-500">
            <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Industry & Ecosystem", href: "/industry" }, { label: programme.title }]} />
          </div>
          <Reveal className="mt-10 max-w-3xl">
            <p className="text-xs font-bold tracking-[0.18em] text-orange-300 uppercase">Industry & ecosystem</p>
            <h1 className="mt-4 font-display text-4xl font-bold leading-[0.98] tracking-[-0.05em] text-balance sm:text-5xl lg:text-6xl">{programme.title}</h1>
            <p className="mt-5 text-lg font-semibold leading-relaxed text-orange-200 sm:text-xl">{programme.tagline}</p>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-200">{programme.description}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact" className="inline-flex h-11 items-center gap-2 rounded-lg bg-orange-500 px-5 text-sm font-semibold text-white transition-colors hover:bg-orange-400 focus-visible:ring-2 focus-visible:ring-white">
                <Handshake className="size-4" aria-hidden="true" /> Partner with BSS
              </Link>
              <a href="#engagement-opportunities" className="inline-flex h-11 items-center gap-2 rounded-lg border border-white/30 px-5 text-sm font-semibold text-white transition-colors hover:border-orange-300 hover:bg-white/5 focus-visible:ring-2 focus-visible:ring-white">
                Explore engagement opportunities <ArrowRight className="size-4" aria-hidden="true" />
              </a>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="border-b border-border bg-white py-14 sm:py-18">
        <Container>
          <Reveal>
            <div className="text-center">
              <p className="text-xs font-bold tracking-[0.18em] text-orange-700 uppercase">A connected value chain</p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">Connecting the semiconductor ecosystem</h2>
              <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">BSS facilitates meaningful engagement across the communities required for sustained semiconductor growth.</p>
            </div>
          </Reveal>
          <div className="relative mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            <div aria-hidden="true" className="absolute left-[9%] right-[9%] top-8 hidden h-px bg-gradient-to-r from-orange-200 via-orange-500 to-orange-200 lg:block" />
            {ecosystemStakeholders.map((stakeholder, index) => {
              const Icon = stakeholder.icon;
              return (
                <Reveal key={stakeholder.title} delay={index * 0.04}>
                  <article className="relative h-full rounded-2xl border border-navy-900/10 bg-white p-4 text-center lg:border-transparent lg:shadow-none">
                    <span className="relative z-10 mx-auto flex size-16 items-center justify-center rounded-full border border-orange-200 bg-orange-50 text-orange-700 shadow-[0_0_0_7px_white]">
                      <Icon className="size-7" aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 text-sm font-extrabold text-foreground">{stakeholder.title}</h3>
                    <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{stakeholder.description}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      <section id="engagement-opportunities" className="scroll-mt-28 bg-slate-50 py-14 sm:py-20">
        <Container>
          <Reveal>
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-xs font-bold tracking-[0.18em] text-orange-700 uppercase">{activities.heading}</p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">How we engage</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">Practical formats for knowledge exchange, dialogue, visibility, and professional connection.</p>
            </div>
          </Reveal>
          <div className="mt-9 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {activities.bullets?.map((item, index) => (
              <Reveal key={item} delay={(index % 3) * 0.05}>
                <EngagementCard item={item} {...engagementDetails[index]} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section id="partner-network" className="scroll-mt-28 border-y border-border bg-white py-14 sm:py-20">
        <Container>
          <div className="grid gap-10 xl:grid-cols-[0.72fr_1.28fr] xl:items-center">
            <Reveal>
              <p className="text-xs font-bold tracking-[0.18em] text-orange-700 uppercase">{partners.heading}</p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">A network built around shared capability</h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">BSS welcomes engagement with organizations across the semiconductor and broader microelectronics ecosystem.</p>
              <Link href="/contact" className="mt-6 inline-flex h-10 items-center gap-2 rounded-lg border border-orange-500 px-4 text-sm font-semibold text-orange-700 transition-colors hover:bg-orange-500 hover:text-white">
                Discuss a partnership <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </Reveal>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {partners.bullets?.map((partner, index) => {
                const Icon = partnerIcons[index];
                return (
                  <Reveal key={partner} delay={(index % 4) * 0.04}>
                    <article className="group flex h-full min-h-32 flex-col items-center justify-center rounded-xl border border-navy-900/10 bg-slate-50 p-4 text-center transition-colors hover:border-orange-300 hover:bg-orange-50">
                      <Icon className="size-6 text-orange-700" aria-hidden="true" />
                      <h3 className="mt-3 text-xs font-bold leading-snug text-foreground">{partner}</h3>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>

          <Reveal>
            <div className="mt-12 rounded-[1.5rem] border border-orange-200/70 bg-orange-50/60 p-5 sm:p-7">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <p className="text-[10px] font-bold tracking-[0.16em] text-orange-700 uppercase">Engagement standard</p>
                  <h2 className="mt-1 text-xl font-extrabold text-foreground">{approach.heading}</h2>
                </div>
                <p className="max-w-xl text-xs leading-relaxed text-muted-foreground">Five principles guide how BSS develops professional, useful, and sustained relationships.</p>
              </div>
              <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
                {approach.bullets?.map((item, index) => {
                  const principle = splitPrinciple(item);
                  return (
                    <article key={item} className="rounded-xl bg-white p-4 shadow-[0_8px_24px_rgb(18_42_77_/_0.06)]">
                      <span className="font-mono text-[10px] font-bold text-orange-700">0{index + 1}</span>
                      <h3 className="mt-2 text-sm font-extrabold text-foreground">{principle.title}</h3>
                      <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{principle.description}</p>
                    </article>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="bg-[#0d213b] text-white">
        <Container className="grid sm:grid-cols-2 lg:grid-cols-4">
          {metrics.map((metric) => {
            const Icon = metric.icon;
            return (
              <div key={metric.label} className="flex items-center gap-4 border-white/10 px-4 py-7 sm:[&:nth-child(even)]:border-l lg:border-l lg:first:border-l-0">
                <Icon className="size-8 shrink-0 text-orange-300" aria-hidden="true" />
                <div>
                  <p className="font-display text-3xl font-bold leading-none text-white">{metric.value}</p>
                  <p className="mt-1 text-xs font-semibold leading-snug text-slate-300">{metric.label}</p>
                </div>
              </div>
            );
          })}
        </Container>
      </section>

      <section className="bg-white py-14 sm:py-20">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr]">
            <Reveal>
              <div className="flex items-end justify-between gap-4 border-b border-border pb-4">
                <div>
                  <p className="text-xs font-bold tracking-[0.18em] text-orange-700 uppercase">Knowledge & updates</p>
                  <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-foreground">Latest from industry engagement</h2>
                </div>
                <Link href="/more/news-updates" className="hidden items-center gap-1.5 text-xs font-bold text-orange-700 sm:inline-flex">View all <ArrowRight className="size-3.5" aria-hidden="true" /></Link>
              </div>
              <div className="mt-4 space-y-2">
                {engagementArticles.map((article, index) => <ArticleRow key={article.id} article={article} image={articleImages[index]} />)}
              </div>
              <Link href="/more/news-updates" className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-orange-700 sm:hidden">View all updates <ArrowRight className="size-3.5" aria-hidden="true" /></Link>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="h-full rounded-[1.5rem] border border-navy-900/10 bg-slate-50 p-5 sm:p-7">
                <p className="text-xs font-bold tracking-[0.18em] text-orange-700 uppercase">Featured engagement</p>
                <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-foreground">Semiconductor community forum</h2>
                {featuredEvent ? (
                  <div className="mt-6">
                    <div className="flex items-center gap-4">
                      <div className="flex size-16 shrink-0 flex-col items-center justify-center rounded-xl bg-[#0d213b] text-white">
                        <span className="font-display text-2xl font-bold leading-none">{new Date(featuredEvent.startDate).getUTCDate()}</span>
                        <span className="mt-1 text-[9px] font-bold tracking-[0.16em] text-orange-300 uppercase">{new Date(featuredEvent.startDate).toLocaleString("en", { month: "short", timeZone: "UTC" })}</span>
                      </div>
                      <div>
                        <p className="text-[10px] font-bold tracking-[0.14em] text-orange-700 uppercase">{featuredEvent.type}</p>
                        <h3 className="mt-1 text-base font-extrabold leading-snug text-foreground">{featuredEvent.title}</h3>
                      </div>
                    </div>
                    <p className="mt-5 text-sm leading-relaxed text-muted-foreground">{featuredEvent.excerpt}</p>
                    <div className="mt-5 grid gap-2 border-t border-border pt-4 text-xs text-slate-600 sm:grid-cols-2">
                      <span className="inline-flex items-center gap-2"><CalendarDays className="size-4 text-orange-700" aria-hidden="true" />{formatDate(featuredEvent.startDate)}</span>
                      <span className="inline-flex items-center gap-2"><MapPin className="size-4 text-orange-700" aria-hidden="true" />{featuredEvent.location ?? "Online"}</span>
                    </div>
                    <Link href={featuredEvent.href as Route} className="mt-6 inline-flex h-10 items-center gap-2 rounded-lg bg-orange-500 px-4 text-sm font-semibold text-white transition-colors hover:bg-orange-400">
                      View programme <ArrowRight className="size-4" aria-hidden="true" />
                    </Link>
                  </div>
                ) : (
                  <p className="mt-5 text-sm leading-relaxed text-muted-foreground">New engagement programmes will be published here.</p>
                )}
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="bg-white pb-14 sm:pb-20">
        <Container>
          <Reveal>
            <div className="relative isolate overflow-hidden rounded-[1.75rem] bg-[#0d213b] p-7 text-white shadow-[0_28px_80px_rgb(18_42_77_/_0.24)] sm:p-10 lg:p-12">
              <Image src="/images/slider-6.jpg" alt="" fill sizes="100vw" className="-z-20 object-cover opacity-20" />
              <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0d213b] via-[#0d213b]/95 to-[#0d213b]/60" />
              <div className="grid items-end gap-8 lg:grid-cols-[1fr_auto]">
                <div className="max-w-3xl">
                  <p className="text-xs font-bold tracking-[0.18em] text-orange-300 uppercase">Build the future of Bangladesh&apos;s semiconductor industry</p>
                  <h2 className="mt-3 font-display text-3xl font-bold leading-tight tracking-[-0.04em] sm:text-4xl">Bring your industry, research, technology, or investment perspective into the ecosystem.</h2>
                  <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-300">Whether you represent a company, university, research organization, professional community, or technology venture, BSS welcomes meaningful collaboration.</p>
                </div>
                <div className="flex flex-wrap gap-2 lg:max-w-sm lg:justify-end">
                  <Link href="/contact" className="inline-flex h-10 items-center gap-2 rounded-lg bg-orange-500 px-4 text-xs font-semibold text-white hover:bg-orange-400"><Handshake className="size-3.5" aria-hidden="true" /> Partner with BSS</Link>
                  <Link href="/contact" className="inline-flex h-10 items-center gap-2 rounded-lg border border-white/25 px-4 text-xs font-semibold text-white hover:border-orange-300 hover:bg-white/5">Contact industry engagement <ArrowRight className="size-3.5" aria-hidden="true" /></Link>
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
