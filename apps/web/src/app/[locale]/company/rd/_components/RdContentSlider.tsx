"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

import { RdSlideBody } from "./RdSlideBody";
import {
  RD_GOTO_SLIDE_EVENT,
  RD_SLIDES,
  rdSlideState,
} from "@/lib/content/company/rd";

const SLIDE_COUNT = RD_SLIDES.length;
const TRANSITION_MS = 820;
const WHEEL_THRESHOLD = 48;
const SCROLL_EDGE_TOLERANCE = 2;

function getSlideCopyPanel(target: EventTarget | null): HTMLElement | null {
  if (!(target instanceof Element)) return null;
  return target.closest(".rd-slide-copy");
}

function canScrollSlideCopy(panel: HTMLElement, deltaY: number): boolean {
  const { scrollTop, scrollHeight, clientHeight } = panel;
  if (scrollHeight <= clientHeight + SCROLL_EDGE_TOLERANCE) return false;

  if (deltaY > 0) {
    return scrollTop + clientHeight < scrollHeight - SCROLL_EDGE_TOLERANCE;
  }

  if (deltaY < 0) {
    return scrollTop > SCROLL_EDGE_TOLERANCE;
  }

  return false;
}

export function RdContentSlider() {
  const sectionRef = useRef<HTMLElement>(null);
  const activeIndexRef = useRef(0);
  const isAnimatingRef = useRef(false);
  const wheelDeltaRef = useRef(0);
  const touchStartYRef = useRef<number | null>(null);
  const touchScrollPanelRef = useRef<HTMLElement | null>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [reduceMotion, setReduceMotion] = useState(false);

  activeIndexRef.current = activeIndex;

  const syncScrollPosition = useCallback((index: number, behavior: ScrollBehavior = "smooth") => {
    const section = sectionRef.current;
    if (!section) return;
    window.scrollTo({ top: section.offsetTop + index * window.innerHeight, behavior });
  }, []);

  const goToIndex = useCallback(
    (nextIndex: number, behavior: ScrollBehavior = "smooth") => {
      if (
        nextIndex < 0 ||
        nextIndex >= SLIDE_COUNT ||
        nextIndex === activeIndexRef.current ||
        isAnimatingRef.current
      ) {
        return false;
      }

      isAnimatingRef.current = true;
      setActiveIndex(nextIndex);
      syncScrollPosition(nextIndex, behavior);

      window.setTimeout(() => {
        isAnimatingRef.current = false;
      }, TRANSITION_MS);

      return true;
    },
    [syncScrollPosition],
  );

  const isSectionPinned = useCallback(() => {
    const section = sectionRef.current;
    if (!section) return false;

    const rect = section.getBoundingClientRect();
    return rect.top <= 1 && rect.bottom >= window.innerHeight - 1;
  }, []);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setReduceMotion(media.matches);
    syncMotion();
    media.addEventListener("change", syncMotion);
    return () => media.removeEventListener("change", syncMotion);
  }, []);

  useEffect(() => {
    const onGotoSlide = (event: Event) => {
      const detail = (event as CustomEvent<{ index: number }>).detail;
      if (typeof detail?.index !== "number") return;
      goToIndex(detail.index);
    };

    window.addEventListener(RD_GOTO_SLIDE_EVENT, onGotoSlide);
    return () => window.removeEventListener(RD_GOTO_SLIDE_EVENT, onGotoSlide);
  }, [goToIndex]);

  useEffect(() => {
    if (reduceMotion) return;

    const onWheel = (event: WheelEvent) => {
      if (!isSectionPinned()) {
        wheelDeltaRef.current = 0;
        return;
      }

      const slideCopy = getSlideCopyPanel(event.target);
      if (slideCopy && canScrollSlideCopy(slideCopy, event.deltaY)) {
        wheelDeltaRef.current = 0;
        return;
      }

      const index = activeIndexRef.current;
      const goingUp = event.deltaY < 0;
      const goingDown = event.deltaY > 0;

      if ((index === 0 && goingUp) || (index === SLIDE_COUNT - 1 && goingDown)) {
        wheelDeltaRef.current = 0;
        return;
      }

      event.preventDefault();

      if (isAnimatingRef.current) return;

      wheelDeltaRef.current += event.deltaY;
      if (Math.abs(wheelDeltaRef.current) < WHEEL_THRESHOLD) return;

      const direction = wheelDeltaRef.current > 0 ? 1 : -1;
      wheelDeltaRef.current = 0;
      goToIndex(index + direction);
    };

    const onTouchStart = (event: TouchEvent) => {
      if (!isSectionPinned()) return;
      touchStartYRef.current = event.touches[0]?.clientY ?? null;
      touchScrollPanelRef.current = getSlideCopyPanel(event.target);
    };

    const onTouchEnd = (event: TouchEvent) => {
      if (!isSectionPinned() || touchStartYRef.current === null || isAnimatingRef.current) return;

      const endY = event.changedTouches[0]?.clientY;
      if (endY === undefined) return;

      const delta = touchStartYRef.current - endY;
      touchStartYRef.current = null;

      if (Math.abs(delta) < 56) return;

      const slideCopy = touchScrollPanelRef.current;
      touchScrollPanelRef.current = null;
      const direction = delta > 0 ? 1 : -1;

      if (slideCopy) {
        const atTop = slideCopy.scrollTop <= SCROLL_EDGE_TOLERANCE;
        const atBottom =
          slideCopy.scrollTop + slideCopy.clientHeight >=
          slideCopy.scrollHeight - SCROLL_EDGE_TOLERANCE;

        if ((direction > 0 && !atBottom) || (direction < 0 && !atTop)) {
          return;
        }
      }

      const index = activeIndexRef.current;

      if ((index === 0 && direction < 0) || (index === SLIDE_COUNT - 1 && direction > 0)) return;

      goToIndex(index + direction);
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (!isSectionPinned()) return;

      const index = activeIndexRef.current;
      if (event.key === "ArrowDown" || event.key === "PageDown") {
        event.preventDefault();
        goToIndex(index + 1);
      } else if (event.key === "ArrowUp" || event.key === "PageUp") {
        event.preventDefault();
        goToIndex(index - 1);
      }
    };

    let scrollEndTimer: number | undefined;
    const onScroll = () => {
      window.clearTimeout(scrollEndTimer);
      scrollEndTimer = window.setTimeout(() => {
        const section = sectionRef.current;
        if (!section || isAnimatingRef.current) return;

        const rect = section.getBoundingClientRect();
        if (rect.top > 0 || rect.bottom < window.innerHeight) return;

        const scrolled = window.scrollY - section.offsetTop;
        const snapped = Math.round(scrolled / window.innerHeight);
        const clamped = Math.max(0, Math.min(SLIDE_COUNT - 1, snapped));

        if (clamped !== activeIndexRef.current) {
          setActiveIndex(clamped);
        }
      }, 120);
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(scrollEndTimer);
    };
  }, [goToIndex, isSectionPinned, reduceMotion]);

  const scroll = useCallback(
    (direction: "prev" | "next") => {
      const nextIndex =
        direction === "next"
          ? Math.min(activeIndex + 1, SLIDE_COUNT - 1)
          : Math.max(activeIndex - 1, 0);
      goToIndex(nextIndex);
    },
    [activeIndex, goToIndex],
  );

  if (reduceMotion) {
    return (
      <section
        className="rd-slider-section rd-slider-section--static bg-bg-dark py-16 md:py-24"
        aria-labelledby="rd-slider-title"
      >
        <div className="container-content">
          <div className="about-section-title mb-12">
            <h2
              id="rd-slider-title"
              className="font-display text-[clamp(1.5rem,3vw,2rem)] font-extrabold uppercase text-white"
            >
              Power generation portfolio
            </h2>
            <span className="about-title-bar" aria-hidden="true" />
          </div>

          <div className="space-y-12">
            {RD_SLIDES.map((slide) => (
              <article
                key={slide.id}
                className="rd-slide-card rd-slide-card--static flex flex-col gap-6 overflow-hidden rounded-card border border-white/12 bg-white/95 shadow-lg"
              >
                <figure className="rd-slide-figure rd-slide-figure--static overflow-hidden">
                  <div className="rd-slide-figure__frame">
                    <Image
                      src={slide.image}
                      alt={slide.location ? `${slide.title}, ${slide.location}` : slide.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1280px) 100vw, 1280px"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-bg-dark/50 via-transparent to-transparent"
                      aria-hidden="true"
                    />
                    <figcaption className="absolute inset-x-0 bottom-0 px-5 pb-4">
                      <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-white/80">
                        {slide.shortCode} · {slide.location}
                      </span>
                    </figcaption>
                  </div>
                </figure>
                <div className="px-6 pb-6 md:px-8 md:pb-8">
                  <h3 className="mb-6 font-display text-[clamp(1.25rem,2.5vw,1.75rem)] font-extrabold uppercase text-bg-dark">
                    {slide.title}
                  </h3>
                  <RdSlideBody slide={slide} />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={sectionRef}
      id="rd-facility-slider"
      className="rd-scroll-section"
      style={{ height: `${SLIDE_COUNT * 100}vh` }}
      aria-labelledby="rd-slider-title"
    >
      <div className="rd-scroll-sticky">
        <div className="rd-slider-bg pointer-events-none absolute inset-0 -z-[1]" aria-hidden="true">
          {RD_SLIDES.map((slide, index) => (
            <div
              key={slide.id}
              className="rd-bg-layer absolute inset-0"
              data-state={rdSlideState(index, activeIndex)}
            >
              <Image
                src={slide.image}
                alt=""
                fill
                className="rd-bg-image object-cover"
                sizes="100vw"
                priority={index === 0}
              />
              <div className="absolute inset-0 bg-bg-dark/72" />
              <div className="rd-slider-bg-accent absolute inset-0 opacity-40" />
            </div>
          ))}
        </div>

        <div className="relative z-10 flex h-full min-h-0 flex-col py-8 md:py-10">
          <div className="container-content mb-5 flex shrink-0 flex-wrap items-end justify-between gap-6 md:mb-6">
            <div>
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.14em] text-white/60">
                Explore our facilities
              </p>
              <div className="about-section-title">
                <h2
                  id="rd-slider-title"
                  className="font-display text-[clamp(1.5rem,3vw,2rem)] font-extrabold uppercase text-white"
                >
                  Power generation portfolio
                </h2>
                <span className="about-title-bar" aria-hidden="true" />
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="hidden text-xs font-bold uppercase tracking-[0.12em] text-white/55 sm:inline">
                {String(activeIndex + 1).padStart(2, "0")} / {String(SLIDE_COUNT).padStart(2, "0")}
              </span>
              <button
                type="button"
                onClick={() => scroll("prev")}
                disabled={activeIndex <= 0}
                aria-label="Previous facility"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-sm transition-colors hover:border-accent hover:bg-accent disabled:cursor-not-allowed disabled:opacity-35"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="h-5 w-5"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
                </svg>
              </button>
              <button
                type="button"
                onClick={() => scroll("next")}
                disabled={activeIndex >= SLIDE_COUNT - 1}
                aria-label="Next facility"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-sm transition-colors hover:border-accent hover:bg-accent disabled:cursor-not-allowed disabled:opacity-35"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="h-5 w-5"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>
            </div>
          </div>

          <div className="container-content relative min-h-0 flex-1">
            {RD_SLIDES.map((slide, index) => (
              <article
                key={slide.id}
                className="rd-slide-layer absolute inset-0"
                data-state={rdSlideState(index, activeIndex)}
                aria-labelledby={`rd-slide-title-${slide.id}`}
                aria-hidden={index !== activeIndex}
              >
                <div className="rd-slide-card flex h-full min-h-0 flex-col gap-4 md:gap-5">
                  <figure className="rd-slide-figure shrink-0 overflow-hidden rounded-card border border-white/15 shadow-lg">
                    <div className="rd-slide-figure__frame">
                      <Image
                        src={slide.image}
                        alt={slide.location ? `${slide.title}, ${slide.location}` : slide.title}
                        fill
                        className="rd-slide-figure-image object-cover"
                        sizes="(max-width: 1280px) 100vw, 1280px"
                        priority={index === 0}
                      />
                      <div
                        className="absolute inset-0 bg-gradient-to-t from-bg-dark/55 via-bg-dark/10 to-transparent"
                        aria-hidden="true"
                      />
                      <figcaption className="rd-slide-figure-caption absolute inset-x-0 bottom-0 px-5 pb-4 md:px-6 md:pb-5">
                        <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-white/80">
                          {slide.shortCode} · Fig. {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="mt-1 block font-display text-sm font-bold uppercase text-white md:text-base">
                          {slide.title}
                        </span>
                        {slide.location && (
                          <span className="mt-1 block text-[11px] uppercase tracking-[0.1em] text-white/70">
                            {slide.location}
                          </span>
                        )}
                      </figcaption>
                    </div>
                  </figure>

                  <div className="rd-slide-copy scrollbar-mapna flex min-h-0 flex-1 flex-col overflow-y-auto rounded-card border border-white/12 bg-white/95 p-5 shadow-lg backdrop-blur-md md:p-6 lg:p-7">
                    <h3
                      id={`rd-slide-title-${slide.id}`}
                      className="rd-slide-heading mb-4 shrink-0 font-display text-[clamp(1.15rem,2.2vw,1.6rem)] font-extrabold uppercase text-bg-dark md:mb-5"
                    >
                      {slide.title}
                    </h3>
                    <div className="rd-slide-body">
                      <RdSlideBody slide={slide} />
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="container-content mt-6 shrink-0">
            <div className="rd-slider-dots flex flex-wrap justify-center gap-2" role="tablist">
              {RD_SLIDES.map((slide, index) => (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={index === activeIndex}
                  aria-label={`Go to ${slide.title}`}
                  title={slide.title}
                  onClick={() => goToIndex(index)}
                  className={`rd-slider-dot min-w-[2rem] rounded-full px-2 py-1 text-[10px] font-bold uppercase tracking-[0.1em] transition-all duration-500 ${
                    index === activeIndex
                      ? "bg-accent text-white"
                      : "bg-white/15 text-white/55 hover:bg-white/30 hover:text-white/85"
                  }`}
                >
                  {slide.shortCode}
                </button>
              ))}
            </div>

            <p className="mt-4 text-center text-[11px] font-bold uppercase tracking-[0.14em] text-white/45">
              Scroll once per facility
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
