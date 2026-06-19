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
      blockType: "newsSlider";
      id?: string | null;
      backgroundSeed?: string | null;
      items?: { title?: string | null; imageSeed?: string | null }[] | null;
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
  title: string;
  slug: string;
  status: string;
  metaTitle?: string | null;
  metaDescription?: string | null;
  layout?: PageLayoutBlock[] | null;
};
