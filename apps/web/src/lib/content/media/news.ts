import { picsumUrl } from "@/lib/assets/images";

export type NewsSector = "power" | "oil-gas" | "rail" | "rd" | "corporate";

export type MilestoneType =
  | "commissioning"
  | "fac"
  | "contract"
  | "appointment"
  | "innovation";

export type NewsArticle = {
  slug: string;
  title: string;
  excerpt: string;
  body: readonly string[];
  category: string;
  sector: NewsSector;
  milestoneType?: MilestoneType;
  impactMetric?: string;
  location?: string;
  publishedAt: string;
  readMinutes: number;
  imageSeed: string;
  isFeatured?: boolean;
  keyFacts?: readonly { label: string; value: string }[];
};

export const NEWS_HERO = {
  eyebrow: "Media & News",
  title: ["Signals", "& Scale"],
  subtitle:
    "Operational milestones, strategic partnerships, and technology leadership across MAPNA's power, water, and industrial portfolio.",
  backgroundSeed: "powerplant",
} as const;

export const PORTFOLIO_PULSE = [
  { value: 2400, suffix: " MW", label: "Capacity commissioned (YTD)" },
  { value: 12, suffix: "", label: "Plants under active construction" },
  { value: 3, suffix: "", label: "FAC milestones this quarter" },
  { value: 60000, suffix: " MW", label: "Electricity generated (group lifetime)" },
] as const;

export const SECTOR_FILTERS: { id: "all" | NewsSector; label: string }[] = [
  { id: "all", label: "All News" },
  { id: "power", label: "Power & Water" },
  { id: "oil-gas", label: "Oil & Gas" },
  { id: "rail", label: "Rail & Mobility" },
  { id: "rd", label: "R&D" },
  { id: "corporate", label: "Corporate" },
];

export const IR_SIDEBAR = {
  title: "Investor Relations",
  links: [
    { label: "Shareholders Overview", href: "/shareholders" },
    { label: "Financial Reports", href: "/shareholders/reports" },
    { label: "Annual Reports", href: "/shareholders/annual-reports" },
    { label: "Investor Calendar", href: "/shareholders/calendar" },
    { label: "Contact IR Team", href: "/shareholders/contact" },
  ],
  topStoriesLabel: "Top stories this quarter",
} as const;

export const NEWS_LOCATIONS = [
  { id: "khorramabad", label: "Khorramabad", x: 27.8, y: 32.1, slug: "khorramabad-fac" },
  { id: "tehran", label: "Tehran", x: 40.4, y: 21, slug: "tehran-ev-charging" },
  { id: "esfahan", label: "Esfahan", x: 41.6, y: 36.2, slug: "esfahan-steel-wastewater" },
  { id: "khuzestan", label: "Khuzestan", x: 29.2, y: 42.7, slug: "nioc-oil-field-contracts" },
] as const;

export const NEWS_ARTICLES: readonly NewsArticle[] = [
  {
    slug: "khorramabad-fac",
    title: "MAPNA Group Receives FAC for Steam Unit of Khorramabad CCPP",
    excerpt:
      "Final acceptance certificate for the steam unit marks a major de-risking milestone for the combined cycle project and reinforces MAPNA's EPC execution track record in thermal power.",
    body: [
      "MAPNA Group has received the Final Acceptance Certificate (FAC) for the steam unit of the Khorramabad Combined Cycle Power Plant (CCPP), a landmark achievement that confirms commercial readiness of a key segment of the project.",
      "The FAC represents the formal handover of the steam cycle to the client after successful performance testing, validating efficiency, reliability, and emissions parameters against contract guarantees. For investors, FAC milestones reduce execution risk and typically precede revenue recognition under long-term power purchase arrangements.",
      "Khorramabad CCPP is part of MAPNA's broader portfolio in combined cycle generation, where the Group integrates gas turbines, heat recovery systems, and balance-of-plant engineering. The project underscores MAPNA's position as both equipment manufacturer and large complex system integrator in Iran's power sector.",
      "MAPNA continues to pursue similar thermal and CHP projects domestically and in regional markets, leveraging indigenous turbine technology and decades of turnkey delivery experience.",
    ],
    category: "Commissioning",
    sector: "power",
    milestoneType: "fac",
    impactMetric: "FAC — steam unit accepted",
    location: "Khorramabad, Lorestan",
    publishedAt: "2024-03-08",
    readMinutes: 4,
    imageSeed: "powerplant",
    isFeatured: true,
    keyFacts: [
      { label: "Project", value: "Khorramabad CCPP" },
      { label: "Milestone", value: "FAC — steam unit" },
      { label: "Sector", value: "Thermal power / CCPP" },
      { label: "Location", value: "Khorramabad, Lorestan" },
      { label: "Status", value: "Commercial acceptance" },
    ],
  },
  {
    slug: "railways-ceo-visit",
    title:
      "IRI Railways' CEO Highlights Joint Cooperation with MAPNA Group During Visit to MAPNA Locomotive Factory",
    excerpt:
      "Senior rail sector leadership reaffirmed long-term cooperation on passenger locomotive production and electrification — a signal of sustained backlog in MAPNA's mobility division.",
    body: [
      "The CEO of Islamic Republic of Iran Railways (RAI) visited MAPNA's locomotive manufacturing facilities, emphasizing the strategic importance of joint cooperation between the national rail operator and MAPNA Group.",
      "During the visit, executives reviewed production capacity for passenger locomotives, localization progress, and alignment with Iran's rail electrification roadmap. MAPNA's rail division has expanded from domestic deliveries toward regional export ambitions.",
      "For shareholders, rail represents a long-cycle, counter-cyclical complement to MAPNA's power portfolio, with multi-year contracts and recurring maintenance revenue potential.",
    ],
    category: "Strategic Partnership",
    sector: "rail",
    milestoneType: "contract",
    impactMetric: "National rail — locomotive partnership",
    location: "MAPNA Locomotive Factory",
    publishedAt: "2024-03-01",
    readMinutes: 3,
    imageSeed: "railway",
    keyFacts: [
      { label: "Partner", value: "Islamic Republic of Iran Railways" },
      { label: "Focus", value: "Locomotive production & electrification" },
      { label: "Division", value: "Rail & Mobility" },
    ],
  },
  {
    slug: "esfahan-steel-wastewater",
    title:
      "Commissioning of Sanitary and Advanced Treatment Sections of Esfahan Steel Co. Wastewater Treatment Plant",
    excerpt:
      "Advanced wastewater treatment sections enter operation — expanding MAPNA's power-and-water integration capabilities for industrial clients.",
    body: [
      "MAPNA has completed commissioning of sanitary and advanced treatment sections at the Esfahan Steel Company wastewater treatment plant, delivering industrial-grade water management for one of Iran's largest steel producers.",
      "The project reflects MAPNA's combined power and water desalination expertise applied to industrial environmental compliance — a growing segment as heavy industry faces stricter effluent standards.",
      "Water infrastructure projects diversify MAPNA's revenue mix beyond pure generation, with recurring O&M potential and cross-sell into MAPNA's existing power plant client base.",
    ],
    category: "Commissioning",
    sector: "power",
    milestoneType: "commissioning",
    impactMetric: "Industrial water — advanced treatment live",
    location: "Esfahan",
    publishedAt: "2024-02-22",
    readMinutes: 3,
    imageSeed: "infrastructure",
    keyFacts: [
      { label: "Client", value: "Esfahan Steel Co." },
      { label: "Scope", value: "Wastewater treatment — sanitary & advanced" },
      { label: "Location", value: "Esfahan" },
    ],
  },
  {
    slug: "khalil-behbahani-ceo",
    title: "Khalil Behbahani Appointed as New CEO of MAPNA Group",
    excerpt:
      "Board-approved leadership transition positions the Group for continued execution across power, oil & gas, and rail — with emphasis on investor communication and portfolio coordination.",
    body: [
      "MAPNA Group's Board of Directors has appointed Khalil Behbahani as Chief Executive Officer, effective immediately, following a structured succession process.",
      "Mr. Behbahani brings extensive experience in group strategy, investor relations, and cross-division coordination. The appointment signals continuity in MAPNA's long-term industrial development agenda while strengthening governance visibility for capital markets.",
      "The CEO will oversee thermal and renewable power projects, CHP, desalination, oil & gas EPC, and rail mobility — MAPNA's core revenue pillars.",
    ],
    category: "Leadership",
    sector: "corporate",
    milestoneType: "appointment",
    impactMetric: "Group CEO — board appointment",
    location: "Tehran",
    publishedAt: "2024-02-10",
    readMinutes: 2,
    imageSeed: "engineering",
    keyFacts: [
      { label: "Appointment", value: "Khalil Behbahani — CEO" },
      { label: "Approved by", value: "Board of Directors" },
      { label: "Focus areas", value: "Strategy, IR, cross-division coordination" },
    ],
  },
  {
    slug: "tehran-ev-charging",
    title: "MAPNA Group Inaugurates 2-Megawatt EV Charging Station in Eastern Tehran",
    excerpt:
      "Grid-connected fast-charging hub demonstrates MAPNA's pivot into electrification infrastructure — adjacent to core power engineering competencies.",
    body: [
      "MAPNA Group has inaugurated a 2-megawatt electric vehicle charging station in eastern Tehran, one of the largest publicly accessible fast-charging installations in the capital region.",
      "The facility integrates MAPNA's power systems expertise with emerging mobility infrastructure, positioning the Group to capture value from transport electrification trends aligned with national energy policy.",
      "While modest in absolute MW terms, the project signals MAPNA's willingness to pilot new revenue lines and technology adjacencies beyond traditional EPC contracts.",
    ],
    category: "Innovation",
    sector: "power",
    milestoneType: "innovation",
    impactMetric: "2 MW — EV fast-charging hub",
    location: "Eastern Tehran",
    publishedAt: "2024-02-05",
    readMinutes: 3,
    imageSeed: "turbine",
    keyFacts: [
      { label: "Capacity", value: "2 MW fast-charging" },
      { label: "Location", value: "Eastern Tehran" },
      { label: "Segment", value: "Electrification infrastructure" },
    ],
  },
  {
    slug: "nioc-oil-field-contracts",
    title: "NIOC and MAPNA Sign New Oil Field Contracts",
    excerpt:
      "New upstream agreements expand MAPNA's qualified contractor status in exploration and development — diversifying beyond power into strategic oil & gas execution.",
    body: [
      "The National Iranian Oil Company (NIOC) and MAPNA Group have signed new contracts covering oil field development, extending MAPNA's presence in upstream operations.",
      "MAPNA became one of the first Iranian industrial contractors qualified for oil exploration and development, with agreements spanning fields in Khuzestan Province including Danan, Parsi, and Paranj.",
      "Oil & gas provides MAPNA with project scale and international partnership opportunities complementary to its domestic power dominance, supporting the Group's diversification strategy articulated to investors.",
    ],
    category: "Contract",
    sector: "oil-gas",
    milestoneType: "contract",
    impactMetric: "NIOC — upstream field development",
    location: "Khuzestan Province",
    publishedAt: "2024-01-28",
    readMinutes: 4,
    imageSeed: "pipeline",
    keyFacts: [
      { label: "Counterparty", value: "National Iranian Oil Company (NIOC)" },
      { label: "Scope", value: "Oil field development" },
      { label: "Region", value: "Khuzestan Province" },
    ],
  },
  {
    slug: "mapna-wit-oil-gas",
    title: "MAPNA WIT Joins the Oil and Gas Sector",
    excerpt:
      "Water and industrial treatment subsidiary enters oil & gas — cross-selling MAPNA's engineering stack into a high-value vertical.",
    body: [
      "MAPNA Water and Industrial Treatment (WIT) has formally entered the oil and gas sector, applying water treatment and industrial process expertise to upstream and downstream clients.",
      "The move leverages synergies across MAPNA subsidiaries, allowing integrated bids that combine power, water, and process engineering — a differentiator in complex industrial tenders.",
    ],
    category: "Business Expansion",
    sector: "oil-gas",
    milestoneType: "innovation",
    impactMetric: "WIT — oil & gas market entry",
    location: "Iran",
    publishedAt: "2024-01-15",
    readMinutes: 2,
    imageSeed: "infrastructure",
  },
  {
    slug: "ev-adoption-iran",
    title: "Challenges of EV Adoption in Iran",
    excerpt:
      "MAPNA R&D analyzes grid readiness, charging infrastructure gaps, and policy levers shaping electrification — informing the Group's mobility investment thesis.",
    body: [
      "MAPNA's research teams have published an analysis of electric vehicle adoption challenges in Iran, covering grid capacity, charging infrastructure distribution, battery supply chains, and regulatory frameworks.",
      "The study informs MAPNA's product roadmap for electrification — including charging hardware, grid integration, and potential partnerships with automakers and utilities.",
      "For investors, MAPNA's proactive R&D on EV trends demonstrates forward-looking capital allocation in adjacent growth markets.",
    ],
    category: "Research",
    sector: "rd",
    milestoneType: "innovation",
    impactMetric: "R&D — EV market analysis",
    location: "Tehran",
    publishedAt: "2024-01-08",
    readMinutes: 5,
    imageSeed: "engineering",
  },
  {
    slug: "mgt70-gas-turbine",
    title: "MGT-70 Gas Turbine — Indigenous Design Milestone",
    excerpt:
      "In-house developed MGT-70 turbine strengthens localization narrative and margin protection against import dependency in Iran's power expansion program.",
    body: [
      "MAPNA's MGT-70 gas turbine — developed entirely in-house — represents a cornerstone of the Group's technology ownership strategy, moving beyond licensed production to indigenous design.",
      "Gas turbine localization reduces foreign exchange exposure, improves spare parts availability, and supports MAPNA's ranking among global power plant manufacturers.",
      "The MGT-70 program aligns with Iran's power capacity expansion and MAPNA's 50% share in national power development, a key metric for institutional investors assessing market position.",
    ],
    category: "Technology",
    sector: "rd",
    milestoneType: "innovation",
    impactMetric: "MGT-70 — indigenous gas turbine",
    location: "MAPNA Turbine Works",
    publishedAt: "2023-12-18",
    readMinutes: 4,
    imageSeed: "turbine",
    keyFacts: [
      { label: "Product", value: "MGT-70 gas turbine" },
      { label: "Origin", value: "Indigenous MAPNA design" },
      { label: "Strategic value", value: "Import substitution & margin" },
    ],
  },
  {
    slug: "thermal-power-conference",
    title: "MAPNA Hosts Annual Conference on the Thermal Power Industry",
    excerpt:
      "University partnerships and thesis support reinforce MAPNA's R&D ecosystem — a long-term competitiveness signal for power sector investors.",
    body: [
      "MAPNA organized its annual Conference on the Thermal Power Industry, convening researchers, university partners, and industry practitioners to review projects across generation efficiency, emissions reduction, and new product development.",
      "Supporting MSc and PhD theses remains central to MAPNA's knowledge network strategy, building a pipeline of engineering talent tied to the Group's product roadmap.",
    ],
    category: "R&D",
    sector: "rd",
    milestoneType: "innovation",
    impactMetric: "Annual thermal power R&D conference",
    location: "Tehran",
    publishedAt: "2023-12-05",
    readMinutes: 3,
    imageSeed: "powerplant",
  },
];

export function newsImageUrl(seed: string, width: number, height: number): string {
  return picsumUrl(seed, width, height);
}

export function formatNewsDate(iso: string): string {
  return new Date(`${iso}T12:00:00`).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export function getFeaturedArticle(): NewsArticle {
  return NEWS_ARTICLES.find((a) => a.isFeatured) ?? NEWS_ARTICLES[0];
}

export function getArticleBySlug(slug: string): NewsArticle | undefined {
  return NEWS_ARTICLES.find((a) => a.slug === slug);
}

export function getArticlesBySector(sector: "all" | NewsSector): NewsArticle[] {
  if (sector === "all") return [...NEWS_ARTICLES];
  return NEWS_ARTICLES.filter((a) => a.sector === sector);
}

export function getSectorCounts(): Record<"all" | NewsSector, number> {
  const counts = {
    all: NEWS_ARTICLES.length,
    power: 0,
    "oil-gas": 0,
    rail: 0,
    rd: 0,
    corporate: 0,
  } satisfies Record<"all" | NewsSector, number>;

  for (const article of NEWS_ARTICLES) {
    counts[article.sector] += 1;
  }

  return counts;
}

export function getMilestoneArticles(): NewsArticle[] {
  return NEWS_ARTICLES.filter(
    (a) =>
      a.sector === "power" &&
      (a.milestoneType === "commissioning" || a.milestoneType === "fac"),
  ).sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export function getRelatedArticles(article: NewsArticle, limit = 3): NewsArticle[] {
  return NEWS_ARTICLES.filter((a) => a.slug !== article.slug && a.sector === article.sector)
    .slice(0, limit);
}

export function getTopQuarterStories(limit = 5): NewsArticle[] {
  return [...NEWS_ARTICLES]
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
    .slice(0, limit);
}

export function getLatestTickerItems(limit = 6): { title: string; imageUrl: string; href: string }[] {
  return [...NEWS_ARTICLES]
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
    .slice(0, limit)
    .map((a) => ({
      title: a.title,
      imageUrl: newsImageUrl(a.imageSeed, 400, 300),
      href: `/media/news/${a.slug}`,
    }));
}

export function isRecentArticle(iso: string, days = 30): boolean {
  const published = new Date(`${iso}T12:00:00`).getTime();
  const cutoff = Date.now() - days * 24 * 60 * 60 * 1000;
  return published >= cutoff;
}
