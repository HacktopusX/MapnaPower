import type { Payload } from "payload";

const HOME_LAYOUT = [
  {
    blockType: "hero" as const,
    eyebrow: "ENGINEERING PROGRESS",
    headline: "Empowering Tomorrow",
    body: "As an innovative and solution-oriented company, we are dedicated to enhancing the quality of life and fostering a better world through cutting-edge technologies and advanced engineering solutions.",
    ctaLabel: "Explore Our Work",
    ctaUrl: "#fields",
    imageSeed: "powerplant",
  },
  {
    blockType: "newsSlider" as const,
    backgroundSeed: "powerplant",
    items: [
      {
        title:
          "IRI Railways' CEO Highlights Joint Cooperation with MAPNA Group During Visit to MAPNA Locomotive Factory",
        imageSeed: "railway",
      },
      {
        title: "MAPNA Group Receives FAC for Steam Unit of Khorramabad CCPP",
        imageSeed: "powerplant",
      },
      {
        title:
          "Commissioning of Sanitary and Advanced Treatment Sections of Esfahan Steel Co. Wastewater Treatment Plant",
        imageSeed: "infrastructure",
      },
      {
        title: "Khalil Behbahani Appointed as New CEO of MAPNA Group",
        imageSeed: "engineering",
      },
      {
        title: "MAPNA Group Inaugurates 2-Megawatt EV Charging Station in Eastern Tehran",
        imageSeed: "turbine",
      },
    ],
  },
  {
    blockType: "fieldsOfActivity" as const,
    intro:
      "MAPNA plays a leading role in various industrial fields by utilizing its unparalleled engineering potential.",
    cards: [
      { label: "Power & Water", href: "#power", imageSeed: "turbine" },
      { label: "Oil, Gas & Petrochemicals", href: "#oil-gas", imageSeed: "pipeline" },
      { label: "Mobility", href: "#mobility", imageSeed: "railway" },
      { label: "Investment", href: "#investment", imageSeed: "infrastructure" },
    ],
  },
  {
    blockType: "exploreGrid" as const,
    tiles: [
      {
        title: "Products",
        subtitle: "MAPNA's key products",
        href: "#products",
        imageSeed: "turbine",
      },
      {
        title: "Projects",
        subtitle: "MAPNA's Achievements in Major Projects",
        href: "#projects",
        imageSeed: "powerplant",
        badge: "UPDATED",
      },
      {
        title: "Careers",
        subtitle:
          "Join the industry pioneers and contribute to the development of innovative projects.",
        href: "#careers",
        imageSeed: "engineering",
      },
      {
        title: "Companies",
        subtitle: "Subsidiaries and Affiliates of MAPNA Group",
        href: "#subsidiaries",
        imageSeed: "infrastructure",
      },
    ],
  },
  {
    blockType: "stats" as const,
    items: [
      { value: 60000, suffix: " MW", label: "Electricity Generated" },
      { value: 30, suffix: "+", label: "Years of Operation" },
      { value: 15000, suffix: "+", label: "Team Members" },
      { value: 50, suffix: "+", label: "Projects in 20+ Countries" },
    ],
  },
  {
    blockType: "leadershipQuote" as const,
    quote:
      "Our mission is to develop projects that transcend time and geography, improving environmental, social, and economic conditions while paving the way for a sustainable future for generations to come.",
    name: "Mohammad Owliya",
    title: "President, MAPNA Group",
    imageSeed: "portrait",
  },
];

export async function seedHomePage(payload: Payload): Promise<void> {
  const existing = await payload.find({
    collection: "pages",
    where: { slug: { equals: "home" } },
    limit: 1,
    overrideAccess: true,
  });

  if (existing.docs.length > 0) {
    const page = existing.docs[0];
    const layout = Array.isArray(page.layout) ? page.layout : [];
    const hasNewsSlider = layout.some(
      (block) => block && typeof block === "object" && block.blockType === "newsSlider",
    );

    if (!page.layout || layout.length === 0 || !hasNewsSlider) {
      const nextLayout =
        layout.length === 0
          ? HOME_LAYOUT
          : hasNewsSlider
            ? layout
            : [
                layout[0],
                HOME_LAYOUT[1],
                ...layout.slice(1),
              ];

      await payload.update({
        collection: "pages",
        id: page.id,
        data: {
          layout: nextLayout,
          status: "published",
          _status: "published",
        },
        draft: false,
        overrideAccess: true,
      });
    }
    return;
  }

  await payload.create({
    collection: "pages",
    data: {
      title: "Homepage",
      slug: "home",
      status: "published",
      layout: HOME_LAYOUT,
      _status: "published",
    },
    draft: false,
    overrideAccess: true,
  });
}
