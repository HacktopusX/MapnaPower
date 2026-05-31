import { cn } from "../lib/cn";

/** Public path — place `mapna-logo-en-horizontal.png` in each app's `/public/brand/`. */
export const MAPNA_LOGO_EN_SRC = "/brand/mapna-logo-en-horizontal.png";

const LOGO_WIDTH = 236;
const LOGO_HEIGHT = 45;

interface MapnaLogoProps {
  className?: string;
  src?: string;
  priority?: boolean;
}

export function MapnaLogo({
  className,
  src = MAPNA_LOGO_EN_SRC,
  priority = false,
}: MapnaLogoProps) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- shared package; consumers may wrap with next/image
    <img
      src={src}
      alt="MAPNA Group"
      width={LOGO_WIDTH}
      height={LOGO_HEIGHT}
      className={cn("h-8 w-auto object-contain md:h-10", className)}
      decoding="async"
      fetchPriority={priority ? "high" : undefined}
    />
  );
}
