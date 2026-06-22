"use client";

import {
  motion,
  useMotionValueEvent,
  useScroll,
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

const SCROLL_END = 220;
const MEGA_MENU_SCROLL_LIMIT = SCROLL_END * 0.82;

function clamp01(value: number) {
  return Math.min(1, Math.max(0, value));
}

/** Smooth acceleration and deceleration — same curve on scroll down and up. */
function easeInOutCubic(t: number) {
  const x = clamp01(t);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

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
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);

  const { scrollY } = useScroll();

  const morph = useTransform(scrollY, [0, SCROLL_END], [0, 1]);
  const easedMorph = useTransform(morph, (t) => easeInOutCubic(t));

  const islandHeight = useTransform(
    easedMorph,
    [0, 1],
    isDesktop ? ["4.5rem", "4rem"] : ["4.5rem", "3rem"],
  );
  const top = useTransform(easedMorph, [0, 1], ["0rem", "1rem"]);
  const width = useTransform(
    easedMorph,
    [0, 1],
    isDesktop ? ["100vw", "min(100% - 2rem, 72rem)"] : ["100vw", "14rem"],
  );
  const borderRadius = useTransform(
    easedMorph,
    [0, 1],
    isDesktop ? ["0rem", "1.25rem"] : ["0rem", "9999px"],
  );
  const paddingX = useTransform(easedMorph, [0, 1], ["0rem", "0.875rem"]);
  const backdropBlur = useTransform(easedMorph, [0, 1], ["20px", "24px"]);
  const shadowOpacity = useTransform(easedMorph, [0, 1], [0.15, 0.35]);
  const boxShadow = useTransform(shadowOpacity, (o: number) =>
    `0 8px 32px rgba(0, 0, 0, ${o}), 0 0 0 1px rgba(255, 255, 255, ${o * 0.25})`,
  );
  const backdropFilter = useTransform(backdropBlur, (b: string) => `blur(${b}) saturate(160%)`);
  const background = useTransform(
    easedMorph,
    [0, 1],
    ["rgba(10, 22, 40, 0.55)", "rgba(10, 22, 40, 0.82)"],
  );
  const spacerHeight = useTransform(
    [islandHeight, top],
    ([height, offsetTop]) => `calc(${height} + ${offsetTop})`,
  );
  const logoScale = useTransform(easedMorph, [0, 1], [1, 0.82]);
  const mapnaLabelOpacity = useTransform(easedMorph, [0.45, 0.9], [0, 1]);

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

  useMotionValueEvent(scrollY, "change", (value) => {
    if (value > MEGA_MENU_SCROLL_LIMIT) {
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
          className="site-header-island pointer-events-auto relative will-change-[width,height,transform,border-radius]"
          style={islandStyle}
        >
          <div className="site-header-bar">
            <div className="container-content flex h-full items-center gap-6">
              <motion.a
                href="/"
                className="shrink-0"
                aria-label="MAPNA Group home"
                style={isDesktop ? undefined : { scale: logoScale }}
              >
                <MapnaLogo priority className={isDesktop ? undefined : "origin-left"} />
              </motion.a>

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

              {!isDesktop && (
                <motion.span
                  className="min-w-0 flex-1 truncate text-center text-[11px] font-semibold tracking-[0.18em] text-white/85 lg:hidden"
                  style={{ opacity: mapnaLabelOpacity }}
                  aria-hidden={true}
                >
                  MAPNA
                </motion.span>
              )}

              <div className="ms-auto flex shrink-0 items-center gap-2 sm:gap-3 md:gap-4">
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

                {!isDesktop && (
                  <button
                    type="button"
                    className="site-nav-menu-toggle flex lg:hidden"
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

          {activeMegaItem && (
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
        style={{ height: spacerHeight }}
        aria-hidden="true"
      />
    </>
  );
}

export function StickyNav() {
  const isDesktop = useMediaQuery("(min-width: 1024px)");

  return <NavIsland key={isDesktop ? "desktop" : "mobile"} isDesktop={isDesktop} />;
}
