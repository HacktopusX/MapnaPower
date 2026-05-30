"use client";

import { useEffect, useState } from "react";
import { MapnaLogo } from "@mapna/ui";
import { useLocale } from "@/providers/LocaleProvider";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Fields of Activity", href: "#fields" },
  { label: "Projects", href: "#projects" },
  { label: "News", href: "#news" },
  { label: "Subsidiaries", href: "#subsidiaries" },
  { label: "Careers", href: "#careers" },
];

export function StickyNav() {
  const { locale, setLocale } = useLocale();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header
      className={`sticky top-0 z-[1000] h-14 bg-nav-bg backdrop-blur-[12px] transition-shadow duration-300 md:h-[72px] ${
        scrolled ? "shadow-nav" : ""
      }`}
    >
      <div className="container-content flex h-full items-center justify-between">
        <a href="/" className="text-white" aria-label="MAPNA Group home">
          <MapnaLogo />
        </a>

        <nav
          className="hidden items-center gap-8 md:flex"
          aria-label="Main navigation"
        >
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="nav-link">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <div
            className="hidden items-center rounded-full border border-divider p-0.5 md:flex"
            role="group"
            aria-label="Language toggle"
          >
            <button
              type="button"
              onClick={() => setLocale("en")}
              className={`rounded-full px-3 py-1 text-xs font-semibold uppercase transition-colors ${
                locale === "en"
                  ? "bg-accent text-white"
                  : "text-white/70 hover:text-white"
              }`}
              aria-pressed={locale === "en"}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLocale("fa")}
              className={`rounded-full px-3 py-1 text-xs font-semibold uppercase transition-colors ${
                locale === "fa"
                  ? "bg-accent text-white"
                  : "text-white/70 hover:text-white"
              }`}
              aria-pressed={locale === "fa"}
            >
              FA
            </button>
          </div>

          <button
            type="button"
            className="hidden text-white transition-colors hover:text-accent md:block"
            aria-label="Search"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
          </button>

          <button
            type="button"
            className="flex flex-col gap-1.5 p-2 md:hidden"
            aria-label="Open menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMenuOpen(true)}
          >
            <span className="block h-0.5 w-6 bg-white" />
            <span className="block h-0.5 w-6 bg-white" />
            <span className="block h-0.5 w-6 bg-white" />
          </button>
        </div>
      </div>

      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          className="fixed inset-0 z-[1001] flex flex-col items-center justify-center bg-bg-dark md:hidden"
        >
          <button
            type="button"
            className="absolute end-6 top-6 p-2 text-white"
            aria-label="Close menu"
            onClick={() => setMenuOpen(false)}
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>

          <nav
            className="flex flex-col items-center gap-8"
            aria-label="Main navigation"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-lg font-semibold uppercase tracking-widest text-white transition-colors hover:text-accent"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div
            className="mt-10 flex items-center rounded-full border border-divider p-0.5"
            role="group"
            aria-label="Language toggle"
          >
            <button
              type="button"
              onClick={() => setLocale("en")}
              className={`rounded-full px-4 py-1.5 text-sm font-semibold uppercase ${
                locale === "en" ? "bg-accent text-white" : "text-white/70"
              }`}
              aria-pressed={locale === "en"}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLocale("fa")}
              className={`rounded-full px-4 py-1.5 text-sm font-semibold uppercase ${
                locale === "fa" ? "bg-accent text-white" : "text-white/70"
              }`}
              aria-pressed={locale === "fa"}
            >
              FA
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
