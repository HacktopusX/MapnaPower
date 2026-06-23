import type { Block } from "payload";

import { ExploreGridBlock } from "./ExploreGridBlock";
import { FieldsOfActivityBlock } from "./FieldsOfActivityBlock";
import { HeroBlock } from "./HeroBlock";
import { LeadershipQuoteBlock } from "./LeadershipQuoteBlock";
import { StatsBlock } from "./StatsBlock";

export const pageBlocks: Block[] = [
  HeroBlock,
  FieldsOfActivityBlock,
  ExploreGridBlock,
  StatsBlock,
  LeadershipQuoteBlock,
];

export {
  HeroBlock,
  FieldsOfActivityBlock,
  ExploreGridBlock,
  StatsBlock,
  LeadershipQuoteBlock,
};
