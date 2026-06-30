import type { LocalizedValue } from "@/lib/cms/resolve-string";

export type CmsMedia = {
  url?: string | null;
  alt?: string | null;
};

export type PageLayoutBlock =
  | {
      blockType: "hero";
      id?: string | null;
      eyebrow?: string | null;
      headline?: string | null;
      body?: string | null;
      ctaLabel?: string | null;
      ctaUrl?: string | null;
      background?: CmsMedia | string | null;
      imageSeed?: string | null;
    }
  | {
      blockType: "fieldsOfActivity";
      id?: string | null;
      intro?: string | null;
      cards?: { label?: string | null; href?: string | null; imageSeed?: string | null }[] | null;
    }
  | {
      blockType: "exploreGrid";
      id?: string | null;
      tiles?: {
        title?: string | null;
        subtitle?: string | null;
        href?: string | null;
        imageSeed?: string | null;
        badge?: string | null;
      }[] | null;
    }
  | {
      blockType: "stats";
      id?: string | null;
      items?: { value?: number | null; suffix?: string | null; label?: string | null }[] | null;
    }
  | {
      blockType: "leadershipQuote";
      id?: string | null;
      quote?: string | null;
      name?: string | null;
      title?: string | null;
      photo?: CmsMedia | string | null;
      imageSeed?: string | null;
    };

export type CmsPage = {
  id: string;
  title: LocalizedValue;
  slug: LocalizedValue;
  path?: LocalizedValue | null;
  status: string;
  metaTitle?: string | null;
  metaDescription?: string | null;
  layout?: PageLayoutBlock[] | null;
};

export type CmsNavPageRef = Pick<CmsPage, "id" | "title" | "slug" | "path">;

export type CmsNavLink = {
  label?: LocalizedValue;
  linkType?: "page" | "custom" | null;
  href?: LocalizedValue;
  page?: CmsNavPageRef | string | null;
};

export type CmsNavFeatured = {
  title: LocalizedValue;
  href: LocalizedValue;
  image?: CmsMedia | string | null;
  imageUrl?: LocalizedValue;
  imageAlt?: LocalizedValue;
};

export type CmsNavImageColumn = {
  media?: CmsMedia | string | null;
  imageUrl?: LocalizedValue;
  alt?: LocalizedValue;
  links?: CmsNavLink[] | null;
};

export type CmsNavColumn = {
  sections?: {
    title: LocalizedValue;
    links?: CmsNavLink[] | null;
  }[] | null;
  featured?: CmsNavFeatured[] | null;
  image?: CmsNavImageColumn | null;
};

export type CmsNavItem =
  | {
      label: LocalizedValue;
      navKey?: string | null;
      type: "link";
      linkType?: "page" | "custom" | null;
      href?: LocalizedValue;
      page?: CmsNavPageRef | string | null;
    }
  | {
      label: LocalizedValue;
      navKey?: string | null;
      type: "mega";
      href?: LocalizedValue | null;
      linkType?: "page" | "custom" | null;
      page?: CmsNavPageRef | string | null;
      columns?: CmsNavColumn[] | null;
    };

export type CmsNavigation = {
  items?: CmsNavItem[] | null;
};

export type CmsNews = {
  id: string;
  title: string;
  slug: string;
  category: string;
  publishedAt?: string | null;
  excerpt?: string | null;
  metaTitle?: string | null;
  metaDescription?: string | null;
  breakingNewsOnToast?: boolean | null;
  toastTag?: string | null;
  featuredImage?: CmsMedia | string | null;
  status?: string | null;
};

export type CmsPublication = {
  id: string;
  title: string;
  slug: string;
  category: string;
  publishedAt?: string | null;
  excerpt?: string | null;
  metaTitle?: string | null;
  metaDescription?: string | null;
  authorName?: string | null;
  readMinutes?: number | null;
  featured?: boolean | null;
  featuredImage?: CmsMedia | string | null;
  tags?: { label?: string | null; id?: string | null }[] | null;
  status?: string | null;
};

export type CmsShareholderReport = {
  id: string;
  title: LocalizedValue;
  slug: LocalizedValue;
  category: LocalizedValue;
  description?: LocalizedValue;
  file?: CmsMedia | string | null;
  format?: "pdf" | "xlsx" | "pptx" | null;
  fileSizeLabel?: LocalizedValue;
  publishedAt?: string | null;
  status?: string | null;
};
