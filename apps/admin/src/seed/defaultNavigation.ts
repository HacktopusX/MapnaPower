/** Default public-site navbar — seeded into the Navigation global and used as admin defaultValue. */
export const DEFAULT_NAVIGATION_ITEMS = [
  {
    label: "Home",
    navKey: "home",
    type: "link" as const,
    linkType: "custom" as const,
    href: "/",
  },
  {
    label: "Company",
    navKey: "company",
    type: "mega" as const,
    columns: [
      {
        sections: [
          {
            title: "Get to Know MAPNA",
            links: [
              { linkType: "custom" as const, label: "About MAPNA", href: "/company/about" },
              { linkType: "custom" as const, label: "Awards & Honors", href: "/company/awards" },
              {
                linkType: "custom" as const,
                label: "Organizational Structure",
                href: "/company/structure",
              },
              { linkType: "custom" as const, label: "Management Team", href: "/company/management" },
            ],
          },
        ],
      },
      {
        sections: [
          {
            title: "Research and Technology",
            links: [{ linkType: "custom" as const, label: "Research & Development", href: "/company/rd" }],
          },
          {
            title: "Society",
            links: [
              { linkType: "custom" as const, label: "Health, Safety, Environment (HSE)", href: "/company/hse" },
              {
                linkType: "custom" as const,
                label: "Ethics, Values and Culture",
                href: "/company/ethics",
              },
              {
                linkType: "custom" as const,
                label: "Social Responsibilities",
                href: "/company/social",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    label: "Businesses",
    navKey: "businesses",
    type: "mega" as const,
    columns: [
      {
        sections: [
          {
            title: "Fields of Activity",
            links: [
              { linkType: "custom" as const, label: "Power & Water Industry", href: "/businesses/power-water" },
              {
                linkType: "custom" as const,
                label: "Oil, Gas & Petrochemicals Industry",
                href: "/businesses/oil-gas",
              },
              { linkType: "custom" as const, label: "Mobility Industry", href: "/businesses/mobility" },
              { linkType: "custom" as const, label: "Investment in MAPNA", href: "/businesses/investment" },
            ],
          },
        ],
      },
      {
        sections: [
          {
            title: "Projects",
            links: [
              { linkType: "custom" as const, label: "Power & Water", href: "/projects/power-water" },
              { linkType: "custom" as const, label: "Oil, Gas & Petrochemicals", href: "/projects/oil-gas" },
              { linkType: "custom" as const, label: "Mobility", href: "/projects/mobility" },
              { linkType: "custom" as const, label: "Investment", href: "/projects/investment" },
            ],
          },
          {
            title: "Other",
            links: [
              { linkType: "custom" as const, label: "Careers", href: "/careers" },
              { linkType: "custom" as const, label: "Subsidiaries", href: "/subsidiaries" },
            ],
          },
        ],
      },
      {
        sections: [{ title: "Products", links: [] }],
        image: {
          imageUrl: "https://picsum.photos/seed/turbine/480/200",
          alt: "Industrial turbine assembly at a MAPNA facility",
          links: [
            { linkType: "custom" as const, label: "Power & Water", href: "/products/power-water" },
            { linkType: "custom" as const, label: "Oil, Gas & Petrochemicals", href: "/products/oil-gas" },
            { linkType: "custom" as const, label: "Mobility", href: "/products/mobility" },
            { linkType: "custom" as const, label: "Investment", href: "/products/investment" },
          ],
        },
      },
    ],
  },
  {
    label: "Media",
    navKey: "media",
    type: "mega" as const,
    columns: [
      {
        sections: [
          {
            title: "Media",
            links: [
              { linkType: "custom" as const, label: "News", href: "/media/news" },
              { linkType: "custom" as const, label: "Features", href: "/media/features" },
              { linkType: "custom" as const, label: "Publications", href: "/media/publications" },
            ],
          },
        ],
      },
      {
        sections: [{ title: "News", links: [] }],
        featured: [
          {
            title:
              "IR Railways CEO Highlights Joint Cooperation with MAPNA Group During Visit to MAPNA Locomotive Factory",
            href: "/media/news/railways-ceo-visit",
            imageUrl: "https://picsum.photos/seed/railway/120/80",
            imageAlt: "Meeting at MAPNA locomotive factory",
          },
          {
            title: "MAPNA Group Receives FAC for Steam Unit of Khorramabad CCPP",
            href: "/media/news/khorramabad-fac",
            imageUrl: "https://picsum.photos/seed/powerplant/120/80",
            imageAlt: "Khorramabad combined cycle power plant",
          },
        ],
      },
      {
        sections: [{ title: "Features", links: [] }],
        featured: [
          {
            title: "MAPNA's Model for Sustainable Development and Water Resource Management",
            href: "/media/features/sustainable-development",
            imageUrl: "https://picsum.photos/seed/water/120/80",
            imageAlt: "Water resource management infrastructure",
          },
          {
            title:
              "The End of 'Quiet' Approach: MAPNA's Transition to Proactive Media Presence",
            href: "/media/features/media-presence",
            imageUrl: "https://picsum.photos/seed/media/120/80",
            imageAlt: "Digital media and social platforms",
          },
        ],
      },
    ],
  },
  {
    label: "Shareholders",
    navKey: "shareholders",
    type: "mega" as const,
    linkType: "custom" as const,
    href: "/shareholders",
    columns: [
      {
        sections: [
          {
            title: "Investor Relations",
            links: [
              { linkType: "custom" as const, label: "Shareholders Overview", href: "/shareholders" },
              { linkType: "custom" as const, label: "Stock Information", href: "/shareholders/stock" },
              { linkType: "custom" as const, label: "Financial Reports", href: "/shareholders/reports" },
              {
                linkType: "custom" as const,
                label: "Corporate Governance",
                href: "/shareholders/governance",
              },
            ],
          },
        ],
      },
      {
        sections: [
          {
            title: "Reports",
            links: [
              { linkType: "custom" as const, label: "Annual Reports", href: "/shareholders/annual-reports" },
              {
                linkType: "custom" as const,
                label: "Quarterly Reports",
                href: "/shareholders/quarterly-reports",
              },
              {
                linkType: "custom" as const,
                label: "Investor Presentations",
                href: "/shareholders/presentations",
              },
            ],
          },
        ],
      },
      {
        sections: [
          {
            title: "Events",
            links: [
              { linkType: "custom" as const, label: "General Assembly", href: "/shareholders/agm" },
              { linkType: "custom" as const, label: "Investor Calendar", href: "/shareholders/calendar" },
              { linkType: "custom" as const, label: "Contact IR Team", href: "/shareholders/contact" },
            ],
          },
        ],
      },
    ],
  },
  {
    label: "Contact",
    navKey: "contact",
    type: "link" as const,
    linkType: "custom" as const,
    href: "#contact",
  },
];
