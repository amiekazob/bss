"use client";

import Image from "next/image";
import Link from "next/link";
import type { Route } from "next";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpDown,
  CalendarDays,
  Check,
  ChevronDown,
  FileText,
  Globe2,
  Layers3,
  List,
  Search,
  UserRound,
  X,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState, type Dispatch, type SetStateAction } from "react";
import type { Article } from "@/content/schema";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { formatDate } from "@/lib/format";

type ArticlePreview = Pick<
  Article,
  | "id"
  | "slug"
  | "kicker"
  | "title"
  | "date"
  | "excerpt"
  | "image"
  | "imageAlt"
  | "category"
  | "editorialType"
  | "primaryTopic"
  | "subtopics"
  | "insightTopic"
  | "insightSubtopics"
>;

type ArticleTopic = {
  id: string;
  label: string;
  terms?: string[];
};

type ArticleFacetOption = {
  id: string;
  label: string;
  terms?: string[];
  primaryTopic?: NonNullable<ArticlePreview["primaryTopic"]>;
  subtopic?: NonNullable<ArticlePreview["subtopics"]>[number];
  insightTopic?: NonNullable<ArticlePreview["insightTopic"]>;
  insightSubtopic?: NonNullable<ArticlePreview["insightSubtopics"]>[number];
  editorialType?: NonNullable<ArticlePreview["editorialType"]>;
};

const topics: ArticleTopic[] = [
  { id: "semiconductor-fundamentals", label: "Semiconductor Fundamentals & Applications" },
  { id: "chip-design-engineering", label: "Chip Design & Engineering" },
  { id: "education-workforce", label: "Semiconductor Education & Workforce Development" },
  { id: "industry-ecosystem", label: "Semiconductor Industry & Ecosystem Development" },
  { id: "global-developments", label: "Global Semiconductor Developments & Strategic Perspectives" },
];

const topicOptions: ArticleFacetOption[] = topics.map((topic) => ({
  id: topic.id,
  label: topic.label,
  primaryTopic: topic.id as NonNullable<ArticlePreview["primaryTopic"]>,
}));

const subtopics: ArticleTopic[] = [
  { id: "chip-design-eda", label: "Chip design & EDA" },
  { id: "vlsi-ic-design", label: "VLSI & IC design" },
  { id: "materials-devices", label: "Materials & devices" },
  { id: "packaging-testing", label: "Packaging & testing" },
  { id: "ai-chips-accelerators", label: "AI chips & accelerators" },
  { id: "hardware-security", label: "Hardware security" },
  { id: "policy-strategy", label: "Policy & strategy" },
  { id: "skills-workforce", label: "Skills & workforce" },
  { id: "sustainability", label: "Sustainable technology" },
];

const subtopicOptions: ArticleFacetOption[] = subtopics.map((topic) => ({
  id: topic.id,
  label: topic.label,
  subtopic: topic.id as NonNullable<ArticlePreview["subtopics"]>[number],
}));

const insightTopics: ArticleTopic[] = [
  {
    id: "global-markets-companies-investment",
    label: "Global Markets, Companies & Investment",
    terms: ["market", "investment", "company", "companies", "revenue", "sales", "industry", "business", "economy", "economic"],
  },
  {
    id: "technology-frontiers-applications",
    label: "Technology Frontiers & Applications",
    terms: ["technology", "ai", "accelerator", "computing", "application", "automotive", "telecom", "electronics", "embedded", "sensor", "architecture", "logic", "memory"],
  },
  {
    id: "research-manufacturing-packaging",
    label: "Research, Manufacturing & Advanced Packaging",
    terms: ["research", "material", "device", "fabrication", "manufacturing", "packaging", "testing", "process", "equipment", "lithography", "breakthrough"],
  },
  {
    id: "supply-chains-trade-geopolitics",
    label: "Supply Chains, Trade & Geopolitics",
    terms: ["supply chain", "geopolitic", "trade", "export control", "global", "international", "dependency", "resilience", "value chain", "alliance", "tariff"],
  },
  {
    id: "policy-talent-sustainability",
    label: "Policy, Talent & Sustainability",
    terms: ["policy", "talent", "workforce", "skills", "education", "training", "sustainab", "climate", "environment", "water", "energy", "standard", "incentive", "regulation"],
  },
];

const insightSubtopics: ArticleTopic[] = [
  { id: "market-trends-investment", label: "Market trends & investment", terms: ["market", "investment", "revenue", "sales", "economy"] },
  { id: "company-industry-moves", label: "Company & industry moves", terms: ["company", "companies", "industry", "business", "merger"] },
  { id: "ai-chips-computing", label: "AI chips & computing", terms: ["ai", "accelerator", "data centre", "computing", "hpc"] },
  { id: "automotive-telecom-power", label: "Automotive, telecom & power applications", terms: ["automotive", "vehicle", "telecom", "power", "sensor", "application"] },
  { id: "materials-equipment", label: "Materials & equipment", terms: ["materials", "equipment", "chemicals", "wafer"] },
  { id: "fabrication-process-technology", label: "Fabrication & process technology", terms: ["fabrication", "manufacturing", "process", "lithography", "fab"] },
  { id: "advanced-packaging-testing", label: "Advanced packaging & testing", terms: ["packaging", "testing", "assembly", "osat"] },
  { id: "research-breakthroughs", label: "Research breakthroughs", terms: ["research", "breakthrough", "innovation", "new material"] },
  { id: "trade-export-controls", label: "Trade & export controls", terms: ["trade", "export control", "tariff", "restriction"] },
  { id: "geopolitics-alliances", label: "Geopolitics & alliances", terms: ["geopolitic", "alliance", "international relations", "strategic"] },
  { id: "supply-chain-resilience", label: "Supply-chain resilience", terms: ["supply chain", "dependency", "resilience", "diversification"] },
  { id: "policy-standards-incentives", label: "Policy, standards & incentives", terms: ["policy", "standard", "incentive", "regulation"] },
  { id: "talent-workforce", label: "Talent & workforce", terms: ["talent", "workforce", "skills", "education", "training"] },
  { id: "energy-water-sustainability", label: "Energy, water & sustainability", terms: ["energy", "water", "sustainab", "climate", "environment"] },
];

const insightTopicOptions: ArticleFacetOption[] = insightTopics.map((topic) => ({
  id: topic.id,
  label: topic.label,
  terms: topic.terms,
  insightTopic: topic.id as NonNullable<ArticlePreview["insightTopic"]>,
}));

const insightSubtopicOptions: ArticleFacetOption[] = insightSubtopics.map((topic) => ({
  id: topic.id,
  label: topic.label,
  terms: topic.terms,
  insightSubtopic: topic.id as NonNullable<ArticlePreview["insightSubtopics"]>[number],
}));

const regionGroups = [
  {
    id: "north-america",
    label: "North America",
    terms: ["north america", "united states", "u.s.", "usa", "american", "canada", "canadian", "mexico", "mexican"],
    countries: [
      { id: "united-states", label: "United States", terms: ["united states", "u.s.", "usa", "american"] },
      { id: "canada", label: "Canada", terms: ["canada", "canadian"] },
      { id: "mexico", label: "Mexico", terms: ["mexico", "mexican"] },
    ],
  },
  {
    id: "asia-pacific",
    label: "Asia & the Pacific",
    terms: ["asia", "pacific", "bangladesh", "india", "indian", "pakistan", "sri lanka", "nepal", "china", "chinese", "japan", "japanese", "south korea", "korean", "taiwan", "taiwanese", "malaysia", "malaysian", "singapore", "singaporean", "vietnam", "vietnamese", "thailand", "philippines"],
    countries: [
      { id: "bangladesh", label: "Bangladesh", terms: ["bangladesh", "dhaka"] },
      { id: "india", label: "India", terms: ["india", "indian"] },
      { id: "pakistan", label: "Pakistan", terms: ["pakistan", "pakistani"] },
      { id: "sri-lanka", label: "Sri Lanka", terms: ["sri lanka"] },
      { id: "nepal", label: "Nepal", terms: ["nepal", "nepali"] },
      { id: "china", label: "China", terms: ["china", "chinese"] },
      { id: "japan", label: "Japan", terms: ["japan", "japanese"] },
      { id: "south-korea", label: "South Korea", terms: ["south korea", "korean"] },
      { id: "taiwan", label: "Taiwan", terms: ["taiwan", "taiwanese"] },
      { id: "malaysia", label: "Malaysia", terms: ["malaysia", "malaysian"] },
      { id: "singapore", label: "Singapore", terms: ["singapore", "singaporean"] },
      { id: "vietnam", label: "Vietnam", terms: ["vietnam", "vietnamese"] },
      { id: "thailand", label: "Thailand", terms: ["thailand", "thai"] },
      { id: "philippines", label: "Philippines", terms: ["philippines", "filipino"] },
    ],
  },
  {
    id: "europe-eurasia",
    label: "Europe & Eurasia",
    terms: ["europe", "european", "eurasia", "netherlands", "dutch", "germany", "german", "france", "french", "united kingdom", "british", "russia", "russian"],
    countries: [
      { id: "netherlands", label: "Netherlands", terms: ["netherlands", "dutch"] },
      { id: "germany", label: "Germany", terms: ["germany", "german"] },
      { id: "france", label: "France", terms: ["france", "french"] },
      { id: "united-kingdom", label: "United Kingdom", terms: ["united kingdom", "british"] },
      { id: "russia", label: "Russia", terms: ["russia", "russian"] },
    ],
  },
  {
    id: "africa",
    label: "Africa",
    terms: ["africa", "african", "south africa", "egypt", "nigeria", "kenya"],
    countries: [
      { id: "south-africa", label: "South Africa", terms: ["south africa"] },
      { id: "egypt", label: "Egypt", terms: ["egypt", "egyptian"] },
      { id: "nigeria", label: "Nigeria", terms: ["nigeria", "nigerian"] },
      { id: "kenya", label: "Kenya", terms: ["kenya", "kenyan"] },
    ],
  },
  {
    id: "latin-america-caribbean",
    label: "Latin America & the Caribbean",
    terms: ["latin america", "caribbean", "brazil", "brazilian", "argentina", "chile", "colombia"],
    countries: [
      { id: "brazil", label: "Brazil", terms: ["brazil", "brazilian"] },
      { id: "argentina", label: "Argentina", terms: ["argentina", "argentinian"] },
      { id: "chile", label: "Chile", terms: ["chile", "chilean"] },
      { id: "colombia", label: "Colombia", terms: ["colombia", "colombian"] },
    ],
  },
  {
    id: "middle-east-north-africa",
    label: "Middle East & North Africa",
    terms: ["middle east", "north africa", "mena", "israel", "israeli", "saudi arabia", "saudi", "united arab emirates", "uae", "turkey", "turkish"],
    countries: [
      { id: "israel", label: "Israel", terms: ["israel", "israeli"] },
      { id: "saudi-arabia", label: "Saudi Arabia", terms: ["saudi arabia", "saudi"] },
      { id: "united-arab-emirates", label: "United Arab Emirates", terms: ["united arab emirates", "uae"] },
      { id: "turkey", label: "Turkey", terms: ["turkey", "turkish"] },
    ],
  },
];

const regionOptions: ArticleFacetOption[] = regionGroups.flatMap((group) => [
  { id: group.id, label: group.label, terms: group.terms },
  ...group.countries.map((country) => ({ ...country })),
]);

const expertOptions: ArticleFacetOption[] = [
  { id: "design-experts", label: "Chip design & EDA", terms: ["eda", "chip design", "vlsi", "ip design"] },
  { id: "materials-experts", label: "Materials & device research", terms: ["materials", "device research"] },
  { id: "manufacturing-experts", label: "Packaging & manufacturing", terms: ["packaging", "testing", "manufacturing"] },
  { id: "ai-experts", label: "AI hardware & computing", terms: ["ai", "accelerator", "embedded"] },
  { id: "policy-experts", label: "Policy & ecosystem", terms: ["policy", "strategy", "ecosystem"] },
];

const opinionFilterOption: ArticleFacetOption = {
  id: "opinion",
  label: "Opinion",
  editorialType: "opinion",
};

const pageSizes = [8, 12, 16];
const jensenHuangCover = "/images/jensen-huang-sc18-raysonho-cc0.jpg";
const singaporePrimeMinisterCover = "/images/lawrence-wong-josep-borrell-eu-cc-by-4.jpg";
const samsungLeadershipCover = "/images/samsung-digital-complex-suwon-grzegorz-sokol-cc-by-3.jpg";
const semiFoundationChallengeCover = "/images/semi-foundation-official-color-lockup.jpg";
const japanPrimeMinisterCover = "/images/japan-pm-sanae-takaichi-2025-cc-by-4.jpg";
const semiconJapanArenaCover = "/images/semicon-japan-title-only.png";
const netherlandsKeyMinisterCover = "/images/netherlands-key-minister-sjoerd-sjoerdsma-cc-by-sa-4.jpg";

function ArticleThumbnailImage({
  article,
  sizes,
  className,
}: {
  article: ArticlePreview;
  sizes: string;
  className: string;
}) {
  if (article.image === semiFoundationChallengeCover) {
    return (
      <div className="absolute inset-0 flex items-center justify-center bg-[#f6f6f6] px-2">
        <Image
          src={article.image}
          alt={article.imageAlt}
          width={2546}
          height={720}
          unoptimized
          sizes={sizes}
          className="block h-auto w-full"
        />
      </div>
    );
  }

  return (
    <Image
      src={article.image}
      alt={article.imageAlt}
      fill
      unoptimized={article.image.endsWith(".svg")}
      sizes={sizes}
      className={className}
    />
  );
}

function articleMatchesFacet(
  article: ArticlePreview,
  selection: string[],
  options: ArticleFacetOption[],
) {
  if (selection.length === 0) return true;
  const searchableText = `${article.kicker} ${article.title} ${article.excerpt}`.toLowerCase();
  return selection.some((id) => {
    const option = options.find((item) => item.id === id);
    if (!option) return false;
    if (option.primaryTopic) return article.primaryTopic === option.primaryTopic;
    if (option.subtopic) return article.subtopics?.includes(option.subtopic) ?? false;
    if (option.insightTopic) {
      return article.insightTopic
        ? article.insightTopic === option.insightTopic
        : option.terms?.some((term) => searchableText.includes(term)) ?? false;
    }
    if (option.insightSubtopic) {
      return article.insightSubtopics
        ? article.insightSubtopics.includes(option.insightSubtopic)
        : option.terms?.some((term) => searchableText.includes(term)) ?? false;
    }
    if (option.editorialType) return article.editorialType === option.editorialType;
    return option.terms?.some((term) => searchableText.includes(term)) ?? false;
  });
}

function categoryLabel(category: ArticlePreview["category"]) {
  const labels: Record<ArticlePreview["category"], string> = {
    news: "News",
    research: "Research",
    education: "Education",
    industry: "Industry",
    publication: "Publication",
    global: "Global perspectives",
  };
  return labels[category];
}

function FilterFacet({
  label,
  icon: Icon,
  options,
  selected,
  onToggle,
  description,
}: {
  label: string;
  icon: LucideIcon;
  options: ArticleFacetOption[];
  selected: string[];
  onToggle: (id: string) => void;
  description?: string;
}) {
  return (
    <details className="group border-b border-[#e6dfd2]">
      <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 py-3 text-[16px] font-medium text-[#263b59] transition-colors marker:hidden hover:text-[#122a4d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e19a2d] sm:text-[17px]">
        <span className="flex min-w-0 items-center gap-3">
          <Icon className="size-[19px] shrink-0 text-[#334b6a]" strokeWidth={1.8} aria-hidden="true" />
          <span>{label}</span>
          {selected.length > 0 && <span className="text-[11px] font-semibold text-[#122a4d]">{selected.length}</span>}
        </span>
        <ChevronDown className="size-4 shrink-0 text-[#67736b] transition-transform group-open:rotate-180" aria-hidden="true" />
      </summary>
      <div className="space-y-1 pb-3 pl-8">
        {description && <p className="pb-1 text-[11px] text-[#77817a]">{description}</p>}
        {options.map((option) => (
          <label key={option.id} className="flex cursor-pointer items-start gap-2.5 rounded-sm px-1 py-2 text-[13px] leading-5 text-[#536276] transition-colors hover:bg-[#fff2dc] hover:text-[#122a4d]">
            <input
              type="checkbox"
              checked={selected.includes(option.id)}
              onChange={() => onToggle(option.id)}
              className="mt-0.5 size-4 shrink-0 accent-[#122a4d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e19a2d]"
            />
            <span>{option.label}</span>
          </label>
        ))}
      </div>
    </details>
  );
}

function RegionFilterFacet({
  articles,
  selected,
  onApply,
}: {
  articles: ArticlePreview[];
  selected: string[];
  onApply: (selection: string[]) => void;
}) {
  const [draftSelection, setDraftSelection] = useState<string[]>(selected);
  const [search, setSearch] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [expandedGroups, setExpandedGroups] = useState<string[]>([]);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const normalizedSearch = search.trim().toLowerCase();
  const filteredGroups = regionGroups
    .map((group) => ({
      ...group,
      countries: group.countries.filter((country) =>
        normalizedSearch === "" || group.label.toLowerCase().includes(normalizedSearch) || country.label.toLowerCase().includes(normalizedSearch),
      ),
    }))
    .filter((group) => normalizedSearch === "" || group.label.toLowerCase().includes(normalizedSearch) || group.countries.length > 0);

  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [isOpen]);

  function toggleDraft(value: string) {
    setDraftSelection((current) => current.includes(value)
      ? current.filter((item) => item !== value)
      : [...current, value]);
  }

  function countFor(optionId: string) {
    return articles.filter((article) => articleMatchesFacet(article, [optionId], regionOptions)).length;
  }

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        onClick={() => {
          setDraftSelection(selected);
          setSearch("");
          setExpandedGroups([]);
          setIsOpen(true);
        }}
        className={`flex min-h-12 w-full items-center justify-between gap-3 border-b border-dotted border-[#d8d0c2] py-3 text-left text-[16px] font-medium transition-colors hover:text-[#122a4d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e19a2d] sm:text-[17px] ${isOpen ? "text-[#122a4d]" : "text-[#263b59]"}`}
      >
        <span className="flex min-w-0 items-center gap-3">
          <Globe2 className="size-[19px] shrink-0 text-[#334b6a]" strokeWidth={1.8} aria-hidden="true" />
          <span>Region</span>
          {selected.length > 0 && <span className="text-[11px] font-semibold text-[#122a4d]">{selected.length}</span>}
        </span>
      </button>

      {isOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/25 p-3 text-[#202020] sm:p-6"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setIsOpen(false);
          }}
        >
          <div className="flex max-h-[88vh] w-full max-w-[970px] flex-col overflow-hidden bg-white shadow-[0_18px_70px_rgba(0,0,0,0.22)] sm:w-[76vw]" role="dialog" aria-modal="true" aria-labelledby="region-modal-title">
            <div className="flex min-h-0 flex-1 flex-col overflow-y-auto px-5 pt-5 sm:px-10 sm:pt-8">
            <header className="relative grid gap-4 border-b border-dotted border-[#555] pb-5 sm:grid-cols-[minmax(160px,240px)_minmax(260px,360px)_minmax(0,1fr)] sm:items-center sm:gap-4">
              <h2 id="region-modal-title" className="pr-12 text-[26px] leading-tight font-semibold tracking-[-0.03em] text-[#1c1c1c] sm:text-[30px]">
                Select regions
              </h2>
              <label className="relative block">
                <span className="sr-only">Search regions and countries</span>
                <input
                  type="search"
                  autoFocus
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Start typing"
                  className="h-[52px] w-full border border-[#dedede] bg-white px-5 pr-12 text-[17px] text-[#202020] outline-none placeholder:text-[#696969] focus:border-[#122a4d] focus:ring-2 focus:ring-[#122a4d]/15 sm:h-[60px] sm:text-[19px]"
                />
                <Search className="pointer-events-none absolute top-1/2 right-4 size-5 -translate-y-1/2 text-[#171717] sm:size-6" strokeWidth={1.5} aria-hidden="true" />
              </label>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close region selection"
                className="absolute top-0 right-0 p-1 text-[#171717] hover:text-[#122a4d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e19a2d] sm:top-1/2 sm:right-0 sm:-translate-y-1/2 sm:justify-self-end"
              >
                <X className="size-6" strokeWidth={1.5} aria-hidden="true" />
              </button>
            </header>

            <div aria-label="Available regions">
              {filteredGroups.map((group) => {
                const expanded = expandedGroups.includes(group.id);
                return (
                  <div key={group.id} className="border-b border-[#dedede]">
                    <div className="grid min-h-[64px] grid-cols-[minmax(0,1fr)_44px] items-center sm:min-h-[64px] sm:grid-cols-[minmax(0,1fr)_44px]">
                      <label className="flex min-w-0 cursor-pointer items-center gap-3 py-3 text-[16px] font-semibold text-[#242424] sm:gap-3 sm:text-[18px]">
                        <input
                          type="checkbox"
                          checked={draftSelection.includes(group.id)}
                          onChange={() => toggleDraft(group.id)}
                          className="size-6 shrink-0 accent-[#122a4d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e19a2d] sm:size-7"
                        />
                        <span className="min-w-0">{group.label} ({countFor(group.id)})</span>
                      </label>
                      <button
                        type="button"
                        aria-label={`${expanded ? "Collapse" : "Expand"} ${group.label}`}
                        aria-expanded={expanded}
                        onClick={() => setExpandedGroups((current) => current.includes(group.id)
                          ? current.filter((item) => item !== group.id)
                          : [...current, group.id])}
                        className="flex size-11 items-center justify-center text-[#171717] hover:text-[#122a4d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e19a2d]"
                      >
                        <ChevronDown className={`size-5 transition-transform ${expanded ? "rotate-180" : ""}`} strokeWidth={2.2} aria-hidden="true" />
                      </button>
                    </div>
                    {expanded && (
                      <div className="grid gap-x-8 gap-y-1 pb-5 pl-11 sm:grid-cols-2 sm:pl-12">
                        {group.countries.map((country) => (
                          <label key={country.id} className="flex cursor-pointer items-center gap-3 py-2 text-[15px] text-[#3f4d5d] hover:text-[#122a4d] sm:text-[17px]">
                            <input
                              type="checkbox"
                              checked={draftSelection.includes(country.id)}
                              onChange={() => toggleDraft(country.id)}
                              className="size-5 shrink-0 accent-[#122a4d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e19a2d]"
                            />
                            <span className="min-w-0 flex-1">{country.label}</span>
                            <span className="text-[12px] text-[#737373]">{countFor(country.id)}</span>
                          </label>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
              {filteredGroups.length === 0 && <p className="py-8 text-[15px] text-[#66716a]">No matching regions.</p>}
            </div>
            </div>

          <footer className="flex shrink-0 items-center justify-between gap-4 border-t border-[#dedede] bg-white px-5 py-4 sm:px-10 sm:py-5">
            <button
              type="button"
              onClick={() => setDraftSelection([])}
              className="text-[14px] font-semibold text-[#536276] underline decoration-[#b9b2a6] underline-offset-4 hover:text-[#122a4d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e19a2d] sm:text-[16px]"
            >
              Clear selection
            </button>
            <button
              type="button"
              onClick={() => {
                onApply(draftSelection);
                setIsOpen(false);
              }}
              className="min-h-11 bg-[#122a4d] px-6 text-[14px] font-semibold text-white transition-colors hover:bg-[#1d3b66] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e19a2d] sm:min-h-12 sm:px-8 sm:text-[16px]"
            >
              Show results
            </button>
          </footer>
          </div>
        </div>
      )}
    </>
  );
}

function ExpertFilterFacet({
  selected,
  onApply,
}: {
  selected: string[];
  onApply: (selection: string[]) => void;
}) {
  const [draftSelection, setDraftSelection] = useState<string[]>(selected);
  const [search, setSearch] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [activeLetter, setActiveLetter] = useState("A");
  const triggerRef = useRef<HTMLButtonElement>(null);
  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [isOpen]);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        onClick={() => {
          setDraftSelection(selected);
          setSearch("");
          setIsOpen(true);
        }}
        className={`flex min-h-12 w-full items-center justify-between gap-3 border-b border-dotted border-[#d8d0c2] py-3 text-left text-[16px] font-medium transition-colors hover:text-[#122a4d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e19a2d] sm:text-[17px] ${isOpen ? "text-[#122a4d]" : "text-[#263b59]"}`}
      >
        <span className="flex min-w-0 items-center gap-3">
          <UserRound className="size-[19px] shrink-0 text-[#334b6a]" strokeWidth={1.8} aria-hidden="true" />
          <span>Expert</span>
          {selected.length > 0 && <span className="text-[11px] font-semibold text-[#122a4d]">{selected.length}</span>}
        </span>
      </button>

      {isOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/25 p-3 text-[#202020] sm:p-6"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setIsOpen(false);
          }}
        >
          <div className="flex max-h-[88vh] w-full max-w-[970px] flex-col overflow-hidden bg-white shadow-[0_18px_70px_rgba(0,0,0,0.22)] sm:w-[76vw]" role="dialog" aria-modal="true" aria-labelledby="expert-modal-title">
            <div className="flex min-h-0 flex-1 flex-col overflow-y-auto px-5 pt-5 sm:px-10 sm:pt-8">
              <header className="relative grid gap-4 border-b border-dotted border-[#555] pb-5 sm:grid-cols-[minmax(160px,240px)_minmax(260px,360px)_minmax(0,1fr)] sm:items-center sm:gap-4">
                <h2 id="expert-modal-title" className="pr-12 text-[26px] leading-tight font-semibold tracking-[-0.03em] text-[#1c1c1c] sm:text-[30px]">
                  Select experts
                </h2>
                <label className="relative block">
                  <span className="sr-only">Search expertise areas</span>
                  <input
                    type="search"
                    autoFocus
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    placeholder="Start typing"
                    className="h-[52px] w-full border border-[#dedede] bg-white px-5 pr-12 text-[17px] text-[#202020] outline-none placeholder:text-[#696969] focus:border-[#122a4d] focus:ring-2 focus:ring-[#122a4d]/15 sm:h-[60px] sm:text-[19px]"
                  />
                  <Search className="pointer-events-none absolute top-1/2 right-4 size-5 -translate-y-1/2 text-[#171717] sm:size-6" strokeWidth={1.5} aria-hidden="true" />
                </label>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close expert selection"
                  className="absolute top-0 right-0 p-1 text-[#171717] hover:text-[#122a4d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e19a2d] sm:top-1/2 sm:right-0 sm:-translate-y-1/2 sm:justify-self-end"
                >
                  <X className="size-6" strokeWidth={1.5} aria-hidden="true" />
                </button>
              </header>

              <section aria-label="Browse expert profiles alphabetically" className="mt-8 border-t border-[#dedede] pt-5">
                <nav aria-label="Expert initials" className="flex flex-wrap justify-between gap-x-1 gap-y-2 sm:flex-nowrap">
                  {alphabet.map((letter) => (
                    <button
                      key={letter}
                      type="button"
                      aria-label={`Jump to ${letter}`}
                      aria-current={activeLetter === letter ? "true" : undefined}
                      onClick={() => {
                        setActiveLetter(letter);
                        document.getElementById(`expert-letter-${letter}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
                      }}
                      className={`flex size-7 shrink-0 items-center justify-center text-[14px] font-semibold transition-colors sm:size-8 sm:text-[15px] ${activeLetter === letter ? "bg-[#122a4d] text-white" : "text-[#263b59] hover:bg-[#f1eee8]"}`}
                    >
                      {letter}
                    </button>
                  ))}
                </nav>

                <div className="mt-4 border-t border-[#dedede]">
                  {alphabet.map((letter) => (
                    <section key={letter} id={`expert-letter-${letter}`} className="scroll-mt-4 border-b border-[#dedede]">
                      <h3 className="pt-4 text-[22px] font-semibold leading-none text-[#122a4d]">{letter}</h3>
                      <div aria-label={`Profile space for ${letter}`} className="min-h-[68px]" />
                    </section>
                  ))}
                </div>
              </section>
            </div>

            <footer className="flex shrink-0 items-center justify-between gap-4 border-t border-[#dedede] bg-white px-5 py-4 sm:px-10 sm:py-5">
              <button
                type="button"
                onClick={() => setDraftSelection([])}
                className="text-[14px] font-semibold text-[#536276] underline decoration-[#b9b2a6] underline-offset-4 hover:text-[#122a4d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e19a2d] sm:text-[16px]"
              >
                Clear selection
              </button>
              <button
                type="button"
                onClick={() => {
                  onApply(draftSelection);
                  setIsOpen(false);
                }}
                className="min-h-11 bg-[#122a4d] px-6 text-[14px] font-semibold text-white transition-colors hover:bg-[#1d3b66] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e19a2d] sm:min-h-12 sm:px-8 sm:text-[16px]"
              >
                Show results
              </button>
            </footer>
          </div>
        </div>
      )}
    </>
  );
}

function ArticleLink({
  article,
  className,
  imageSizes,
  showExcerpt = true,
}: {
  article: ArticlePreview;
  className?: string;
  imageSizes: string;
  showExcerpt?: boolean;
}) {
  return (
    <Link
      href={`/news/${article.slug}` as Route}
      className={`group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e19a2d] ${className ?? ""}`}
    >
      <div className={`relative aspect-[1.5] overflow-hidden md:aspect-[1.38] ${article.image.endsWith(".svg") ? "bg-[#07182e]" : article.image === semiFoundationChallengeCover ? "bg-[#f6f6f6]" : article.image === semiconJapanArenaCover ? "bg-[#122a4d]" : "bg-[#f8f5ee]"}`}>
        <ArticleThumbnailImage
          article={article}
          sizes={imageSizes}
          className={article.image.endsWith(".svg") || article.image === semiconJapanArenaCover ? "!object-contain" : `object-cover ${article.image === jensenHuangCover ? "object-right" : article.image === samsungLeadershipCover || article.image === japanPrimeMinisterCover || article.image === "/images/india-modi-rising-northeast-investors-summit-2025.jpg" ? "object-[center_20%]" : article.image === singaporePrimeMinisterCover ? "object-[center_25%]" : ""} transition-transform duration-500 group-hover:scale-[1.035]`}
        />
        {article.image === netherlandsKeyMinisterCover && (
          <span className="absolute inset-x-0 bottom-0 bg-[#122a4d]/85 px-2 py-1 text-[9px] font-medium leading-tight text-white">
            Photo: Ministerie van Buitenlandse Zaken · CC BY-SA 4.0
          </span>
        )}
      </div>
      <div className="mt-4">
        <span className="text-[11px] font-bold tracking-[0.13em] text-[#122a4d] uppercase">
          {article.kicker}
        </span>
        <h3 className="mt-2 font-sans text-[19px] leading-[1.28] font-semibold tracking-[-0.025em] text-[#122a4d] transition-colors group-hover:text-[#122a4d] sm:text-[21px]">
          {article.title}
        </h3>
        {showExcerpt && <p className="mt-2 text-[14px] leading-6 text-[#66716a]">{article.excerpt}</p>}
        {!showExcerpt && <p className="mt-3 text-[11px] font-medium text-[#78817b]">Bangladesh Semiconductor Society Editorial Team</p>}
        <p className={`${showExcerpt ? "mt-3" : "mt-1"} text-[12px] font-medium text-[#78817b]`}>{formatDate(article.date)}</p>
      </div>
    </Link>
  );
}

export function ArticlesExplorer({
  articles,
  mode = "articles",
}: {
  articles: ArticlePreview[];
  mode?: "articles" | "insights";
}) {
  const relatedTopics = mode === "insights" ? insightTopics : topics;
  const relatedSubtopics = mode === "insights" ? insightSubtopics : subtopics;
  const activeTopicOptions = mode === "insights" ? insightTopicOptions : topicOptions;
  const activeSubtopicOptions = mode === "insights" ? insightSubtopicOptions : subtopicOptions;
  const [selectedTopics, setSelectedTopics] = useState<string[]>([]);
  const [selectedSubtopics, setSelectedSubtopics] = useState<string[]>([]);
  const [selectedRegions, setSelectedRegions] = useState<string[]>([]);
  const [selectedExperts, setSelectedExperts] = useState<string[]>([]);
  const [selectedArticleTypes, setSelectedArticleTypes] = useState<string[]>([]);
  const [dateRange, setDateRange] = useState("all");
  const [dateCutoff, setDateCutoff] = useState("");
  const [query, setQuery] = useState("");
  const [sortOrder, setSortOrder] = useState("newest");
  const [pageSize, setPageSize] = useState(8);
  const [currentPage, setCurrentPage] = useState(1);
  const [showAllTopics, setShowAllTopics] = useState(false);
  const feedRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (mode !== "articles") return;
    const editorialType = new URLSearchParams(window.location.search).get("editorialType");
    if (editorialType === opinionFilterOption.id) {
      // Keep direct links to the opinion archive in sync with the URL on first render.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setSelectedArticleTypes([opinionFilterOption.id]);
      setCurrentPage(1);
    }
  }, [mode]);

  const sortedArticles = useMemo(() => {
    const searchTerm = query.trim().toLowerCase();
    const matches = articles.filter((article) => {
      const searchableText = `${article.title} ${article.excerpt} ${article.kicker}`.toLowerCase();
      const matchesSearch = searchTerm === "" || searchableText.includes(searchTerm);
      const matchesDate =
        dateRange === "all" ||
        ((dateRange === "30" || dateRange === "90") && dateCutoff !== "" && article.date >= dateCutoff) ||
        (dateRange === "2026" && article.date.startsWith("2026-"));
      return (
        matchesSearch &&
        matchesDate &&
        articleMatchesFacet(article, selectedTopics, activeTopicOptions) &&
        articleMatchesFacet(article, selectedSubtopics, activeSubtopicOptions) &&
        articleMatchesFacet(article, selectedRegions, regionOptions) &&
        articleMatchesFacet(article, selectedExperts, expertOptions) &&
        (mode === "insights" || articleMatchesFacet(article, selectedArticleTypes, [opinionFilterOption]))
      );
    });

    return matches.sort((a, b) => {
      if (sortOrder === "oldest") return a.date.localeCompare(b.date);
      if (sortOrder === "title") return a.title.localeCompare(b.title);
      return b.date.localeCompare(a.date);
    });
  }, [
    articles,
    activeSubtopicOptions,
    activeTopicOptions,
    dateCutoff,
    dateRange,
    mode,
    query,
    selectedExperts,
    selectedArticleTypes,
    selectedRegions,
    selectedSubtopics,
    selectedTopics,
    sortOrder,
  ]);

  const totalPages = Math.max(1, Math.ceil(sortedArticles.length / pageSize));
  const safePage = Math.min(currentPage, totalPages);
  const pageStart = (safePage - 1) * pageSize;
  const visibleArticles = sortedArticles.slice(pageStart, pageStart + pageSize);
  const featuredArticles = [...articles].sort((a, b) => b.date.localeCompare(a.date));
  const leadArticle = mode === "insights"
    ? featuredArticles[0]
    : featuredArticles.find((article) => article.category === "research") ?? featuredArticles[0];
  const supportingArticles = featuredArticles.filter((article) => article.id !== leadArticle?.id).slice(0, 2);
  const hasActiveFilters =
    selectedTopics.length > 0 ||
    selectedSubtopics.length > 0 ||
    selectedRegions.length > 0 ||
    selectedExperts.length > 0 ||
    selectedArticleTypes.length > 0 ||
    dateRange !== "all" ||
    query.trim() !== "";

  function toggleFacetValue(setter: Dispatch<SetStateAction<string[]>>, value: string) {
    setter((current) => current.includes(value)
      ? current.filter((item) => item !== value)
      : [...current, value]);
    setCurrentPage(1);
  }

  function clearFilters() {
    setSelectedTopics([]);
    setSelectedSubtopics([]);
    setSelectedRegions([]);
    setSelectedExperts([]);
    setSelectedArticleTypes([]);
    setDateRange("all");
    setDateCutoff("");
    setQuery("");
    setCurrentPage(1);
  }

  function changePage(nextPage: number) {
    setCurrentPage(nextPage);
    requestAnimationFrame(() => feedRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
  }

  return (
    <div className="bg-white text-[#1e2923]">
      <header className="mx-auto w-full max-w-[1216px] border-b border-[#e6dfd2] px-5 pt-12 pb-12 sm:px-8 md:pt-[4.35rem] md:pb-[4.65rem] xl:px-0">
        <Breadcrumbs
          className="mb-7"
          items={[
            { label: "Home", href: "/" },
            { label: "Stay Informed", href: "/stay-informed" },
            { label: mode === "insights" ? "Semiconductor Insights" : "Articles" },
          ]}
        />
        <div className="mb-5 inline-flex border-b-[3px] border-[#b18c41] pb-2 text-[13px] font-semibold tracking-[0.01em] text-[#a66d1e]">
          Bangladesh Semiconductor Society
        </div>
        <h1 className="max-w-5xl font-sans text-[2.65rem] leading-[1.06] font-bold tracking-[-0.045em] text-[#122a4d] sm:text-[3.5rem] md:text-[4rem]">
          {mode === "insights" ? "Semiconductor Insights" : "Semiconductor Articles"}
        </h1>
        <p className="mt-5 max-w-[680px] text-[15px] leading-7 text-[#66716a] sm:text-base">
          {mode === "insights"
            ? "Source-linked coverage of global semiconductor markets, technology, manufacturing, supply chains, and policy."
            : "Research and analysis across semiconductor fundamentals, chip design, workforce development, industry ecosystems, and global perspectives."}
        </p>
      </header>

      <div className="mx-auto grid w-full max-w-[1216px] gap-9 px-5 pt-9 pb-0 sm:px-8 lg:grid-cols-[185px_minmax(0,1fr)] lg:gap-8 xl:px-0 xl:pt-10">
        <aside aria-labelledby="related-topics-heading" className="min-w-0 lg:pt-1">
          <div className="flex items-center justify-between lg:block">
            <h2 id="related-topics-heading" className="border-b border-dotted border-[#89948b] pb-2 text-sm font-bold text-[#23342a]">
              Related topics
            </h2>
            <button
              type="button"
              onClick={() => setShowAllTopics((open) => !open)}
              aria-expanded={showAllTopics}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#122a4d] hover:text-[#c2410c] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e19a2d] lg:mt-3"
            >
              {showAllTopics ? "Show fewer" : "See all topics"}
              <ArrowDown className={`size-3.5 transition-transform ${showAllTopics ? "rotate-180" : ""}`} aria-hidden="true" />
            </button>
          </div>
          <nav aria-label="Related semiconductor topics" className="mt-3 -mx-5 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:-mx-8 sm:px-8 lg:mx-0 lg:block lg:overflow-visible lg:px-0">
            <button
              type="button"
              onClick={() => { setSelectedTopics([]); setSelectedSubtopics([]); setCurrentPage(1); }}
              aria-pressed={selectedTopics.length === 0 && selectedSubtopics.length === 0}
              className={`shrink-0 border-b border-[#e6dfd2] px-3 py-2 text-left text-[13px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e19a2d] lg:block lg:w-full lg:px-0 ${selectedTopics.length === 0 && selectedSubtopics.length === 0 ? "font-semibold text-[#122a4d]" : "text-[#536276] hover:text-[#122a4d]"}`}
            >
              {mode === "insights" ? "All updates" : "All articles"}
            </button>
            {relatedTopics.map((topic) => (
              <button
                key={topic.id}
                type="button"
                onClick={() => { setSelectedTopics([topic.id]); setSelectedSubtopics([]); setCurrentPage(1); }}
                aria-pressed={selectedTopics.includes(topic.id)}
                className={`shrink-0 border-b border-[#e6dfd2] px-3 py-2 text-left text-[13px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e19a2d] lg:block lg:w-full lg:px-0 ${selectedTopics.includes(topic.id) ? "font-semibold text-[#122a4d]" : "text-[#536276] hover:text-[#122a4d]"}`}
              >
                {topic.label}
              </button>
            ))}
            {showAllTopics && relatedSubtopics.map((topic) => (
              <button
                key={topic.id}
                type="button"
                onClick={() => { setSelectedTopics([]); setSelectedSubtopics([topic.id]); setCurrentPage(1); }}
                aria-pressed={selectedSubtopics.includes(topic.id)}
                className={`shrink-0 border-b border-[#e6dfd2] px-3 py-2 text-left text-[13px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e19a2d] lg:block lg:w-full lg:px-0 ${selectedSubtopics.includes(topic.id) ? "font-semibold text-[#122a4d]" : "text-[#536276] hover:text-[#122a4d]"}`}
              >
                {topic.label}
              </button>
            ))}
          </nav>
        </aside>

        <div className="min-w-0">
          {leadArticle && (
            <section aria-label={mode === "insights" ? "Featured global semiconductor update" : "Featured semiconductor research"} className="grid gap-8 border-b border-[#e6dfd2] pb-10 xl:grid-cols-[minmax(0,1.28fr)_minmax(250px,0.82fr)] xl:gap-8">
              <ArticleLink
                article={leadArticle}
                imageSizes="(min-width: 1280px) 570px, 100vw"
                showExcerpt={false}
                className="min-w-0"
              />
              <div className="flex flex-col">
                <p className="mb-3 text-[11px] font-bold tracking-[0.14em] text-[#122a4d] uppercase">
                  {mode === "insights" ? "Featured global update" : "Featured research"}
                </p>
                {supportingArticles.map((article) => (
                  <Link
                    key={article.id}
                    href={`/news/${article.slug}` as Route}
                    className="group grid grid-cols-[110px_minmax(0,1fr)] gap-4 border-t border-[#e0e3df] py-4 first:border-t-0 first:pt-0 last:pb-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e19a2d] sm:grid-cols-[126px_minmax(0,1fr)]"
                  >
                    <div className={`relative aspect-[1.12] overflow-hidden ${article.image.endsWith(".svg") ? "bg-[#07182e]" : article.image === semiFoundationChallengeCover ? "bg-[#f6f6f6]" : article.image === semiconJapanArenaCover ? "bg-[#122a4d]" : "bg-[#f8f5ee]"}`}>
                      <ArticleThumbnailImage
                        article={article}
                        sizes="126px"
                        className={article.image.endsWith(".svg") || article.image === semiconJapanArenaCover ? "!object-contain" : `object-cover ${article.image === jensenHuangCover ? "object-right" : article.image === samsungLeadershipCover || article.image === japanPrimeMinisterCover || article.image === "/images/india-modi-rising-northeast-investors-summit-2025.jpg" ? "object-[center_20%]" : article.image === singaporePrimeMinisterCover ? "object-[center_25%]" : ""} transition-transform duration-500 group-hover:scale-[1.04]`}
                      />
                    </div>
                    <div className="min-w-0">
                      <span className="text-[10px] leading-4 font-bold tracking-[0.11em] text-[#122a4d] uppercase">{article.kicker}</span>
                      <h3 className="mt-1.5 font-sans text-[16px] leading-[1.28] font-semibold text-[#122a4d] transition-colors group-hover:text-[#122a4d] sm:text-[17px]">{article.title}</h3>
                      <p className="mt-2 text-[11px] text-[#78817b]">{formatDate(article.date)}</p>
                    </div>
                  </Link>
                ))}
                <div className="mt-auto hidden border-t border-[#e0e3df] pt-4 text-[12px] text-[#69746d] md:block">
                  {mode === "insights"
                    ? "Source-linked briefings on developments across the global semiconductor ecosystem."
                    : "Exploring ideas across design, devices, manufacturing and the semiconductor ecosystem."}
                </div>
              </div>
            </section>
          )}
        </div>
      </div>

      <section ref={feedRef} id="research-feed" aria-labelledby="research-feed-heading" className="mx-auto w-full max-w-[1160px] scroll-mt-32 px-5 pt-9 pb-20 sm:px-8 xl:px-0">
            <div className="flex flex-col gap-4 border-b border-[#e6dfd2] pb-5 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-[11px] font-bold tracking-[0.14em] text-[#122a4d] uppercase">
                  {mode === "insights" ? "BSS-curated global briefings" : "BSS research & commentary"}
                </p>
                <h2 id="research-feed-heading" className="mt-1.5 font-sans text-[27px] leading-tight font-bold tracking-[-0.035em] text-[#122a4d] sm:text-[32px]">
                  {mode === "insights" ? "Latest global updates" : "Latest insights"}
                </h2>
              </div>
            </div>

            <div className="mt-5 grid gap-8 lg:grid-cols-[210px_minmax(0,1fr)] xl:grid-cols-[220px_minmax(0,1fr)] xl:gap-10">
              <aside aria-label={mode === "insights" ? "Global update search and filters" : "Article search and filters"} className="min-w-0 lg:border-r lg:border-[#e6dfd2] lg:pr-6 xl:pr-8">
                <label className="relative block">
                  <span className="sr-only">{mode === "insights" ? "Search global semiconductor updates" : "Search semiconductor research"}</span>
                  <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-[#748078]" aria-hidden="true" />
                  <input
                    type="search"
                    value={query}
                    onChange={(event) => { setQuery(event.target.value); setCurrentPage(1); }}
                    placeholder={mode === "insights" ? "Search updates" : "Search"}
                    className="h-12 w-full rounded-sm border border-[#d8d0c2] bg-white pr-10 pl-3 text-[14px] text-[#334b6a] outline-none placeholder:text-[#6f7972] focus:border-[#122a4d] focus:ring-2 focus:ring-[#122a4d]/15"
                  />
                </label>
                <h3 className="mt-8 border-b border-dotted border-[#7d8980] pb-3 text-[15px] font-bold text-[#28372d]">Filter by</h3>

                <FilterFacet
                  label="Topic"
                  icon={List}
                  options={activeTopicOptions}
                  selected={selectedTopics}
                  onToggle={(id) => toggleFacetValue(setSelectedTopics, id)}
                />
                <FilterFacet
                  label="Subtopic"
                  icon={Layers3}
                  options={activeSubtopicOptions}
                  selected={selectedSubtopics}
                  description="More specific areas within each topic"
                  onToggle={(id) => toggleFacetValue(setSelectedSubtopics, id)}
                />
                {mode === "articles" && (
                  <button
                    type="button"
                    onClick={() => toggleFacetValue(setSelectedArticleTypes, opinionFilterOption.id)}
                    aria-pressed={selectedArticleTypes.includes(opinionFilterOption.id)}
                    className={`flex min-h-12 w-full items-center justify-between gap-3 border-b border-dotted border-[#e6dfd2] py-3 text-left text-[16px] font-medium transition-colors hover:text-[#122a4d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e19a2d] sm:text-[17px] ${selectedArticleTypes.includes(opinionFilterOption.id) ? "text-[#122a4d]" : "text-[#263b59]"}`}
                  >
                    <span className="flex min-w-0 items-center gap-3">
                      <FileText className="size-[19px] shrink-0 text-[#334b6a]" strokeWidth={1.8} aria-hidden="true" />
                      <span>Opinion</span>
                    </span>
                    <span aria-hidden="true" className={`flex size-4 shrink-0 items-center justify-center rounded-[3px] border ${selectedArticleTypes.includes(opinionFilterOption.id) ? "border-[#122a4d] bg-[#122a4d] text-white" : "border-[#8a8790] bg-white"}`}>
                      {selectedArticleTypes.includes(opinionFilterOption.id) && <Check className="size-3" strokeWidth={2.5} />}
                    </span>
                  </button>
                )}
                <RegionFilterFacet
                  articles={articles}
                  selected={selectedRegions}
                  onApply={(selection) => {
                    setSelectedRegions(selection);
                    setCurrentPage(1);
                  }}
                />
                <ExpertFilterFacet
                  selected={selectedExperts}
                  onApply={(selection) => {
                    setSelectedExperts(selection);
                    setCurrentPage(1);
                  }}
                />
                <details className="group border-b border-dotted border-[#d8d0c2]">
                  <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 py-3 text-[16px] font-medium text-[#263b59] marker:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e19a2d] sm:text-[17px]">
                    <span className="flex items-center gap-3"><CalendarDays className="size-[19px] text-[#334b6a]" aria-hidden="true" />Date</span>
                    <ChevronDown className="size-4 shrink-0 text-[#67736b] transition-transform group-open:rotate-180" aria-hidden="true" />
                  </summary>
                  <label className="block pb-4">
                    <span className="sr-only">Filter by date</span>
                    <select value={dateRange} onChange={(event) => {
                      const value = event.target.value;
                      setDateRange(value);
                      setCurrentPage(1);
                      if (value === "30" || value === "90") {
                        const cutoff = new Date();
                        cutoff.setDate(cutoff.getDate() - Number(value));
                        setDateCutoff(`${cutoff.getFullYear()}-${String(cutoff.getMonth() + 1).padStart(2, "0")}-${String(cutoff.getDate()).padStart(2, "0")}`);
                      } else {
                        setDateCutoff("");
                      }
                    }} className="h-10 w-full rounded-sm border border-[#d8d0c2] bg-white px-2.5 text-[13px] text-[#334b6a] outline-none focus:border-[#122a4d] focus:ring-2 focus:ring-[#122a4d]/15">
                      <option value="all">Any date</option>
                      <option value="30">Past 30 days</option>
                      <option value="90">Past 90 days</option>
                      <option value="2026">2026</option>
                    </select>
                  </label>
                </details>

                <details className="group border-b border-dotted border-[#d8d0c2]">
                  <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 py-3 text-[16px] font-medium text-[#263b59] marker:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e19a2d] sm:text-[17px]">
                    <span className="flex items-center gap-3"><ArrowUpDown className="size-[19px] text-[#334b6a]" aria-hidden="true" />Sort by</span>
                    <ChevronDown className="size-4 shrink-0 text-[#67736b] transition-transform group-open:rotate-180" aria-hidden="true" />
                  </summary>
                  <label className="block pb-4">
                    <span className="sr-only">Sort by</span>
                    <select value={sortOrder} onChange={(event) => setSortOrder(event.target.value)} className="h-10 w-full rounded-sm border border-[#d8d0c2] bg-white px-2.5 text-[13px] text-[#334b6a] outline-none focus:border-[#122a4d] focus:ring-2 focus:ring-[#122a4d]/15">
                      <option value="newest">Newest</option>
                      <option value="oldest">Oldest</option>
                      <option value="title">Title A–Z</option>
                    </select>
                  </label>
                </details>

                {hasActiveFilters && (
                  <button type="button" onClick={clearFilters} className="mt-4 inline-flex h-9 items-center gap-1.5 text-[12px] font-semibold text-[#122a4d] hover:text-[#c2410c] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#e19a2d]">
                    <X className="size-3.5" aria-hidden="true" /> Clear filters
                  </button>
                )}
              </aside>

              <div className="min-w-0">
                <div className="flex min-h-12 flex-wrap items-center justify-between gap-3 border-b border-[#e6dfd2] pb-3">
                  <p aria-live="polite" className="text-[13px] text-[#69746d]">
                    {sortedArticles.length === 0
                      ? mode === "insights"
                        ? "No updates match these filters."
                      : "No articles match these filters."
                      : `Showing ${pageStart + 1}–${Math.min(pageStart + pageSize, sortedArticles.length)} of ${sortedArticles.length} ${mode === "insights" ? "updates" : "articles"}`}
                  </p>
                  <label className="flex shrink-0 items-center gap-2 text-[12px] font-medium text-[#68736c]">
                    <select
                      value={pageSize}
                      onChange={(event) => { setPageSize(Number(event.target.value)); setCurrentPage(1); }}
                      className="h-9 rounded-sm border border-[#d8d0c2] bg-white px-2.5 text-[13px] text-[#334b6a] outline-none focus:border-[#122a4d] focus:ring-2 focus:ring-[#122a4d]/15"
                      aria-label="Results per page"
                    >
                      {pageSizes.map((size) => <option key={size} value={size}>{size}</option>)}
                    </select>
                    <span>results at a time</span>
                  </label>
                </div>

            {visibleArticles.length > 0 ? (
              <ul className="mt-2 divide-y divide-[#e6dfd2]">
                {visibleArticles.map((article) => (
                  <li key={article.id} className="py-5 sm:py-6">
                    <Link href={`/news/${article.slug}` as Route} className="group grid gap-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e19a2d] sm:grid-cols-[190px_minmax(0,1fr)] sm:gap-5 lg:grid-cols-[210px_minmax(0,1fr)] lg:gap-6">
                      <div className={`relative aspect-[1.55] overflow-hidden sm:aspect-[1.42] ${article.image.endsWith(".svg") ? "bg-[#07182e]" : article.image === semiFoundationChallengeCover ? "bg-[#f6f6f6]" : article.image === semiconJapanArenaCover ? "bg-[#122a4d]" : "bg-[#f8f5ee]"}`}>
                        <ArticleThumbnailImage
                          article={article}
                          sizes="(min-width: 1024px) 210px, (min-width: 640px) 190px, 100vw"
                          className={article.image.endsWith(".svg") || article.image === semiconJapanArenaCover ? "!object-contain" : `object-cover ${article.image === jensenHuangCover ? "object-right" : article.image === samsungLeadershipCover || article.image === japanPrimeMinisterCover || article.image === "/images/india-modi-rising-northeast-investors-summit-2025.jpg" ? "object-[center_20%]" : article.image === singaporePrimeMinisterCover ? "object-[center_25%]" : ""} transition-transform duration-500 group-hover:scale-[1.035]`}
                        />
                      </div>
                      <div className="flex min-w-0 flex-col justify-center">
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] font-bold tracking-[0.13em] text-[#122a4d] uppercase">
                          <span>{article.kicker}</span>
                          <span aria-hidden="true" className="size-1 rounded-full bg-[#b18c41]" />
                          <span className="text-[#737d76]">{categoryLabel(article.category)}</span>
                        </div>
                        <h3 className="mt-2 font-sans text-[20px] leading-[1.25] font-semibold tracking-[-0.025em] text-[#122a4d] transition-colors group-hover:text-[#122a4d] sm:text-[22px]">
                          {article.title}
                        </h3>
                        <div className="mt-3 text-[#7a837d]">
                          <p className="text-[11px] font-medium">Bangladesh Semiconductor Society Editorial Team</p>
                          <time dateTime={article.date} className="mt-1 block text-[12px]">{formatDate(article.date)}</time>
                        </div>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="mt-6 border-y border-[#e6dfd2] py-12 text-center">
                <h3 className="text-lg font-semibold text-[#334b6a]">
                  {mode === "insights" && !hasActiveFilters
                    ? "Global briefings are being prepared"
                    : mode === "insights"
                      ? "No matching updates"
                      : "No matching articles"}
                </h3>
                <p className="mt-2 text-sm text-[#6d7770]">
                  {mode === "insights" && !hasActiveFilters
                    ? "Original BSS summaries with publisher details, dates and links to their sources will appear here."
                    : "Try a different search or remove one of the filters."}
                </p>
                {hasActiveFilters && <button type="button" onClick={clearFilters} className="mt-4 rounded-sm border border-[#122a4d] px-4 py-2 text-sm font-semibold text-[#122a4d] hover:bg-[#fff2dc]">Clear filters</button>}
              </div>
            )}

            {sortedArticles.length > 0 && (
              <nav aria-label={mode === "insights" ? "Global updates pagination" : "Articles pagination"} className="mt-5 flex flex-col gap-4 border-t border-[#e6dfd2] pt-5 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-[12px] text-[#748078]">Page {safePage} of {totalPages}</p>
                <div className="flex flex-wrap items-center gap-1.5">
                  <button type="button" onClick={() => changePage(Math.max(1, safePage - 1))} disabled={safePage === 1} className="inline-flex h-10 items-center gap-1 rounded-sm border border-[#d8d0c2] px-3 text-[12px] font-semibold text-[#334b6a] transition-colors hover:border-[#122a4d] hover:text-[#122a4d] disabled:cursor-not-allowed disabled:opacity-40">
                    <ArrowLeft className="size-3.5" aria-hidden="true" /> Previous
                  </button>
                  {Array.from({ length: totalPages }, (_, index) => index + 1).map((page) => (
                    <button key={page} type="button" onClick={() => changePage(page)} aria-current={safePage === page ? "page" : undefined} aria-label={`Page ${page}`} className={`size-10 rounded-sm border text-[13px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e19a2d] ${safePage === page ? "border-[#122a4d] bg-[#122a4d] text-white" : "border-[#d8d0c2] text-[#334b6a] hover:border-[#122a4d] hover:text-[#122a4d]"}`}>
                      {page}
                    </button>
                  ))}
                  <button type="button" onClick={() => changePage(Math.min(totalPages, safePage + 1))} disabled={safePage === totalPages} className="inline-flex h-10 items-center gap-1 rounded-sm border border-[#d8d0c2] px-3 text-[12px] font-semibold text-[#334b6a] transition-colors hover:border-[#122a4d] hover:text-[#122a4d] disabled:cursor-not-allowed disabled:opacity-40">
                    Next <ArrowRight className="size-3.5" aria-hidden="true" />
                  </button>
                </div>
              </nav>
            )}
              </div>
            </div>
      </section>
    </div>
  );
}
