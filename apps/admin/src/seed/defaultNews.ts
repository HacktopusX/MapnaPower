export type SeedNewsArticle = {
  title: string;
  slug: string;
  category: string;
  excerpt: string;
  publishedAt: string;
  breakingNewsOnToast?: boolean;
  toastTag?: string;
};

/** Mirrors public-site `NEWS_ARTICLES` for CMS seeding and dev toggles. */
export const DEFAULT_NEWS: SeedNewsArticle[] = [
  {
    title: "MAPNA Group Receives FAC for Steam Unit of Khorramabad CCPP",
    slug: "khorramabad-fac",
    category: "Commissioning",
    excerpt:
      "Final acceptance certificate for the steam unit marks a major de-risking milestone for the combined cycle project and reinforces MAPNA's EPC execution track record in thermal power.",
    publishedAt: "2024-03-08T12:00:00.000Z",
    breakingNewsOnToast: true,
    toastTag: "Breaking News",
  },
  {
    title:
      "IRI Railways' CEO Highlights Joint Cooperation with MAPNA Group During Visit to MAPNA Locomotive Factory",
    slug: "railways-ceo-visit",
    category: "Strategic Partnership",
    excerpt:
      "Senior rail sector leadership reaffirmed long-term cooperation on passenger locomotive production and electrification — a signal of sustained backlog in MAPNA's mobility division.",
    publishedAt: "2024-03-01T12:00:00.000Z",
  },
  {
    title:
      "Commissioning of Sanitary and Advanced Treatment Sections of Esfahan Steel Co. Wastewater Treatment Plant",
    slug: "esfahan-steel-wastewater",
    category: "Commissioning",
    excerpt:
      "Advanced wastewater treatment sections enter operation — expanding MAPNA's power-and-water integration capabilities for industrial clients.",
    publishedAt: "2024-02-22T12:00:00.000Z",
  },
  {
    title: "Khalil Behbahani Appointed as New CEO of MAPNA Group",
    slug: "khalil-behbahani-ceo",
    category: "Leadership",
    excerpt:
      "Board-approved leadership transition positions the Group for continued execution across power, oil & gas, and rail — with emphasis on investor communication and portfolio coordination.",
    publishedAt: "2024-02-10T12:00:00.000Z",
  },
  {
    title: "MAPNA Group Inaugurates 2-Megawatt EV Charging Station in Eastern Tehran",
    slug: "tehran-ev-charging",
    category: "Innovation",
    excerpt:
      "Grid-connected fast-charging hub demonstrates MAPNA's pivot into electrification infrastructure — adjacent to core power engineering competencies.",
    publishedAt: "2024-02-05T12:00:00.000Z",
  },
  {
    title: "NIOC and MAPNA Sign New Oil Field Contracts",
    slug: "nioc-oil-field-contracts",
    category: "Contract",
    excerpt:
      "New upstream agreements expand MAPNA's qualified contractor status in exploration and development — diversifying beyond power into strategic oil & gas execution.",
    publishedAt: "2024-01-28T12:00:00.000Z",
  },
  {
    title: "MAPNA WIT Joins the Oil and Gas Sector",
    slug: "mapna-wit-oil-gas",
    category: "Business Expansion",
    excerpt:
      "Water and industrial treatment subsidiary enters oil & gas — cross-selling MAPNA's engineering stack into a high-value vertical.",
    publishedAt: "2024-01-15T12:00:00.000Z",
  },
  {
    title: "Challenges of EV Adoption in Iran",
    slug: "ev-adoption-iran",
    category: "Research",
    excerpt:
      "MAPNA R&D analyzes grid readiness, charging infrastructure gaps, and policy levers shaping electrification — informing the Group's mobility investment thesis.",
    publishedAt: "2024-01-08T12:00:00.000Z",
  },
  {
    title: "MGT-70 Gas Turbine — Indigenous Design Milestone",
    slug: "mgt70-gas-turbine",
    category: "Technology",
    excerpt:
      "In-house developed MGT-70 turbine strengthens localization narrative and margin protection against import dependency in Iran's power expansion program.",
    publishedAt: "2023-12-18T12:00:00.000Z",
  },
  {
    title: "MAPNA Hosts Annual Conference on the Thermal Power Industry",
    slug: "thermal-power-conference",
    category: "R&D",
    excerpt:
      "University partnerships and thesis support reinforce MAPNA's R&D ecosystem — a long-term competitiveness signal for power sector investors.",
    publishedAt: "2023-12-05T12:00:00.000Z",
  },
];

export const DEFAULT_BREAKING_SLUGS = DEFAULT_NEWS.filter((a) => a.breakingNewsOnToast).map(
  (a) => a.slug,
);
