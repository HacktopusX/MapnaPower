import { cn } from "../lib/cn";
import { Eyebrow } from "./Eyebrow";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtext?: string;
  className?: string;
  dark?: boolean;
}

export function SectionHeading({
  eyebrow,
  title,
  subtext,
  className,
  dark = false,
}: SectionHeadingProps) {
  return (
    <div className={cn("mb-12 max-w-2xl", className)}>
      <Eyebrow className="mb-4">{eyebrow}</Eyebrow>
      <h2
        className={cn(
          "font-display text-4xl font-extrabold tracking-tight md:text-5xl",
          dark ? "text-text-primary" : "text-text-on-light",
        )}
      >
        {title}
      </h2>
      {subtext && (
        <p
          className={cn(
            "mt-4 text-lg leading-relaxed",
            dark ? "text-white/75" : "text-text-muted",
          )}
        >
          {subtext}
        </p>
      )}
    </div>
  );
}
