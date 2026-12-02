import type { Article } from "@/content/schema";

const topicLabels: Record<string, string> = {
  "semiconductor-fundamentals": "Semiconductor fundamentals",
  "chip-design-engineering": "Chip design and engineering",
  "education-workforce": "Semiconductor education and workforce",
  "industry-ecosystem": "Semiconductor industry ecosystem",
  "global-developments": "Global semiconductor developments",
  "chip-design-eda": "Chip design and EDA",
  "vlsi-ic-design": "VLSI and integrated circuit design",
  "materials-devices": "Semiconductor materials and devices",
  "packaging-testing": "Semiconductor packaging and testing",
  "ai-chips-accelerators": "AI chips and accelerators",
  "hardware-security": "Hardware security",
  "policy-strategy": "Semiconductor policy and strategy",
  "skills-workforce": "Semiconductor skills and workforce",
  sustainability: "Semiconductor sustainability",
  "global-markets-companies-investment": "Semiconductor markets, companies and investment",
  "technology-frontiers-applications": "Semiconductor technology and applications",
  "research-manufacturing-packaging": "Semiconductor research, manufacturing and packaging",
  "supply-chains-trade-geopolitics": "Semiconductor supply chains, trade and geopolitics",
  "policy-talent-sustainability": "Semiconductor policy, talent and sustainability",
  "market-trends-investment": "Semiconductor market trends and investment",
  "company-industry-moves": "Semiconductor companies and industry developments",
  "ai-chips-computing": "AI chips and computing",
  "automotive-telecom-power": "Automotive, telecom and power semiconductors",
  "materials-equipment": "Semiconductor materials and equipment",
  "fabrication-process-technology": "Semiconductor fabrication and process technology",
  "advanced-packaging-testing": "Advanced packaging and chip testing",
  "research-breakthroughs": "Semiconductor research and breakthroughs",
  "trade-export-controls": "Semiconductor trade and export controls",
  "geopolitics-alliances": "Semiconductor geopolitics and alliances",
  "supply-chain-resilience": "Semiconductor supply-chain resilience",
  "policy-standards-incentives": "Semiconductor policy, standards and incentives",
  "talent-workforce": "Semiconductor talent and workforce",
  "energy-water-sustainability": "Semiconductor energy, water and sustainability",
};

function getTopicLabel(value: string) {
  return topicLabels[value] ?? value.replaceAll("-", " ");
}

const articleSearchTitles: Record<string, string> = {
  "bangladesh-semiconductor-society-collaborates-with-center-for-global-south-west-economic-and-human-development-to-advance-global-south-technology-cooperation":
    "BSS and Global South-West Center: Semiconductor Cooperation",
  "bangladesh-semiconductor-society-collaborates-with-the-artificial-intelligence-foundation-of-bangladesh-to-advance-ai-semiconductor-research-and-innovation":
    "BSS and AI Foundation Bangladesh: Chip Research",
  "bangladesh-semiconductor-society-collaborates-with-center-for-bangladesh-and-globalization-to-advance-semiconductor-policy-and-global-engagement":
    "BSS and Center for Bangladesh and Globalization: Chip Policy",
  "trump-administration-secures-an-additional-100-billion-us-semiconductor-manufacturing-investment-for-a-total-of-265-billion-from-tsmc":
    "Trump–TSMC: $100B U.S. Chip Investment, $265B Total",
  "bangladesh-semiconductor-society-collaborates-with-the-institution-of-cyber-security-bangladesh-to-strengthen-semiconductor-security":
    "BSS and Cyber Security Bangladesh: Semiconductor Security",
  "bangladesh-semiconductor-society-collaborates-with-isb-institute-of-stem-bangladesh-to-advance-stem-and-semiconductor-education":
    "BSS and Institute of STEM Bangladesh: Chip Education",
  "beyond-universities-why-bangladesh-needs-strong-scientific-research-institutions-to-build-its-semiconductor-industry":
    "Bangladesh’s Semiconductor Industry Needs Research Institutes",
  "can-a-country-build-a-semiconductor-industry-from-scratch-lessons-in-investment-infrastructure-and-innovation":
    "Can a Country Build a Semiconductor Industry from Scratch?",
  "why-modern-smartphones-are-becoming-smaller-but-more-powerful-the-rise-of-advanced-chip-packaging":
    "Smaller, More Powerful Smartphones: Advanced Chip Packaging",
  "building-a-semiconductor-industry-takes-time-lessons-for-bangladesh-from-asias-industrial-giants":
    "Bangladesh’s Chip Industry: Lessons from Asia’s Industrial Giants",
  "what-comes-after-todays-silicon-chips-exploring-the-next-generation-of-semiconductor-technology":
    "Beyond Silicon: What Comes Next for Semiconductor Technology",
  "japans-fujitsu-launches-monaka-server-cpu-as-buyers-seek-alternatives-to-us-and-chinese-chips":
    "Japan’s Fujitsu Monaka CPU: Buyers Seek Chip Alternatives",
  "amd-tsmc-intel-micron-and-broadcom-face-a-blood-bath-as-us-closes-ai-chip-export-loopholes":
    "AMD, TSMC, Intel, Micron & Broadcom: Blood Bath, AI Loopholes",
  "why-your-smartphone-needs-more-than-just-a-processor-understanding-semiconductor-materials":
    "Smartphone Semiconductor Materials Beyond the Processor",
  "who-will-build-the-chips-of-tomorrow-the-growing-global-demand-for-semiconductor-engineers":
    "Who Will Build Tomorrow’s Chips? Semiconductor Talent",
  "when-a-country-prioritises-semiconductors-as-its-second-largest-export-industry-bangladesh":
    "Bangladesh: Semiconductors as a Second-Largest Export Industry",
  "the-united-states-and-china-will-never-allow-india-to-become-a-semiconductor-superpower":
    "U.S.–China Competition and India’s Semiconductor Ambition",
  "us-china-chip-clash-new-rules-halt-some-advanced-chip-orders-for-chinese-designers":
    "U.S.–China Chip Clash: New Rules Halt Advanced Orders",
  "samsungs-new-chip-leaders-a-signal-across-memory-system-lsi-and-process-technology":
    "Samsung’s New Chip Leaders: Memory and System LSI",
  "who-powers-chatgpt-understanding-the-ai-chips-behind-modern-artificial-intelligence":
    "Who Powers ChatGPT? The AI Chips Behind Modern AI",
  "china-urges-the-netherlands-to-keep-chip-supply-chains-stable-amid-nexperia-dispute":
    "China and the Netherlands: Chip Supply Chain Stability",
  "from-student-research-to-chip-solutions-what-semis-global-challenge-could-change":
    "SEMI’s Global Challenge: Student Research to Chip Solutions",
  "jensen-huang-returns-to-nvidia-what-the-ceo-reversal-means-for-the-chip-industry":
    "Jensen Huang Returns to NVIDIA: What It Means for Chips",
  "the-terafab-ambition-can-elon-musk-challenge-the-global-semiconductor-industry":
    "The Terafab Ambition: Can Elon Musk Challenge the Chip Industry?",
  "how-is-a-computer-chip-actually-designed-from-an-idea-to-a-working-processor":
    "How Is a Computer Chip Designed? From Idea to Processor",
  "netherlands-puts-150-million-behind-global-south-talent-with-chips-in-focus":
    "Netherlands’ €150M Chip Talent Plan for the Global South",
  "why-the-world-is-competing-for-semiconductor-power-the-geopolitics-of-chips":
    "Why the World Competes for Chip Power: Geopolitics",
  "why-a-shortage-of-computer-chips-can-disrupt-car-production-and-raise-prices":
    "Why Chip Shortages Disrupt Car Production and Raise Prices",
  "the-invisible-software-behind-every-chip-understanding-eda-and-vlsi-design":
    "EDA and VLSI: The Software Behind Every Chip",
  "japans-rapidus-targets-2nm-production-in-hokkaido-as-scale-up-risks-emerge":
    "Japan’s Rapidus Targets 2nm: Production and Scale-Up Risks",
  "beyond-semiconductor-hype-bangladesh-needs-a-realistic-national-strategy":
    "Bangladesh’s Semiconductor Strategy: Beyond the Hype",
  "indias-12-billion-semiconductor-push-turning-commitments-into-capacity":
    "India’s $12B Semiconductor Push: Pledges to Capacity",
  "netherlands-builds-a-photonic-chip-pilot-line-for-europes-next-chip-wave":
    "Netherlands Builds a Photonic Chip Pilot Line",
  "sg-semiconductor-singapores-new-gateway-for-chip-research-and-industry":
    "Singapore’s Gateway for Chip Research and Industry",
  "japans-semicon-japan-2026-adds-a-techleadersarena-for-its-50th-edition":
    "Japan’s SEMICON 2026 Adds TechLeadersARENA for 50th Edition",
  "narendra-modi-urges-chip-ceos-to-help-drive-indias-semiconductor-push":
    "Narendra Modi Calls on CEOs to Drive India’s Chip Push",
  "why-one-chip-travels-across-the-world-before-reaching-your-smartphone":
    "Why One Chip Travels the World Before Reaching Your Phone",
  "asml-shares-slide-6-as-dutch-lawmakers-oppose-us-chip-export-curbs":
    "ASML Shares Fall 6% as Dutch Lawmakers Oppose U.S. Chip Curbs",
  "can-a-computer-chip-be-hacked-the-hidden-world-of-hardware-security":
    "Can a Computer Chip Be Hacked? Hardware Security Explained",
  "south-asias-semiconductor-moment-why-bangladesh-must-prepare-now":
    "South Asia’s Semiconductor Moment: Bangladesh Must Prepare",
  "malaysia-tightens-ai-chip-controls-seeks-clarity-from-washington":
    "Malaysia Tightens AI Chip Controls, Seeks U.S. Clarity",
  "japan-weighs-chip-procurement-plans-to-cut-single-supplier-risk":
    "Japan Weighs Chip Procurement to Cut Single-Supplier Risk",
  "why-universities-and-semiconductor-companies-need-each-other":
    "Why Universities and Chip Companies Need Each Other",
  "from-a-tiny-transistor-to-the-technology-that-runs-our-world":
    "From One Transistor to the Technology That Runs Our World",
};

export function getArticleSeoTitle(article: Article) {
  const mappedTitle = articleSearchTitles[article.slug];
  if (mappedTitle) return mappedTitle;
  if (article.title.length <= 63) return article.title;

  const excerpt = article.title.slice(0, 62);
  const wordEnd = excerpt.lastIndexOf(" ");
  return `${article.title.slice(0, wordEnd >= 48 ? wordEnd : 62).trimEnd()}…`;
}

export function getArticleSeoTags(article: Article) {
  const topicValues = [
    article.primaryTopic,
    ...(article.subtopics ?? []),
    article.insightTopic,
    ...(article.insightSubtopics ?? []),
  ];

  return [...new Set([
    article.kicker.trim(),
    ...topicValues.filter((value) => value !== undefined).map(getTopicLabel),
  ])];
}

export function getArticleSection(article: Article) {
  if (article.insightTopic) return getTopicLabel(article.insightTopic);
  if (article.editorialType === "opinion") return `${article.kicker} Opinion`;
  return article.kicker;
}
