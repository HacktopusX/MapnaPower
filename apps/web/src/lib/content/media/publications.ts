import { picsumUrl } from "@/lib/assets/images";

export type PublicationCategory =
  | "technology"
  | "engineering"
  | "sustainability"
  | "research"
  | "corporate";

export type Publication = {
  slug: string;
  title: string;
  excerpt: string;
  body: readonly string[];
  category: PublicationCategory;
  categoryLabel: string;
  tags: readonly string[];
  authorName: string;
  publishedAt: string;
  readMinutes: number;
  imageSeed: string;
  featured?: boolean;
};

export const PUBLICATIONS_HERO = {
  badge: "Read Our Publications",
  title: "Browse Our Resources",
  subtitle:
    "Technical papers, engineering insights, and industry perspectives from MAPNA Group leaders and specialists.",
} as const;

export const CATEGORY_FILTERS: { id: "all" | PublicationCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "technology", label: "Technology" },
  { id: "engineering", label: "Engineering" },
  { id: "sustainability", label: "Sustainability" },
  { id: "research", label: "Research" },
  { id: "corporate", label: "Corporate" },
];

export const CATEGORY_LABELS: Record<PublicationCategory, string> = {
  technology: "Technology",
  engineering: "Engineering",
  sustainability: "Sustainability",
  research: "Research & Development",
  corporate: "Corporate",
};

export const PUBLICATIONS: readonly Publication[] = [
  {
    slug: "power-systems-decarbonization",
    title: "Power Systems in the Age of Decarbonization: MAPNA's Path Forward",
    excerpt:
      "How combined-cycle efficiency, grid-scale storage, and indigenous turbine technology position MAPNA for the energy transition across domestic and regional markets.",
    body: [
      "The global power sector is undergoing a structural shift toward lower-carbon generation, higher renewable penetration, and more flexible grid assets. For MAPNA Group, this transition is not a departure from core competencies — it is an extension of decades spent designing, manufacturing, and integrating large thermal and electromechanical systems.",
      "Combined-cycle plants remain a critical bridge technology. MAPNA's indigenous gas turbine platforms, heat recovery systems, and balance-of-plant engineering deliver best-in-class efficiency at utility scale. Part-load optimization, fast-start capabilities, and emissions compliance under variable dispatch profiles are active R&D priorities.",
      "Grid-scale storage and hybrid configurations — pairing thermal assets with battery storage or renewable firming — represent the next wave of portfolio expansion. MAPNA's power-and-water integration experience positions the Group to serve industrial clients seeking resilient, lower-carbon energy solutions.",
      "For investors and policymakers, the message is clear: MAPNA is investing in technologies that extend the useful life of thermal infrastructure while opening pathways to deeper decarbonization over the coming decade.",
    ],
    category: "technology",
    categoryLabel: "Technology",
    tags: ["Energy Transition", "Turbines", "Grid"],
    authorName: "Dr. Reza Ahmadi",
    publishedAt: "2025-06-15",
    readMinutes: 8,
    imageSeed: "power-turbine",
    featured: true,
  },
  {
    slug: "epc-execution-at-scale",
    title: "EPC Execution at Scale: Lessons from 2,400 MW Commissioned YTD",
    excerpt:
      "A practitioner view on schedule risk, supply-chain resilience, and performance testing across MAPNA's active thermal and CHP portfolio.",
    body: [
      "Large-scale EPC delivery in capital-intensive sectors demands disciplined project controls, indigenous supply-chain depth, and rigorous performance testing protocols. MAPNA's commissioning track record this year — spanning multiple thermal and CHP facilities — offers practical lessons for stakeholders evaluating execution risk.",
      "Schedule compression begins at the engineering phase. Modular balance-of-plant packages, standardized interfaces, and repeat plant configurations reduce field rework and accelerate mechanical completion timelines.",
      "Supply-chain resilience remains a top-tier risk. MAPNA's vertically integrated manufacturing — turbines, generators, transformers, and key BOP components — provides a structural advantage relative to import-dependent competitors.",
      "Performance testing and FAC milestones are the ultimate de-risking events for investors. Transparent communication around test results, guarantee compliance, and commercial handover dates builds long-term credibility with equity and credit markets.",
    ],
    category: "engineering",
    categoryLabel: "Engineering",
    tags: ["EPC", "Commissioning", "Project Delivery"],
    authorName: "Sara Mohammadi",
    publishedAt: "2025-05-28",
    readMinutes: 6,
    imageSeed: "construction-site",
  },
  {
    slug: "industrial-water-treatment",
    title: "Industrial Water Treatment: Integrating Power and Process Industries",
    excerpt:
      "Case insights from advanced wastewater treatment deployments for steel, petrochemical, and utility clients — and the circular-water opportunity.",
    body: [
      "Water scarcity and environmental regulation are driving industrial clients toward advanced treatment solutions that integrate with power and process infrastructure. MAPNA's water division has commissioned sanitary and advanced treatment sections across steel, petrochemical, and utility sectors.",
      "The technical challenge is not treatment alone — it is systems integration. Heat recovery, power supply, chemical dosing, and remote monitoring must operate as a unified plant, often alongside existing production facilities with minimal downtime windows.",
      "Circular-water models — reuse, zero-liquid-discharge configurations, and heat integration — are emerging as differentiators in MAPNA's industrial water portfolio. Early adopters in heavy industry are seeing both regulatory compliance and operational cost benefits.",
    ],
    category: "sustainability",
    categoryLabel: "Sustainability",
    tags: ["Water", "Sustainability", "Industry"],
    authorName: "MAPNA Water Division",
    publishedAt: "2025-05-10",
    readMinutes: 5,
    imageSeed: "water-treatment",
  },
  {
    slug: "locomotive-electrification-roadmap",
    title: "Next-Generation Locomotive Platforms: Electrification Roadmap",
    excerpt:
      "R&D priorities for passenger and freight traction — hybrid architectures, traction converters, and domestic supply-chain localization.",
    body: [
      "Rail electrification and next-generation locomotive platforms are strategic growth vectors for MAPNA's mobility division. Joint cooperation with national rail operators reinforces long-term demand for passenger locomotive production and technology transfer.",
      "Hybrid traction architectures — combining diesel-electric baselines with battery augmentation and eventual catenary compatibility — offer a pragmatic pathway for networks with partial electrification. Traction converter efficiency and regenerative braking recovery are key performance metrics.",
      "Domestic supply-chain localization reduces import dependency for critical components while building industrial capacity aligned with national industrial policy objectives.",
    ],
    category: "research",
    categoryLabel: "Research & Development",
    tags: ["Rail", "R&D", "Electrification"],
    authorName: "MAPNA Locomotive Engineering",
    publishedAt: "2025-04-22",
    readMinutes: 7,
    imageSeed: "locomotive",
  },
  {
    slug: "investor-communication-engineering",
    title: "Investor Communication in Capital-Intensive Engineering",
    excerpt:
      "Translating milestone events — FAC, COD, and contract awards — into clear signals for equity and credit stakeholders.",
    body: [
      "Capital-intensive engineering groups face a unique investor relations challenge: value creation is lumpy, milestone-driven, and often opaque to non-technical stakeholders. MAPNA's IR practice focuses on translating operational events into clear financial and strategic signals.",
      "FAC and COD milestones reduce execution risk and typically precede revenue recognition under long-term arrangements. Contract awards signal backlog growth and sector positioning. Leadership transitions require proactive narrative management.",
      "Consistent, transparent communication — paired with accessible technical explainers — builds the trust required for long-duration equity and credit relationships in emerging market industrial contexts.",
    ],
    category: "corporate",
    categoryLabel: "Corporate",
    tags: ["IR", "Governance", "Strategy"],
    authorName: "MAPNA Investor Relations",
    publishedAt: "2025-04-08",
    readMinutes: 4,
    imageSeed: "corporate-meeting",
  },
  {
    slug: "gas-turbine-performance-optimization",
    title: "Gas Turbine Performance Optimization Under Variable Load",
    excerpt:
      "Operational strategies for part-load efficiency, maintenance intervals, and emissions compliance in peaking and mid-merit applications.",
    body: [
      "Variable renewable penetration increases cycling duty on thermal assets. Gas turbines operating in peaking and mid-merit roles must maintain efficiency, emissions compliance, and component life under frequent start-stop and part-load conditions.",
      "MAPNA's service and O&M teams deploy condition monitoring, predictive maintenance models, and operator training programs to optimize performance across the installed fleet. Digital instrumentation enables earlier detection of combustion anomalies and hot-gas-path degradation.",
      "Part-load efficiency maps and operational guidelines — tailored to local grid dispatch patterns — help asset owners maximize revenue capture while protecting long-term equipment health.",
    ],
    category: "technology",
    categoryLabel: "Technology",
    tags: ["Gas Turbines", "Operations", "Efficiency"],
    authorName: "Dr. Reza Ahmadi",
    publishedAt: "2025-03-18",
    readMinutes: 6,
    imageSeed: "gas-turbine",
  },
  {
    slug: "modular-balance-of-plant",
    title: "Modular Balance-of-Plant Design for Faster Deployment",
    excerpt:
      "Standardized BOP packages that compress engineering cycles and de-risk field execution for repeat thermal plant configurations.",
    body: [
      "Balance-of-plant engineering often dominates schedule risk on thermal projects. MAPNA's modular BOP approach standardizes piping modules, electrical bays, and auxiliary systems for repeat CCPP and CHP configurations.",
      "Factory acceptance testing of modular assemblies reduces field welding, improves quality control, and compresses mechanical completion timelines. Interfaces with gas turbines and generators are pre-validated in engineering models before site mobilization.",
      "For repeat customers and regional markets, modular BOP delivers predictable cost and schedule outcomes — a competitive advantage in tender environments with aggressive commercial deadlines.",
    ],
    category: "engineering",
    categoryLabel: "Engineering",
    tags: ["BOP", "Modular", "Thermal Power"],
    authorName: "Sara Mohammadi",
    publishedAt: "2025-03-02",
    readMinutes: 5,
    imageSeed: "modular-plant",
  },
  {
    slug: "carbon-management-heavy-industry",
    title: "Carbon Management Pathways for Heavy Industry Clients",
    excerpt:
      "Abatement levers, capture readiness, and partnership models for industrial decarbonization alongside MAPNA's power and process offerings.",
    body: [
      "Heavy industry clients face mounting pressure to reduce scope 1 and scope 2 emissions while maintaining production throughput. MAPNA's sustainability office works with steel, petrochemical, and utility clients to identify pragmatic abatement pathways.",
      "Efficiency upgrades, fuel switching, and process heat integration offer near-term wins. Carbon capture readiness — designing plants with future retrofit pathways — is increasingly specified in new project tenders.",
      "Partnership models that combine MAPNA's power engineering with client process knowledge create integrated solutions that are technically credible and commercially viable.",
    ],
    category: "sustainability",
    categoryLabel: "Sustainability",
    tags: ["Carbon", "Industry", "Policy"],
    authorName: "MAPNA Sustainability Office",
    publishedAt: "2025-02-14",
    readMinutes: 7,
    imageSeed: "industrial-plant",
  },
  {
    slug: "digital-twins-lifecycle",
    title: "Digital Twins for Plant Lifecycle Management",
    excerpt:
      "Early results from sensor fusion, predictive maintenance models, and operator training simulations across pilot deployments.",
    body: [
      "Digital twin technology — combining real-time sensor data with physics-based models — is moving from pilot to production across MAPNA's installed fleet. Early deployments focus on predictive maintenance for rotating equipment and combustion system health monitoring.",
      "Operator training simulations built on digital twin platforms reduce commissioning risk and improve response times during upset conditions. Sensor fusion algorithms integrate vibration, temperature, and performance data into unified health scores.",
      "The long-term vision is lifecycle management: from design optimization through operations, maintenance planning, and eventual repowering decisions — all informed by a continuously updated digital representation of each asset.",
    ],
    category: "research",
    categoryLabel: "Research & Development",
    tags: ["Digital Twin", "AI", "O&M"],
    authorName: "MAPNA Digital Innovation Lab",
    publishedAt: "2025-01-30",
    readMinutes: 6,
    imageSeed: "digital-dashboard",
  },
];

export function publicationImageUrl(seed: string, width: number, height: number): string {
  return picsumUrl(seed, width, height);
}

export function formatPublicationDate(isoDate: string): string {
  const date = new Date(isoDate.includes("T") ? isoDate : `${isoDate}T12:00:00`);
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function getFeaturedPublication(): Publication {
  return PUBLICATIONS.find((p) => p.featured) ?? PUBLICATIONS[0];
}

export function getPublicationBySlug(slug: string): Publication | undefined {
  return PUBLICATIONS.find((p) => p.slug === slug);
}

export function getPublicationsByCategory(category: "all" | PublicationCategory): Publication[] {
  if (category === "all") return [...PUBLICATIONS];
  return PUBLICATIONS.filter((p) => p.category === category);
}

export function getCategoryCounts(): Record<"all" | PublicationCategory, number> {
  const counts = {
    all: PUBLICATIONS.length,
    technology: 0,
    engineering: 0,
    sustainability: 0,
    research: 0,
    corporate: 0,
  } satisfies Record<"all" | PublicationCategory, number>;

  for (const publication of PUBLICATIONS) {
    counts[publication.category] += 1;
  }

  return counts;
}

export function getTrendingPublications(limit = 5): Publication[] {
  return [...PUBLICATIONS]
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
    .slice(0, limit);
}

export function getRelatedPublications(publication: Publication, limit = 3): Publication[] {
  return PUBLICATIONS.filter(
    (p) => p.slug !== publication.slug && p.category === publication.category,
  ).slice(0, limit);
}

export function searchPublications(query: string): Publication[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return [...PUBLICATIONS];

  return PUBLICATIONS.filter(
    (p) =>
      p.title.toLowerCase().includes(normalized) ||
      p.excerpt.toLowerCase().includes(normalized) ||
      p.authorName.toLowerCase().includes(normalized) ||
      p.tags.some((tag) => tag.toLowerCase().includes(normalized)) ||
      p.categoryLabel.toLowerCase().includes(normalized),
  );
}
