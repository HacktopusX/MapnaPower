export type SeedPublication = {
  title: string;
  slug: string;
  category: "technology" | "engineering" | "sustainability" | "research" | "corporate";
  excerpt: string;
  publishedAt: string;
  authorName?: string;
  readMinutes?: number;
  featured?: boolean;
  tags?: string[];
};

export const DEFAULT_PUBLICATIONS: SeedPublication[] = [
  {
    title: "Power Systems in the Age of Decarbonization: MAPNA's Path Forward",
    slug: "power-systems-decarbonization",
    category: "technology",
    excerpt:
      "How combined-cycle efficiency, grid-scale storage, and indigenous turbine technology position MAPNA for the energy transition across domestic and regional markets.",
    publishedAt: "2025-06-15T12:00:00.000Z",
    authorName: "Dr. Reza Ahmadi",
    readMinutes: 8,
    featured: true,
    tags: ["Energy Transition", "Turbines", "Grid"],
  },
  {
    title: "EPC Execution at Scale: Lessons from 2,400 MW Commissioned YTD",
    slug: "epc-execution-at-scale",
    category: "engineering",
    excerpt:
      "A practitioner view on schedule risk, supply-chain resilience, and performance testing across MAPNA's active thermal and CHP portfolio.",
    publishedAt: "2025-05-28T12:00:00.000Z",
    authorName: "Sara Mohammadi",
    readMinutes: 6,
    tags: ["EPC", "Commissioning", "Project Delivery"],
  },
  {
    title: "Industrial Water Treatment: Integrating Power and Process Industries",
    slug: "industrial-water-treatment",
    category: "sustainability",
    excerpt:
      "Case insights from advanced wastewater treatment deployments for steel, petrochemical, and utility clients — and the circular-water opportunity.",
    publishedAt: "2025-05-10T12:00:00.000Z",
    authorName: "MAPNA Water Division",
    readMinutes: 5,
    tags: ["Water", "Sustainability", "Industry"],
  },
  {
    title: "Next-Generation Locomotive Platforms: Electrification Roadmap",
    slug: "locomotive-electrification-roadmap",
    category: "research",
    excerpt:
      "R&D priorities for passenger and freight traction — hybrid architectures, traction converters, and domestic supply-chain localization.",
    publishedAt: "2025-04-22T12:00:00.000Z",
    authorName: "MAPNA Locomotive Engineering",
    readMinutes: 7,
    tags: ["Rail", "R&D", "Electrification"],
  },
  {
    title: "Investor Communication in Capital-Intensive Engineering",
    slug: "investor-communication-engineering",
    category: "corporate",
    excerpt:
      "Translating milestone events — FAC, COD, and contract awards — into clear signals for equity and credit stakeholders.",
    publishedAt: "2025-04-08T12:00:00.000Z",
    authorName: "MAPNA Investor Relations",
    readMinutes: 4,
    tags: ["IR", "Governance", "Strategy"],
  },
  {
    title: "Gas Turbine Performance Optimization Under Variable Load",
    slug: "gas-turbine-performance-optimization",
    category: "technology",
    excerpt:
      "Operational strategies for part-load efficiency, maintenance intervals, and emissions compliance in peaking and mid-merit applications.",
    publishedAt: "2025-03-18T12:00:00.000Z",
    authorName: "Dr. Reza Ahmadi",
    readMinutes: 6,
    tags: ["Gas Turbines", "Operations", "Efficiency"],
  },
  {
    title: "Modular Balance-of-Plant Design for Faster Deployment",
    slug: "modular-balance-of-plant",
    category: "engineering",
    excerpt:
      "Standardized BOP packages that compress engineering cycles and de-risk field execution for repeat thermal plant configurations.",
    publishedAt: "2025-03-02T12:00:00.000Z",
    authorName: "Sara Mohammadi",
    readMinutes: 5,
    tags: ["BOP", "Modular", "Thermal Power"],
  },
  {
    title: "Carbon Management Pathways for Heavy Industry Clients",
    slug: "carbon-management-heavy-industry",
    category: "sustainability",
    excerpt:
      "Abatement levers, capture readiness, and partnership models for industrial decarbonization alongside MAPNA's power and process offerings.",
    publishedAt: "2025-02-14T12:00:00.000Z",
    authorName: "MAPNA Sustainability Office",
    readMinutes: 7,
    tags: ["Carbon", "Industry", "Policy"],
  },
  {
    title: "Digital Twins for Plant Lifecycle Management",
    slug: "digital-twins-lifecycle",
    category: "research",
    excerpt:
      "Early results from sensor fusion, predictive maintenance models, and operator training simulations across pilot deployments.",
    publishedAt: "2025-01-30T12:00:00.000Z",
    authorName: "MAPNA Digital Innovation Lab",
    readMinutes: 6,
    tags: ["Digital Twin", "AI", "O&M"],
  },
];
