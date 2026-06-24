import type { Locale } from "@mapna/config/i18n";

import { getMessages } from "@/lib/i18n/get-messages";

import type { MegaMenuColumn, NavItem } from "./config";

const FEATURED_IMAGES = {
  railwaysCeo: "https://picsum.photos/seed/railway/120/80",
  khorramabad: "https://picsum.photos/seed/powerplant/120/80",
  sustainable: "https://picsum.photos/seed/water/120/80",
  mediaPresence: "https://picsum.photos/seed/media/120/80",
} as const;

const PRODUCT_COLUMN_IMAGE = {
  src: "https://picsum.photos/seed/turbine/480/200",
} as const;

export function getLocalizedNavItems(locale: Locale): NavItem[] {
  const { nav } = getMessages(locale);
  const n = nav.items;

  const productLinks: MegaMenuColumn["image"] = {
    src: PRODUCT_COLUMN_IMAGE.src,
    alt: n.businesses.columns.productsImageAlt,
    links: [
      { label: n.businesses.links.powerWater, href: "/products/power-water" },
      { label: n.businesses.links.oilGas, href: "/products/oil-gas" },
      { label: n.businesses.links.mobility, href: "/products/mobility" },
      { label: n.businesses.links.investment, href: "/products/investment" },
    ],
  };

  return [
    { id: "home", label: n.home.label, type: "link", href: "/" },
    {
      id: "company",
      label: n.company.label,
      type: "mega",
      columns: [
        {
          sections: [
            {
              title: n.company.sections.getToKnow,
              links: [
                { label: n.company.links.about, href: "/company/about" },
                { label: n.company.links.awards, href: "/company/awards" },
                { label: n.company.links.structure, href: "/company/structure" },
                { label: n.company.links.management, href: "/company/management" },
              ],
            },
          ],
        },
        {
          sections: [
            {
              title: n.company.sections.research,
              links: [{ label: n.company.links.rd, href: "/company/rd" }],
            },
            {
              title: n.company.sections.society,
              links: [
                { label: n.company.links.hse, href: "/company/hse" },
                { label: n.company.links.ethics, href: "/company/ethics" },
                { label: n.company.links.social, href: "/company/social" },
              ],
            },
          ],
        },
      ],
    },
    {
      id: "businesses",
      label: n.businesses.label,
      type: "mega",
      columns: [
        {
          sections: [
            {
              title: n.businesses.sections.fields,
              links: [
                { label: n.businesses.links.powerWaterIndustry, href: "/businesses/power-water" },
                { label: n.businesses.links.oilGasIndustry, href: "/businesses/oil-gas" },
                { label: n.businesses.links.mobilityIndustry, href: "/businesses/mobility" },
                { label: n.businesses.links.investmentMapna, href: "/businesses/investment" },
              ],
            },
          ],
        },
        {
          sections: [
            {
              title: n.businesses.sections.projects,
              links: [
                { label: n.businesses.links.powerWater, href: "/projects/power-water" },
                { label: n.businesses.links.oilGas, href: "/projects/oil-gas" },
                { label: n.businesses.links.mobility, href: "/projects/mobility" },
                { label: n.businesses.links.investment, href: "/projects/investment" },
              ],
            },
            {
              title: n.businesses.sections.other,
              links: [
                { label: n.businesses.links.careers, href: "/careers" },
                { label: n.businesses.links.subsidiaries, href: "/subsidiaries" },
              ],
            },
          ],
        },
        {
          sections: [{ title: n.businesses.sections.products, links: [] }],
          image: productLinks,
        },
      ],
    },
    {
      id: "media",
      label: n.media.label,
      type: "mega",
      columns: [
        {
          sections: [
            {
              title: n.media.label,
              links: [
                { label: n.media.links.news, href: "/media/news" },
                { label: n.media.links.features, href: "/media/features" },
                { label: n.media.links.publications, href: "/media/publications" },
              ],
            },
          ],
        },
        {
          sections: [{ title: n.media.links.news, links: [] }],
          featured: [
            {
              title: n.media.featured.railwaysCeo.title,
              href: "/media/news/railways-ceo-visit",
              image: FEATURED_IMAGES.railwaysCeo,
              imageAlt: n.media.featured.railwaysCeo.imageAlt,
            },
            {
              title: n.media.featured.khorramabad.title,
              href: "/media/news/khorramabad-fac",
              image: FEATURED_IMAGES.khorramabad,
              imageAlt: n.media.featured.khorramabad.imageAlt,
            },
          ],
        },
        {
          sections: [{ title: n.media.links.features, links: [] }],
          featured: [
            {
              title: n.media.featured.sustainable.title,
              href: "/media/features/sustainable-development",
              image: FEATURED_IMAGES.sustainable,
              imageAlt: n.media.featured.sustainable.imageAlt,
            },
            {
              title: n.media.featured.mediaPresence.title,
              href: "/media/features/media-presence",
              image: FEATURED_IMAGES.mediaPresence,
              imageAlt: n.media.featured.mediaPresence.imageAlt,
            },
          ],
        },
      ],
    },
    {
      id: "shareholders",
      label: n.shareholders.label,
      type: "mega",
      columns: [
        {
          sections: [
            {
              title: n.shareholders.sections.investorRelations,
              links: [
                { label: n.shareholders.links.stock, href: "/shareholders/stock" },
                { label: n.shareholders.links.reports, href: "/shareholders/reports" },
                { label: n.shareholders.links.governance, href: "/shareholders/governance" },
              ],
            },
          ],
        },
        {
          sections: [
            {
              title: n.shareholders.sections.reports,
              links: [
                { label: n.shareholders.links.annualReports, href: "/shareholders/annual-reports" },
                { label: n.shareholders.links.quarterlyReports, href: "/shareholders/quarterly-reports" },
                { label: n.shareholders.links.presentations, href: "/shareholders/presentations" },
              ],
            },
          ],
        },
        {
          sections: [
            {
              title: n.shareholders.sections.events,
              links: [
                { label: n.shareholders.links.agm, href: "/shareholders/agm" },
                { label: n.shareholders.links.calendar, href: "/shareholders/calendar" },
                { label: n.shareholders.links.contactIr, href: "/shareholders/contact" },
              ],
            },
          ],
        },
      ],
    },
    { id: "contact", label: n.contact.label, type: "link", href: "#contact" },
  ];
}
