import type { Block } from "payload";

import { ExploreGridBlock } from "./ExploreGridBlock";
import { FieldsOfActivityBlock } from "./FieldsOfActivityBlock";
import { HeroBlock } from "./HeroBlock";
import { LeadershipQuoteBlock } from "./LeadershipQuoteBlock";
import { NewsSliderBlock } from "./NewsSliderBlock";
import { StatsBlock } from "./StatsBlock";

export const pageBlocks: Block[] = [
  HeroBlock,
  NewsSliderBlock,
  FieldsOfActivityBlock,
  ExploreGridBlock,
  StatsBlock,
  LeadershipQuoteBlock,
];

export {
  HeroBlock,
  NewsSliderBlock,
  FieldsOfActivityBlock,
  ExploreGridBlock,
  StatsBlock,
  LeadershipQuoteBlock,
};
