"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

import { RD_SLIDES, rdImageUrl, type RdSlide } from "@/lib/rdContent";

const SLIDE_COUNT = RD_SLIDES.length;
const TRANSITION_MS = 820;
const WHEEL_THRESHOLD = 48;

function SlideBody({ slide }: { slide: RdSlide }) {
  return (
    <>
      {slide.subtitle && (
        <p className="mb-4 text-xs font-bold uppercase tracking-[0.14em] text-accent">
          {slide.subtitle}
        </p>
      )}

      <div className="space-y-5">
        {slide.paragraphs.map((paragraph) => (
          <p key={paragraph.slice(0, 48)} className="text-[15px] leading-[1.85] text-text-muted">
            {paragraph}
          </p>
        ))}
      </div>

      {slide.type === "table" && (
        <div className="mt-8 overflow-hidden rounded-card border border-bg-dark/10 bg-white/90">
          <p className="border-b border-bg-dark/8 px-5 py-3 text-[11px] font-bold uppercase tracking-[0.1em] text-bg-dark">
            {slide.tableCaption}
          </p>
          <table className="rd-tech-table w-full text-left text-sm">
            <thead>
              <tr>
                <th scope="col">Competitive position (CP)</th>
                <th scope="col">Competitive impact (CI)</th>
              </tr>
            </thead>
            <tbody>
              {slide.tableRows.map((row) => (
                <tr key={row.position}>
                  <td>{row.position}</td>
                  <td>{row.impact || "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}

function slideState(index: number, activeIndex: number): "active" | "before" | "after" {
  if (index === activeIndex) return "active";
  if (index < activeIndex) return "before";
  return "after";
}

export function RdContentSlider() {
  const sectionRef = useRef<HTMLElement>(null);
  const activeIndexRef = useRef(0);
  const isAnimatingRef = useRef(false);
  const wheelDeltaRef = useRef(0);
  const touchStartYRef = useRef<number | null>(null);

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
    if (reduceMotion) return;

    const onWheel = (event: WheelEvent) => {
      if (!isSectionPinned()) {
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
    };

    const onTouchEnd = (event: TouchEvent) => {
      if (!isSectionPinned() || touchStartYRef.current === null || isAnimatingRef.current) return;

      const endY = event.changedTouches[0]?.clientY;
      if (endY === undefined) return;

      const delta = touchStartYRef.current - endY;
      touchStartYRef.current = null;

      if (Math.abs(delta) < 56) return;

      const index = activeIndexRef.current;
      const direction = delta > 0 ? 1 : -1;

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
              className="font-display text-[clamp(1.5rem,3vw,2rem)] font-extrabold uppercase tracking-tight text-white"
            >
              Innovation timeline
            </h2>
            <span className="about-title-bar" aria-hidden="true" />
          </div>

          <div className="space-y-12">
            {RD_SLIDES.map((slide) => (
              <article
                key={slide.id}
                className="rd-slide-card grid gap-8 rounded-card border border-white/12 bg-white/95 p-6 shadow-card md:p-8 lg:grid-cols-[minmax(0,1fr)_minmax(220px,320px)]"
              >
                <div>
                  <h3 className="mb-6 font-display text-[clamp(1.25rem,2.5vw,1.75rem)] font-extrabold uppercase tracking-tight text-bg-dark">
                    {slide.title}
                  </h3>
                  <SlideBody slide={slide} />
                </div>
                <figure className="overflow-hidden rounded-card border border-bg-dark/10">
                  <div className="relative aspect-[4/3]">
                    <Image
                      src={rdImageUrl(slide.imageSeed, 640, 480)}
                      alt=""
                      fill
                      className="object-cover"
                      sizes="320px"
                    />
                  </div>
                </figure>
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
              data-state={slideState(index, activeIndex)}
            >
              <Image
                src={rdImageUrl(slide.imageSeed)}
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

        <div className="relative z-10 flex h-full min-h-0 flex-col py-10 md:py-14">
          <div className="container-content mb-6 flex shrink-0 flex-wrap items-end justify-between gap-6 md:mb-8">
            <div>
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.14em] text-white/60">
                Explore our R&amp;D journey
              </p>
              <div className="about-section-title">
                <h2
                  id="rd-slider-title"
                  className="font-display text-[clamp(1.5rem,3vw,2rem)] font-extrabold uppercase tracking-tight text-white"
                >
                  Innovation timeline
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
                aria-label="Previous R&D section"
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
                aria-label="Next R&D section"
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
                data-state={slideState(index, activeIndex)}
                aria-labelledby={`rd-slide-title-${slide.id}`}
                aria-hidden={index !== activeIndex}
              >
                <div className="rd-slide-card grid h-full gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(200px,280px)] lg:items-stretch lg:gap-8">
                  <div className="rd-slide-copy flex min-h-0 flex-col overflow-y-auto rounded-card border border-white/12 bg-white/95 p-6 shadow-card backdrop-blur-md md:p-8">
                    <h3
                      id={`rd-slide-title-${slide.id}`}
                      className="rd-slide-heading mb-6 shrink-0 font-display text-[clamp(1.25rem,2.5vw,1.75rem)] font-extrabold uppercase tracking-tight text-bg-dark"
                    >
                      {slide.title}
                    </h3>
                    <div className="rd-slide-body">
                      <SlideBody slide={slide} />
                    </div>
                  </div>

                  <figure className="rd-slide-figure hidden shrink-0 overflow-hidden rounded-card border border-white/15 shadow-card lg:block">
                    <div className="relative h-full min-h-[280px]">
                      <Image
                        src={rdImageUrl(slide.imageSeed, 640, 800)}
                        alt=""
                        fill
                        className="rd-slide-figure-image object-cover"
                        sizes="280px"
                      />
                      <div
                        className="absolute inset-0 bg-gradient-to-t from-bg-dark/55 via-bg-dark/10 to-transparent"
                        aria-hidden="true"
                      />
                      <figcaption className="rd-slide-figure-caption absolute inset-x-0 bottom-0 px-5 pb-5">
                        <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-white/80">
                          Fig. {index + 1}
                        </span>
                        <span className="mt-1 block font-display text-sm font-bold uppercase tracking-tight text-white">
                          {slide.title}
                        </span>
                      </figcaption>
                    </div>
                  </figure>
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
                  onClick={() => goToIndex(index)}
                  className={`h-2 rounded-full transition-all duration-500 ${
                    index === activeIndex
                      ? "w-8 bg-accent"
                      : "w-2 bg-white/35 hover:bg-white/60"
                  }`}
                />
              ))}
            </div>

            <p className="mt-4 text-center text-[11px] font-bold uppercase tracking-[0.14em] text-white/45">
              Scroll once for each chapter
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
