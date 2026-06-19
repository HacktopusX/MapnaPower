"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { MapnaLogo } from "@mapna/ui";

import { MegaMenuPanel } from "@/components/MegaMenuPanel";
import { LocaleToggle } from "@/components/nav/LocaleToggle";
import { MobileAccordionItem } from "@/components/nav/MobileAccordionItem";
import { NavChevron } from "@/components/nav/NavChevron";
import { NAV_ITEMS, type NavItem } from "@/lib/navConfig";
import { useLocale } from "@/providers/LocaleProvider";

export function StickyNav() {
  const { locale, setLocale } = useLocale();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);

  const closeMenus = useCallback(() => {
    setActiveMenu(null);
  }, []);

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

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeMenus();
        setMenuOpen(false);
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [closeMenus]);

  useEffect(() => {
    const onPointerDown = (event: MouseEvent) => {
      if (!navRef.current?.contains(event.target as Node)) {
        closeMenus();
      }
    };

    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, [closeMenus]);

  const toggleMegaMenu = (id: string) => {
    setActiveMenu((current) => (current === id ? null : id));
  };

  const activeMegaItem = NAV_ITEMS.find(
    (item): item is Extract<NavItem, { type: "mega" }> =>
      item.type === "mega" && item.id === activeMenu,
  );

  return (
    <header
      ref={navRef}
      className={`site-header ${scrolled ? "site-header--scrolled" : ""}`}
    >
      <div className="site-header-bar">
        <div className="container-content flex h-full items-center justify-between gap-6">
          <a href="/" className="shrink-0" aria-label="MAPNA Group home">
            <MapnaLogo priority />
          </a>

          <nav className="hidden flex-1 justify-center lg:flex" aria-label="Main navigation">
            <ul className="flex items-center gap-7 xl:gap-9">
              {NAV_ITEMS.map((item) => {
                if (item.type === "link") {
                  return (
                    <li key={item.id}>
                      <a href={item.href} className="site-nav-link">
                        {item.label}
                      </a>
                    </li>
                  );
                }

                const expanded = activeMenu === item.id;

                return (
                  <li
                    key={item.id}
                    className="relative"
                    onMouseEnter={() => setActiveMenu(item.id)}
                  >
                    <button
                      type="button"
                      id={`nav-trigger-${item.id}`}
                      className={`site-nav-link site-nav-trigger ${expanded ? "site-nav-link--active" : ""
                        }`}
                      aria-expanded={expanded}
                      aria-controls={`mega-menu-${item.id}`}
                      onClick={() => toggleMegaMenu(item.id)}
                    >
                      {item.label}
                      <NavChevron expanded={expanded} />
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex shrink-0 items-center gap-2 sm:gap-3 md:gap-4">
            <div className="hidden lg:flex">
              <LocaleToggle locale={locale} onLocaleChange={setLocale} />
            </div>

            <button
              type="button"
              className="site-nav-search hidden sm:flex"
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
              className="site-nav-menu-toggle lg:hidden"
              aria-label="Open menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              onClick={() => setMenuOpen(true)}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {activeMegaItem && (
        <MegaMenuPanel
          columns={activeMegaItem.columns}
          menuId={`mega-menu-${activeMegaItem.id}`}
          labelledBy={`nav-trigger-${activeMegaItem.id}`}
        />
      )}

      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          className="mobile-nav-drawer lg:hidden"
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

          <nav className="mobile-nav-content" aria-label="Main navigation">
            {NAV_ITEMS.map((item) => (
              <MobileAccordionItem
                key={item.id}
                item={item}
                open={mobileExpanded === item.id}
                onToggle={() =>
                  setMobileExpanded((current) =>
                    current === item.id ? null : item.id,
                  )
                }
                onNavigate={() => {
                  setMenuOpen(false);
                  setMobileExpanded(null);
                }}
              />
            ))}
          </nav>

          <div className="mt-8">
            <LocaleToggle locale={locale} onLocaleChange={setLocale} size="md" />
          </div>
        </div>
      )}
    </header>
  );
}
