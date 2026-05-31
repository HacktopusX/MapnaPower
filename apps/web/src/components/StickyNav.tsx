"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { MapnaLogo } from "@mapna/ui";
import { MegaMenuPanel } from "@/components/MegaMenuPanel";
import { NAV_ITEMS, type NavItem } from "@/lib/navConfig";
import { useLocale } from "@/providers/LocaleProvider";

function NavChevron({ expanded }: { expanded: boolean }) {
  return (
    <svg
      width="10"
      height="10"
      viewBox="0 0 10 10"
      fill="none"
      aria-hidden="true"
      className={`ms-1.5 shrink-0 transition-transform duration-200 ${
        expanded ? "rotate-180" : ""
      }`}
    >
      <path
        d="M2 3.5L5 6.5L8 3.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function MobileAccordionItem({
  item,
  open,
  onToggle,
  onNavigate,
}: {
  item: NavItem;
  open: boolean;
  onToggle: () => void;
  onNavigate: () => void;
}) {
  if (item.type === "link") {
    return (
      <a
        href={item.href}
        className="mobile-nav-link"
        onClick={onNavigate}
      >
        {item.label}
      </a>
    );
  }

  return (
    <div className="mobile-nav-accordion">
      <button
        type="button"
        className="mobile-nav-trigger"
        aria-expanded={open}
        onClick={onToggle}
      >
        {item.label}
        <NavChevron expanded={open} />
      </button>
      {open && (
        <div className="mobile-nav-submenu">
          {item.columns.map((column, colIndex) =>
            column.sections.map((section) => (
              <div key={`${colIndex}-${section.title}`} className="mb-6 last:mb-0">
                {section.links.length > 0 && (
                  <>
                    <p className="mobile-nav-submenu-heading">{section.title}</p>
                    <ul className="space-y-2">
                      {section.links.map((link) => (
                        <li key={link.href}>
                          <a
                            href={link.href}
                            className="mobile-nav-submenu-link"
                            onClick={onNavigate}
                          >
                            {link.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </>
                )}
                {column.featured && section.links.length === 0 && (
                  <>
                    <p className="mobile-nav-submenu-heading">{section.title}</p>
                    <ul className="space-y-3">
                      {column.featured.map((featured) => (
                        <li key={featured.href}>
                          <a
                            href={featured.href}
                            className="mobile-nav-submenu-link"
                            onClick={onNavigate}
                          >
                            {featured.title}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </div>
            )),
          )}
        </div>
      )}
    </div>
  );
}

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
                      className={`site-nav-link site-nav-trigger ${
                        expanded ? "site-nav-link--active" : ""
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

          <div className="flex items-center gap-3 md:gap-4">
            <div
              className="site-nav-locale hidden items-center rounded-full p-0.5 lg:flex"
              role="group"
              aria-label="Language toggle"
            >
              <button
                type="button"
                onClick={() => setLocale("en")}
                className={`rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase transition-colors ${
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
                className={`rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase transition-colors ${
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
              className="site-nav-search"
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
              className="flex flex-col gap-1.5 p-2 lg:hidden"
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

          <div
            className="site-nav-locale mt-8 flex items-center rounded-full p-0.5"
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
