import { cn } from "../lib/cn";

interface ArrowLinkProps {
  children: React.ReactNode;
  href?: string;
  className?: string;
}

export function ArrowLink({ children, href = "#", className }: ArrowLinkProps) {
  return (
    <a
      href={href}
      className={cn(
        "inline-flex items-center gap-1 text-sm font-semibold text-accent transition-colors hover:text-accent/80",
        className,
      )}
    >
      {children}
      <span className="arrow" aria-hidden="true">
        →
      </span>
    </a>
  );
}
