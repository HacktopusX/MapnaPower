"use client";

import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
  type MotionStyle,
} from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { MapnaLogo } from "@mapna/ui";

import { MegaMenuPanel } from "@/components/MegaMenuPanel";
import { LocaleToggle } from "@/components/nav/LocaleToggle";
import { MobileAccordionItem } from "@/components/nav/MobileAccordionItem";
import { NavChevron } from "@/components/nav/NavChevron";
import { NAV_ITEMS, type NavItem } from "@/lib/navConfig";
import { useLocale } from "@/providers/LocaleProvider";

const SCROLL_START = 0;
const SCROLL_END = 160;

function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const media = window.matchMedia(query);
    const sync = () => setMatches(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, [query]);

  return matches;
}

interface NavIslandProps {
  isDesktop: boolean;
}

function NavIsland({ isDesktop }: NavIslandProps) {
  const { locale, setLocale } = useLocale();
  const [compact, setCompact] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);

  const { scrollY, scrollYProgress } = useScroll();
  const smoothScroll = useSpring(scrollY, { stiffness: 280, damping: 32, mass: 0.6 });

  const mobileCompact = compact && !isDesktop;

  const islandHeight = useTransform(
    smoothScroll,
    [SCROLL_START, SCROLL_END],
    isDesktop ? ["4.5rem", "4rem"] : ["4.5rem", "3rem"],
  );
  const top = useTransform(smoothScroll, [SCROLL_START, SCROLL_END], ["0rem", "1rem"]);
  const width = useTransform(
    smoothScroll,
    [SCROLL_START, SCROLL_END],
    isDesktop ? ["100vw", "min(100% - 2rem, 72rem)"] : ["100vw", "14rem"],
  );
  const borderRadius = useTransform(
    smoothScroll,
    [SCROLL_START, SCROLL_END],
    isDesktop ? ["0rem", "1.25rem"] : ["0rem", "9999px"],
  );
  const paddingX = useTransform(smoothScroll, [SCROLL_START, SCROLL_END], ["0rem", "0.875rem"]);
  const backdropBlur = useTransform(smoothScroll, [SCROLL_START, SCROLL_END], ["20px", "24px"]);
  const shadowOpacity = useTransform(smoothScroll, [SCROLL_START, SCROLL_END], [0.15, 0.35]);
  const boxShadow = useTransform(shadowOpacity, (o: number) =>
    `0 8px 32px rgba(0, 0, 0, ${o}), 0 0 0 1px rgba(255, 255, 255, ${o * 0.25})`,
  );
  const backdropFilter = useTransform(backdropBlur, (b: string) => `blur(${b}) saturate(160%)`);
  const background = useTransform(
    smoothScroll,
    [SCROLL_START, SCROLL_END],
    ["rgba(10, 22, 40, 0.55)", "rgba(10, 22, 40, 0.82)"],
  );
  const progressOpacity = useTransform(smoothScroll, [70, 140], [0, 1]);
  const progressWidth = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  const islandStyle: MotionStyle = {
    width,
    height: islandHeight,
    borderRadius,
    paddingInline: paddingX,
    backdropFilter,
    WebkitBackdropFilter: backdropFilter,
    boxShadow,
    background,
  };

  const closeMenus = useCallback(() => {
    setActiveMenu(null);
  }, []);

  useMotionValueEvent(smoothScroll, "change", (value) => {
    const isCompact = value > 100;
    setCompact(isCompact);
    if (isCompact && !isDesktop) {
      setActiveMenu(null);
    }
  });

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
    <>
      <motion.header
        ref={navRef}
        className="site-header pointer-events-none fixed inset-x-0 z-[1000] flex justify-center"
        style={{ top }}
      >
        <motion.div
          className="site-header-island pointer-events-auto relative"
          style={islandStyle}
        >
          <div className="site-header-bar">
            <div
              className={
                mobileCompact
                  ? "flex h-full items-center gap-3 px-1"
                  : "container-content flex h-full items-center gap-6"
              }
            >
              <a href="/" className="shrink-0" aria-label="MAPNA Group home">
                <MapnaLogo priority className={mobileCompact ? "h-6" : undefined} />
              </a>

              {!mobileCompact && (
                <nav
                  className="hidden min-w-0 flex-1 justify-center lg:flex"
                  aria-label="Main navigation"
                >
                  <ul className="flex items-center gap-7 xl:gap-9">
                    {NAV_ITEMS.map((item) => {
                      if (item.type === "link") {
                        return (
                          <li key={item.id}>
                            <a href={item.href} className="site-nav-link whitespace-nowrap">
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
                            className={`site-nav-link site-nav-trigger whitespace-nowrap ${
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
              )}

              {mobileCompact && (
                <span className="min-w-0 flex-1 truncate text-center text-[11px] font-semibold tracking-[0.18em] text-white/85">
                  MAPNA
                </span>
              )}

              <div className="ms-auto flex shrink-0 items-center gap-2 sm:gap-3 md:gap-4">
                {!mobileCompact && (
                  <div className="hidden lg:flex">
                    <LocaleToggle locale={locale} onLocaleChange={setLocale} />
                  </div>
                )}

                {!mobileCompact && (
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
                )}

                {!isDesktop && (
                  <button
                    type="button"
                    className="site-nav-menu-toggle flex"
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
                )}
              </div>
            </div>
          </div>

          <motion.div
            className="pointer-events-none absolute inset-x-3 bottom-1 h-0.5 overflow-hidden rounded-full bg-white/10"
            style={{ opacity: progressOpacity }}
            aria-hidden="true"
          >
            <motion.div
              className="h-full rounded-full bg-[var(--color-accent)]"
              style={{ width: progressWidth }}
            />
          </motion.div>

          {activeMegaItem && !mobileCompact && (
            <MegaMenuPanel
              columns={activeMegaItem.columns}
              menuId={`mega-menu-${activeMegaItem.id}`}
              labelledBy={`nav-trigger-${activeMegaItem.id}`}
            />
          )}
        </motion.div>

        {menuOpen && (
          <div id="mobile-nav-drawer" className="mobile-nav-drawer pointer-events-auto lg:hidden">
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
      </motion.header>

      <motion.div
        className="site-header-spacer"
        style={{ height: islandHeight }}
        aria-hidden="true"
      />
    </>
  );
}

export function StickyNav() {
  const isDesktop = useMediaQuery("(min-width: 1024px)");

  return <NavIsland key={isDesktop ? "desktop" : "mobile"} isDesktop={isDesktop} />;
}
