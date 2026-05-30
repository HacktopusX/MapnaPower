import { cn } from "../lib/cn";

interface MapnaLogoProps {
  className?: string;
}

export function MapnaLogo({ className }: MapnaLogoProps) {
  return (
    <svg
      className={cn("h-8 w-auto", className)}
      viewBox="0 0 140 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="MAPNA Group"
      role="img"
    >
      <text
        x="0"
        y="26"
        fontFamily="var(--font-montserrat), sans-serif"
        fontSize="28"
        fontWeight="800"
        letterSpacing="0.06em"
      >
        <tspan className="fill-white">MAP</tspan>
        <tspan className="fill-accent">NA</tspan>
      </text>
    </svg>
  );
}
