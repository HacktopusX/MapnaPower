import type { Locale } from "@/providers/LocaleProvider";

type LocaleToggleProps = {
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
  size?: "sm" | "md";
};

const sizeClasses = {
  sm: "px-2.5 py-1 text-[11px]",
  md: "px-4 py-1.5 text-sm",
} as const;

export function LocaleToggle({ locale, onLocaleChange, size = "sm" }: LocaleToggleProps) {
  const buttonClass = `rounded-full font-semibold uppercase transition-colors ${sizeClasses[size]}`;

  return (
    <div
      className="site-nav-locale flex items-center rounded-full p-0.5"
      role="group"
      aria-label="Language toggle"
    >
      <button
        type="button"
        onClick={() => onLocaleChange("en")}
        className={`${buttonClass} ${
          locale === "en" ? "bg-accent text-white" : "text-white/70 hover:text-white"
        }`}
        aria-pressed={locale === "en"}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => onLocaleChange("fa")}
        className={`${buttonClass} ${
          locale === "fa" ? "bg-accent text-white" : "text-white/70 hover:text-white"
        }`}
        aria-pressed={locale === "fa"}
      >
        FA
      </button>
    </div>
  );
}
