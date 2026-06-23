export const HERO_POWERPLANT_IMAGE = "/powerplants/Powerplant.png";
export const ABOUT_HERO_POWERPLANT_IMAGE = "/powerplants/Powerplant-about.png";

export function picsumUrl(seed: string, width: number, height: number): string {
  return `https://picsum.photos/seed/${seed}/${width}/${height}`;
}
