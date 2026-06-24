import {
  HERO_POWERPLANT_IMAGE,
  POWERPLANT_IMAGE_ALT,
  RD_FACILITY_IMAGES,
} from "@/lib/assets/images";
import type { HeroPowerPlant } from "@/lib/maps/power-plants";
import { HERO_POWER_PLANTS } from "@/lib/maps/power-plants";

export const RD_GOTO_SLIDE_EVENT = "rd-goto-slide";

export const RD_HERO = {
  eyebrow: "Research & Development",
  title: ["Indigenous", "Power", "Facilities"],
  intro:
    "MAPNA's R&D ecosystem drives indigenous gas turbine design, EPC delivery, and synchronization of combined-cycle and thermal plants — turning engineering capability into operational power generation assets across Iran.",
  backgroundImage: HERO_POWERPLANT_IMAGE,
  chips: ["Combined cycle", "Gas turbine", "EPC & integration", "Indigenous R&D"] as const,
} as const;

export const RD_PORTFOLIO_STATS = [
  { value: 60000, suffix: " MW", label: "Portfolio capacity" },
  { value: 60, suffix: "%", label: "National synchronized share" },
  { value: 1200, suffix: " MW", label: "Largest CCPP unit" },
  { value: 10, suffix: "", label: "Top global GT manufacturers" },
] as const;

export type RdSpec = {
  label: string;
  value: string;
};

export type RdSlide = {
  id: string;
  shortCode: string;
  title: string;
  subtitle?: string;
  location?: string;
  bullets?: readonly string[];
  paragraphs: readonly string[];
  image: string;
  specs: readonly RdSpec[];
  mapPlantId?: string;
};

export const RD_SLIDES: readonly RdSlide[] = [
  {
    id: "shahid-rajaee",
    shortCode: "SRJ",
    mapPlantId: "shahid-rajaee",
    title: "Shahid Rajaee CCPP",
    subtitle: "Flagship combined-cycle complex",
    location: "Qazvin Province",
    bullets: [
      "1,200 MW combined-cycle capacity — among MAPNA's largest synchronized complexes.",
      "Turnkey EPC scope covering gas turbines, heat recovery, and balance of plant.",
      "Benchmark plant for efficiency optimization and long-term O&M performance.",
    ],
    paragraphs: [
      "Commissioned in 2012, Shahid Rajaee represents MAPNA's mature combined-cycle integration capability — from equipment supply through construction management and synchronization.",
    ],
    image: RD_FACILITY_IMAGES[0],
    specs: [
      { label: "Capacity", value: "1,200 MW" },
      { label: "Technology", value: "Combined cycle" },
      { label: "Commissioned", value: "2012" },
      { label: "MAPNA role", value: "EPC & equipment integration" },
    ],
  },
  {
    id: "bandar-abbas",
    shortCode: "BDA",
    mapPlantId: "bandar-abbas",
    title: "Bandar Abbas CCPP",
    subtitle: "Southern corridor base-load generation",
    location: "Hormozgan Province",
    bullets: [
      "1,000 MW combined-cycle plant serving Iran's southern industrial and port load centers.",
      "Designed for high ambient temperature operation and grid stability requirements.",
      "Demonstrates MAPNA's coastal EPC execution and logistics coordination.",
    ],
    paragraphs: [
      "Synchronized in 2017, Bandar Abbas anchors power supply for one of Iran's most strategically significant economic zones.",
    ],
    image: RD_FACILITY_IMAGES[1],
    specs: [
      { label: "Capacity", value: "1,000 MW" },
      { label: "Technology", value: "Combined cycle" },
      { label: "Commissioned", value: "2017" },
      { label: "MAPNA role", value: "EPC delivery" },
    ],
  },
  {
    id: "ahvaz",
    shortCode: "AHV",
    mapPlantId: "ahvaz",
    title: "Ahvaz Power Station",
    subtitle: "Khuzestan grid reinforcement",
    location: "Khuzestan Province",
    bullets: [
      "1,100 MW combined-cycle capacity supporting southwestern industrial demand.",
      "Integrated within a region with complex fuel logistics and peak-load profiles.",
      "Executed under MAPNA's large complex system integration (LCSI) framework.",
    ],
    paragraphs: [
      "Ahvaz Power Station, commissioned in 2014, underscores MAPNA's ability to deliver high-capacity generation in demanding operational environments.",
    ],
    image: RD_FACILITY_IMAGES[2],
    specs: [
      { label: "Capacity", value: "1,100 MW" },
      { label: "Technology", value: "Combined cycle" },
      { label: "Commissioned", value: "2014" },
      { label: "MAPNA role", value: "EPC & LCSI" },
    ],
  },
  {
    id: "shiraz",
    shortCode: "SHZ",
    mapPlantId: "shiraz",
    title: "Shiraz Combined Cycle",
    subtitle: "Southern high-efficiency generation",
    location: "Fars Province",
    bullets: [
      "960 MW combined-cycle configuration optimized for base-load operation.",
      "Supports regional growth in manufacturing and municipal infrastructure.",
      "Reflects MAPNA's standardized CCPP delivery model across multiple provinces.",
    ],
    paragraphs: [
      "Synchronized in 2015, Shiraz Combined Cycle is a reference project for MAPNA's repeatable combined-cycle engineering packages.",
    ],
    image: RD_FACILITY_IMAGES[0],
    specs: [
      { label: "Capacity", value: "960 MW" },
      { label: "Technology", value: "Combined cycle" },
      { label: "Commissioned", value: "2015" },
      { label: "MAPNA role", value: "EPC delivery" },
    ],
  },
  {
    id: "isfahan",
    shortCode: "ISF",
    mapPlantId: "isfahan",
    title: "Isfahan Power Plant",
    subtitle: "Gas turbine fleet operations",
    location: "Isfahan Province",
    bullets: [
      "840 MW gas turbine plant with established track record since 2008.",
      "Site of nationally recognized overhaul execution — 36-day complete gas unit overhaul.",
      "Demonstrates MAPNA O&M depth alongside indigenous equipment capability.",
    ],
    paragraphs: [
      "Isfahan Power Plant combines long-running operational experience with MAPNA's service and rehabilitation expertise.",
    ],
    image: RD_FACILITY_IMAGES[1],
    specs: [
      { label: "Capacity", value: "840 MW" },
      { label: "Technology", value: "Gas turbine" },
      { label: "Commissioned", value: "2008" },
      { label: "MAPNA role", value: "EPC, O&M & overhaul" },
    ],
  },
  {
    id: "khorramabad",
    shortCode: "KRB",
    mapPlantId: "khorramabad-ccpp",
    title: "Khorramabad CCPP",
    subtitle: "Western network expansion",
    location: "Lorestan Province",
    bullets: [
      "484 MW combined-cycle plant extending reliable generation to western provinces.",
      "Commissioned in 2019 — among MAPNA's newer synchronized facilities.",
      "Compact CCPP footprint suited to regional transmission constraints.",
    ],
    paragraphs: [
      "Khorramabad CCPP illustrates MAPNA's continued investment in provincial grid reinforcement through indigenous EPC capability.",
    ],
    image: RD_FACILITY_IMAGES[2],
    specs: [
      { label: "Capacity", value: "484 MW" },
      { label: "Technology", value: "Combined cycle" },
      { label: "Commissioned", value: "2019" },
      { label: "MAPNA role", value: "EPC delivery" },
    ],
  },
  {
    id: "indigenous-rd",
    shortCode: "MGT",
    title: "Indigenous R&D",
    subtitle: "From OEM to technology owner",
    location: "MAPNA R&D centers",
    bullets: [
      "MGT-70 (3) gas turbine — in-house design comparable to international models.",
      "R&D units across subsidiaries: casting, combustion, CFD, and materials labs.",
      "Product roadmap alignment from licensed producer to indigenous technology owner.",
    ],
    paragraphs: [
      "MAPNA's R&D department, established in the late 2000s, underpins every facility in this portfolio — translating scientific capability into synchronized megawatts and long-term competitiveness in power and rail.",
    ],
    image: POWERPLANT_IMAGE_ALT,
    specs: [
      { label: "Focus", value: "Gas turbine & CCPP technology" },
      { label: "Capability", value: "Design, manufacture, integration" },
      { label: "Labs", value: "CFD, combustion, casting, coatings" },
      { label: "Strategic goal", value: "Indigenous product roadmap" },
    ],
  },
] as const;

export const RD_FACILITY_PLANTS: HeroPowerPlant[] = HERO_POWER_PLANTS.filter((plant) =>
  RD_SLIDES.some((slide) => slide.mapPlantId === plant.id),
);

export type RdFacilityMapPlant = HeroPowerPlant & { imageUrl: string };

export const RD_FACILITY_MAP_PLANTS: RdFacilityMapPlant[] = RD_FACILITY_PLANTS.map((plant) => {
  const slide = RD_SLIDES.find((item) => item.mapPlantId === plant.id);
  return {
    ...plant,
    imageUrl: slide?.image ?? HERO_POWERPLANT_IMAGE,
  };
});

export function getRdSlideIndexByPlantId(plantId: string): number {
  return RD_SLIDES.findIndex((slide) => slide.mapPlantId === plantId);
}

export function rdSlideState(
  index: number,
  activeIndex: number,
): "active" | "before" | "after" {
  if (index === activeIndex) return "active";
  if (index < activeIndex) return "before";
  return "after";
}
