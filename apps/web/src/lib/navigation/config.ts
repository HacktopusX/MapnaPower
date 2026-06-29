export interface NavLink {
  label: string;
  href: string;
}

export interface NavSection {
  title: string;
  links: NavLink[];
}

export interface FeaturedItem {
  title: string;
  href: string;
  image: string;
  imageAlt: string;
}

export interface MegaMenuColumn {
  sections: NavSection[];
  featured?: FeaturedItem[];
  image?: {
    src: string;
    alt: string;
    links: NavLink[];
  };
}

export interface NavMegaItem {
  id: string;
  label: string;
  type: "mega";
  href?: string;
  columns: MegaMenuColumn[];
}

export interface NavSimpleItem {
  id: string;
  label: string;
  type: "link";
  href: string;
}

export type NavItem = NavMegaItem | NavSimpleItem;

export const DEFAULT_NAV_ITEMS: NavItem[] = [
  { id: "home", label: "Home", type: "link", href: "/" },
  {
    id: "company",
    label: "Company",
    type: "mega",
    columns: [
      {
        sections: [
          {
            title: "Get to Know MAPNA",
            links: [
              { label: "About MAPNA", href: "/company/about" },
              { label: "Awards & Honors", href: "/company/awards" },
              { label: "Organizational Structure", href: "/company/structure" },
              { label: "Management Team", href: "/company/management" },
            ],
          },
        ],
      },
      {
        sections: [
          {
            title: "Research and Technology",
            links: [
              { label: "Research & Development", href: "/company/rd" },
            ],
          },
          {
            title: "Society",
            links: [
              { label: "Health, Safety, Environment (HSE)", href: "/company/hse" },
              { label: "Ethics, Values and Culture", href: "/company/ethics" },
              { label: "Social Responsibilities", href: "/company/social" },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "businesses",
    label: "Businesses",
    type: "mega",
    columns: [
      {
        sections: [
          {
            title: "Fields of Activity",
            links: [
              { label: "Power & Water Industry", href: "/businesses/power-water" },
              {
                label: "Oil, Gas & Petrochemicals Industry",
                href: "/businesses/oil-gas",
              },
              { label: "Mobility Industry", href: "/businesses/mobility" },
              { label: "Investment in MAPNA", href: "/businesses/investment" },
            ],
          },
        ],
      },
      {
        sections: [
          {
            title: "Projects",
            links: [
              { label: "Power & Water", href: "/projects/power-water" },
              { label: "Oil, Gas & Petrochemicals", href: "/projects/oil-gas" },
              { label: "Mobility", href: "/projects/mobility" },
              { label: "Investment", href: "/projects/investment" },
            ],
          },
          {
            title: "Other",
            links: [
              { label: "Careers", href: "/careers" },
              { label: "Subsidiaries", href: "/subsidiaries" },
            ],
          },
        ],
      },
      {
        sections: [{ title: "Products", links: [] }],
        image: {
          src: "https://picsum.photos/seed/turbine/480/200",
          alt: "Industrial turbine assembly at a MAPNA facility",
          links: [
            { label: "Power & Water", href: "/products/power-water" },
            { label: "Oil, Gas & Petrochemicals", href: "/products/oil-gas" },
            { label: "Mobility", href: "/products/mobility" },
            { label: "Investment", href: "/products/investment" },
          ],
        },
      },
    ],
  },
  {
    id: "media",
    label: "Media",
    type: "mega",
    columns: [
      {
        sections: [
          {
            title: "Media",
            links: [
              { label: "News", href: "/media/news" },
              { label: "Features", href: "/media/features" },
              { label: "Publications", href: "/media/publications" },
            ],
          },
        ],
      },
      {
        sections: [
          {
            title: "News",
            links: [],
          },
        ],
        featured: [
          {
            title:
              "IR Railways CEO Highlights Joint Cooperation with MAPNA Group During Visit to MAPNA Locomotive Factory",
            href: "/media/news/railways-ceo-visit",
            image: "https://picsum.photos/seed/railway/120/80",
            imageAlt: "Meeting at MAPNA locomotive factory",
          },
          {
            title: "MAPNA Group Receives FAC for Steam Unit of Khorramabad CCPP",
            href: "/media/news/khorramabad-fac",
            image: "https://picsum.photos/seed/powerplant/120/80",
            imageAlt: "Khorramabad combined cycle power plant",
          },
        ],
      },
      {
        sections: [
          {
            title: "Features",
            links: [],
          },
        ],
        featured: [
          {
            title:
              "MAPNA's Model for Sustainable Development and Water Resource Management",
            href: "/media/features/sustainable-development",
            image: "https://picsum.photos/seed/water/120/80",
            imageAlt: "Water resource management infrastructure",
          },
          {
            title:
              "The End of 'Quiet' Approach: MAPNA's Transition to Proactive Media Presence",
            href: "/media/features/media-presence",
            image: "https://picsum.photos/seed/media/120/80",
            imageAlt: "Digital media and social platforms",
          },
        ],
      },
    ],
  },
  {
    id: "shareholders",
    label: "Shareholders",
    type: "mega",
    href: "/shareholders",
    columns: [
      {
        sections: [
          {
            title: "Investor Relations",
            links: [
              { label: "Shareholders Overview", href: "/shareholders" },
              { label: "Stock Information", href: "/shareholders/stock" },
              { label: "Financial Reports", href: "/shareholders/reports" },
              { label: "Corporate Governance", href: "/shareholders/governance" },
            ],
          },
        ],
      },
      {
        sections: [
          {
            title: "Reports",
            links: [
              { label: "Annual Reports", href: "/shareholders/annual-reports" },
              { label: "Quarterly Reports", href: "/shareholders/quarterly-reports" },
              { label: "Investor Presentations", href: "/shareholders/presentations" },
            ],
          },
        ],
      },
      {
        sections: [
          {
            title: "Events",
            links: [
              { label: "General Assembly", href: "/shareholders/agm" },
              { label: "Investor Calendar", href: "/shareholders/calendar" },
              { label: "Contact IR Team", href: "/shareholders/contact" },
            ],
          },
        ],
      },
    ],
  },
  { id: "contact", label: "Contact", type: "link", href: "#contact" },
];
