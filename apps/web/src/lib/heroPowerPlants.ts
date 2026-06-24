import { projectGeoToIranMap } from "@/lib/iranMap";
import { RD_FACILITY_IMAGES } from "@/lib/images";

export type HeroPowerPlant = {
  id: string;
  name: string;
  location: string;
  capacityMw: number;
  type: string;
  commissioned: string;
  imageUrl: string;
  x: number;
  y: number;
};

const PLANT_LOCATIONS: Array<
  Omit<HeroPowerPlant, "x" | "y" | "imageUrl"> & { lat: number; lng: number }
> = [
  {
    id: "khorramabad-ccpp",
    name: "Khorramabad CCPP",
    location: "Lorestan Province",
    capacityMw: 484,
    type: "Combined Cycle",
    commissioned: "2019",
    lat: 33.48,
    lng: 48.35,
  },
  {
    id: "shahid-rajaee",
    name: "Shahid Rajaee CCPP",
    location: "Qazvin Province",
    capacityMw: 1200,
    type: "Combined Cycle",
    commissioned: "2012",
    lat: 36.27,
    lng: 50.0,
  },
  {
    id: "isfahan",
    name: "Isfahan Power Plant",
    location: "Isfahan Province",
    capacityMw: 840,
    type: "Gas Turbine",
    commissioned: "2008",
    lat: 32.65,
    lng: 51.68,
  },
  {
    id: "shiraz",
    name: "Shiraz Combined Cycle",
    location: "Fars Province",
    capacityMw: 960,
    type: "Combined Cycle",
    commissioned: "2015",
    lat: 29.59,
    lng: 52.58,
  },
  {
    id: "mashhad",
    name: "Mashhad Power Plant",
    location: "Razavi Khorasan",
    capacityMw: 720,
    type: "Gas Turbine",
    commissioned: "2010",
    lat: 36.3,
    lng: 59.6,
  },
  {
    id: "bandar-abbas",
    name: "Bandar Abbas CCPP",
    location: "Hormozgan Province",
    capacityMw: 1000,
    type: "Combined Cycle",
    commissioned: "2017",
    lat: 27.18,
    lng: 56.28,
  },
  {
    id: "tabriz",
    name: "Tabriz Thermal Plant",
    location: "East Azerbaijan",
    capacityMw: 650,
    type: "Steam / Gas",
    commissioned: "2006",
    lat: 38.08,
    lng: 46.29,
  },
  {
    id: "ahvaz",
    name: "Ahvaz Power Station",
    location: "Khuzestan Province",
    capacityMw: 1100,
    type: "Combined Cycle",
    commissioned: "2014",
    lat: 31.32,
    lng: 48.68,
  },
];

export const HERO_POWER_PLANTS: HeroPowerPlant[] = PLANT_LOCATIONS.map(
  ({ lat, lng, ...plant }, index) => ({
    ...plant,
    imageUrl: RD_FACILITY_IMAGES[index % RD_FACILITY_IMAGES.length],
    ...projectGeoToIranMap(lat, lng),
  }),
);
