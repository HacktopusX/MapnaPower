export const HERO_POWERPLANT_IMAGE = "/powerplants/Powerplant.png";
export const ABOUT_HERO_POWERPLANT_IMAGE = "/powerplants/Powerplant-about.png";
export const SHAREHOLDERS_HERO_IMAGE = "/shareholders/Shareholders.png";
export const POWERPLANT_IMAGE_ALT = "/powerplants/Powerplan4.png";

/** Rotating facility photos for RD portfolio slides (local assets). */
export const RD_FACILITY_IMAGES = [
  HERO_POWERPLANT_IMAGE,
  POWERPLANT_IMAGE_ALT,
  ABOUT_HERO_POWERPLANT_IMAGE,
] as const;

export function picsumUrl(seed: string, width: number, height: number): string {
  return `https://picsum.photos/seed/${seed}/${width}/${height}`;
}
