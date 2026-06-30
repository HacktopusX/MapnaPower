"use client";

import { useLocale, useTranslations } from "next-intl";
import {
  animate,
  motion,
  useMotionValue,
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
import { useNewsSearch } from "@/components/search/NewsSearchProvider";
import { Link, usePathname, useRouter } from "@/i18n/navigation";
import { DEFAULT_NAV_ITEMS, type NavItem } from "@/lib/navigation/config";
import type { Locale } from "@mapna/config/i18n";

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

function lerpRem(from: number, to: number, t: number) {
  return `${from + (to - from) * clamp01(t)}rem`;
}

function resolveShowChrome(scroll: number, hover: number) {
  if (scroll < 0.85) return 1;
  if (scroll < 1) return clamp01(1 - (scroll - 0.85) / 0.15);
  return clamp01(hover);
}

function isCompactLogoState(scroll: number, hover: number, isDesktop: boolean) {
  if (!isDesktop) return false;
  return scroll >= 0.98 && hover < 0.98;
}

const ISLAND_EASE = [0.16, 1, 0.3, 1] as const;
const ISLAND_HOVER_MS = 0.28;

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
  items: NavItem[];
}

function NavIsland({ isDesktop, items }: NavIslandProps) {
  const locale = useLocale() as Locale;
  const t = useTranslations("nav.chrome");
  const router = useRouter();
  const pathname = usePathname();
  const { openSearch } = useNewsSearch();
  const onLocaleChange = useCallback(
    (next: Locale) => {
      router.replace(pathname, { locale: next });
    },
    [router, pathname],
  );
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);

  const { scrollY } = useScroll();

  const hoverProgress = useMotionValue(0);
  const hoverAnimRef = useRef<ReturnType<typeof animate> | null>(null);

  const morph = useTransform(scrollY, [0, SCROLL_END], [0, 1]);
  const easedMorph = useTransform(morph, (t) => easeInOutCubic(t));

  const islandHeight = useTransform([easedMorph, hoverProgress], ([scroll, hover]: number[]) => {
    const full = 4.5;
    const compact = isDesktop ? 3.125 : 2.875;
    const expanded = isDesktop ? 4 : 3;
    if (scroll < 1) return lerpRem(full, compact, scroll);
    return lerpRem(compact, expanded, hover);
  });

  const top = useTransform(easedMorph, [0, 1], ["0rem", "1rem"]);

  const width = useTransform([easedMorph, hoverProgress], ([scroll, hover]: number[]) => {
    const compactDesktop = 9.75;
    const mobileBar = "calc(100vw - 2rem)";

    if (!isDesktop) {
      if (scroll <= 0) return "100vw";
      if (scroll < 1) return `calc(100vw - ${scroll * 2}rem)`;
      return mobileBar;
    }

    if (scroll < 1) {
      return `clamp(${compactDesktop}rem, calc(100vw * ${1 - scroll}), 100vw)`;
    }

    if (hover <= 0) return `${compactDesktop}rem`;
    if (hover >= 1) return "min(calc(100vw - 2rem), 72rem)";
    return `max(${compactDesktop}rem, calc(${compactDesktop}rem + (min(calc(100vw - 2rem), 72rem) - ${compactDesktop}rem) * ${hover}))`;
  });

  const borderRadius = useTransform([easedMorph, hoverProgress], ([scroll, hover]: number[]) => {
    if (scroll < 1) {
      if (scroll <= 0) return "0rem";
      return `${scroll * 9999}px`;
    }

    if (!isDesktop) return "9999px";

    const radiusPx = 9999 + hover * (20 - 9999);
    return `${radiusPx}px`;
  });

  const paddingX = useTransform([easedMorph, hoverProgress], ([scroll, hover]: number[]) => {
    const compact = 0.75;
    const expanded = 0.875;
    if (scroll < 1) return lerpRem(0, compact, scroll);
    return lerpRem(compact, expanded, hover);
  });

  const backdropBlur = useTransform([easedMorph, hoverProgress], ([scroll, hover]: number[]) => {
    const full = 20;
    const compact = 22;
    const expanded = 24;
    if (scroll < 1) return `${full + (compact - full) * scroll}px`;
    return `${compact + (expanded - compact) * hover}px`;
  });

  const shadowOpacity = useTransform([easedMorph, hoverProgress], ([scroll, hover]: number[]) => {
    const full = 0.15;
    const compact = 0.28;
    const expanded = 0.35;
    if (scroll < 1) return full + (compact - full) * scroll;
    return compact + (expanded - compact) * hover;
  });

  const boxShadow = useTransform(shadowOpacity, (o: number) =>
    `0 8px 32px rgba(0, 0, 0, ${o}), 0 0 0 1px rgba(255, 255, 255, ${o * 0.25})`,
  );
  const backdropFilter = useTransform(backdropBlur, (b: string) => `blur(${b}) saturate(160%)`);

  const background = useTransform([easedMorph, hoverProgress], ([scroll, hover]: number[]) => {
    const full = 0.55;
    const compact = 0.78;
    const expanded = 0.82;
    if (scroll < 1) {
      const alpha = full + (compact - full) * scroll;
      return `rgba(10, 22, 40, ${alpha})`;
    }
    const alpha = compact + (expanded - compact) * hover;
    return `rgba(10, 22, 40, ${alpha})`;
  });

  const spacerHeight = useTransform(
    [islandHeight, top],
    ([height, offsetTop]) => `calc(${height} + ${offsetTop})`,
  );

  const logoHeight = useTransform([easedMorph, hoverProgress], ([scroll, hover]: number[]) => {
    const full = 2.5;
    const compact = isDesktop ? 1.25 : 2;
    if (scroll < 0.98) return `${full}rem`;
    if (scroll < 1) return lerpRem(full, compact, (scroll - 0.98) / 0.02);
    if (!isDesktop) return `${compact}rem`;
    return lerpRem(compact, full, hover);
  });

  const showChrome = useTransform([easedMorph, hoverProgress], ([scroll, hover]: number[]) =>
    resolveShowChrome(scroll, hover),
  );
  const isCompactLogo = useTransform([easedMorph, hoverProgress], ([scroll, hover]: number[]) =>
    isCompactLogoState(scroll, hover, isDesktop),
  );
  const chromeHidden = useTransform([easedMorph, hoverProgress], ([scroll, hover]: number[]) => {
    const show = resolveShowChrome(scroll, hover);
    return show <= 0.08 || isCompactLogoState(scroll, hover, isDesktop);
  });
  const chromePointerEvents = useTransform([easedMorph, hoverProgress], ([scroll, hover]: number[]) => {
    const show = resolveShowChrome(scroll, hover);
    if (isCompactLogoState(scroll, hover, isDesktop)) return "none";
    return show > 0.35 ? "auto" : "none";
  });
  const navFlex = useTransform([easedMorph, hoverProgress], ([scroll, hover]: number[]) => {
    const show = resolveShowChrome(scroll, hover);
    if (isCompactLogoState(scroll, hover, isDesktop)) return "0 0 auto";
    return show > 0.2 ? "1 1 0%" : "0 0 auto";
  });
  const barJustify = useTransform(isCompactLogo, (compact: boolean) => {
    if (!compact) return "flex-start";
    return isDesktop ? "center" : "flex-start";
  });
  const innerPadding = useTransform(isCompactLogo, (compact: boolean) =>
    compact ? "0.625rem" : "1.5rem",
  );
  const innerMaxWidth = useTransform(isCompactLogo, (compact: boolean) =>
    compact ? "100%" : "80rem",
  );
  const chromePosition = useTransform(chromeHidden, (hidden: boolean) =>
    hidden ? "absolute" : "relative",
  );
  const chromeSize = useTransform(chromeHidden, (hidden: boolean) => (hidden ? 0 : "auto"));
  const logoSlotWidth = useTransform(isCompactLogo, (compact: boolean) =>
    compact ? "100%" : "auto",
  );

  const setIslandHover = useCallback(
    (hovered: boolean) => {
      if (!isDesktop) return;
      hoverAnimRef.current?.stop();
      if (!hovered && easedMorph.get() < 0.98) {
        hoverProgress.set(0);
        return;
      }
      hoverAnimRef.current = animate(hoverProgress, hovered ? 1 : 0, {
        duration: ISLAND_HOVER_MS,
        ease: ISLAND_EASE,
      });
    },
    [easedMorph, hoverProgress, isDesktop],
  );

  useMotionValueEvent(easedMorph, "change", (value) => {
    if (value < 0.98) {
      hoverAnimRef.current?.stop();
      hoverProgress.set(0);
    }
  });

  const activeMegaItem = items.find(
    (item): item is Extract<NavItem, { type: "mega" }> =>
      item.type === "mega" && item.id === activeMenu,
  );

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

  const megaMenuOpen = Boolean(activeMegaItem);

  const islandMotionStyle: MotionStyle = megaMenuOpen
    ? {
        width,
        minHeight: islandHeight,
        height: "auto",
        borderRadius,
        paddingInline: paddingX,
        backdropFilter,
        WebkitBackdropFilter: backdropFilter,
        boxShadow,
        background,
        overflow: "hidden",
      }
    : islandStyle;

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

  return (
    <>
      <motion.header
        ref={navRef}
        className="site-header pointer-events-none fixed inset-x-0 z-[1000] flex justify-center"
        style={{ top }}
      >
        <motion.div
          className={`site-header-island pointer-events-auto relative will-change-[width,height,transform,border-radius]${megaMenuOpen ? " site-header-island--menu-open" : ""}`}
          style={islandMotionStyle}
          onMouseEnter={isDesktop ? () => setIslandHover(true) : undefined}
          onMouseLeave={
            isDesktop
              ? () => {
                  setIslandHover(false);
                  closeMenus();
                }
              : undefined
          }
          onFocusCapture={isDesktop ? () => setIslandHover(true) : undefined}
          onBlurCapture={
            isDesktop
              ? (event) => {
                  if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                    setIslandHover(false);
                    closeMenus();
                  }
                }
              : undefined
          }
        >
          <motion.div
            className="site-header-bar"
            style={{ height: megaMenuOpen ? islandHeight : "100%" }}
          >
            <motion.div
              className="mx-auto flex h-full w-full min-w-0 items-center gap-6"
              style={{
                justifyContent: barJustify,
                paddingInline: innerPadding,
                maxWidth: innerMaxWidth,
              }}
            >
              <Link
                href="/"
                className="flex min-w-0 shrink-0 items-center"
                aria-label={t("homeAria")}
              >
                <motion.div
                  className="flex max-w-full items-center justify-center overflow-hidden"
                  style={{ height: logoHeight, width: logoSlotWidth }}
                >
                  <MapnaLogo
                    priority
                    className="!h-full !max-h-full w-auto max-w-full object-contain object-center"
                  />
                </motion.div>
              </Link>

              <motion.nav
                className="hidden min-w-0 justify-center lg:flex"
                aria-label={t("mainNav")}
                style={{
                  opacity: showChrome,
                  pointerEvents: chromePointerEvents,
                  flex: navFlex,
                  position: chromePosition,
                  width: chromeSize,
                  height: chromeSize,
                  overflow: "hidden",
                }}
              >
                <ul className="flex items-center gap-7 xl:gap-9">
                  {items.map((item) => {
                    if (item.type === "link") {
                      return (
                        <li key={item.id}>
                          <Link href={item.href} className="site-nav-link whitespace-nowrap">
                            {item.label}
                          </Link>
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
                        {item.href ? (
                          <div className="site-nav-mega-trigger flex items-center gap-1">
                            <a href={item.href} className="site-nav-link whitespace-nowrap">
                              {item.label}
                            </a>
                            <button
                              type="button"
                              id={`nav-trigger-${item.id}`}
                              className={`site-nav-link site-nav-trigger site-nav-trigger--chevron whitespace-nowrap ${
                                expanded ? "site-nav-link--active" : ""
                              }`}
                              aria-expanded={expanded}
                              aria-controls={`mega-menu-${item.id}`}
                              aria-label={`${item.label} menu`}
                              onClick={() => toggleMegaMenu(item.id)}
                            >
                              <NavChevron expanded={expanded} />
                            </button>
                          </div>
                        ) : (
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
                        )}
                      </li>
                    );
                  })}
                </ul>
              </motion.nav>

              <motion.div
                className="ms-auto hidden shrink-0 items-center gap-2 sm:gap-3 md:gap-4 lg:flex"
                style={{
                  opacity: showChrome,
                  pointerEvents: chromePointerEvents,
                  position: chromePosition,
                  width: chromeSize,
                  height: chromeSize,
                  overflow: "hidden",
                }}
              >
                <LocaleToggle locale={locale} onLocaleChange={onLocaleChange} />

                <button
                  type="button"
                  className="site-nav-search hidden sm:flex"
                  aria-label={t("searchAria")}
                  onClick={openSearch}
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
              </motion.div>

              {!isDesktop && (
                <button
                  type="button"
                  className="site-nav-menu-toggle relative z-10 ms-auto flex shrink-0 lg:hidden"
                  aria-label={menuOpen ? t("menuClose") : t("menuOpen")}
                  aria-expanded={menuOpen}
                  aria-controls="mobile-nav-drawer"
                  onClick={() => setMenuOpen((open) => !open)}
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
            </motion.div>
          </motion.div>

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
              aria-label={t("menuClose")}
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

            <nav className="mobile-nav-content" aria-label={t("mainNav")}>
              {items.map((item) => (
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

            <div className="mt-8 flex flex-col gap-4">
              <button
                type="button"
                className="mobile-nav-search"
                onClick={() => {
                  setMenuOpen(false);
                  openSearch();
                }}
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.35-4.35" />
                </svg>
                {t("searchLabel")}
              </button>
              <LocaleToggle locale={locale} onLocaleChange={onLocaleChange} size="md" />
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

export function StickyNav({ items = DEFAULT_NAV_ITEMS }: { items?: NavItem[] }) {
  const isDesktop = useMediaQuery("(min-width: 1024px)");

  return <NavIsland isDesktop={isDesktop} items={items} />;
}
