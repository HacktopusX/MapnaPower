"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";

import AnimatedContent from "@/components/reactbits/AnimatedContent";
import BlurText from "@/components/reactbits/BlurText";
import GlareHover from "@/components/reactbits/GlareHover";
import { BOARD_MEMBERS, memberImageUrl } from "@/lib/managementContent";

const MEMBER_COUNT = BOARD_MEMBERS.length;
const SLIDE_OFFSET = 56;
const SLIDE_EASE = [0.22, 1, 0.36, 1] as const;
const WHEEL_THRESHOLD = 52;
const TRANSITION_MS = 450;

function slideVariants(reduceMotion: boolean) {
  if (reduceMotion) {
    return {
      enter: { opacity: 1, x: 0 },
      center: { opacity: 1, x: 0 },
      exit: { opacity: 1, x: 0 },
    };
  }

  return {
    enter: (direction: number) => ({
      opacity: 0,
      x: direction * SLIDE_OFFSET,
    }),
    center: {
      opacity: 1,
      x: 0,
    },
    exit: (direction: number) => ({
      opacity: 0,
      x: direction * -SLIDE_OFFSET,
    }),
  };
}

export function ManagementMembersSlider() {
  const sectionRef = useRef<HTMLElement>(null);
  const rosterListRef = useRef<HTMLDivElement>(null);
  const activeIndexRef = useRef(0);
  const isAnimatingRef = useRef(false);
  const wheelDeltaRef = useRef(0);
  const touchStartYRef = useRef<number | null>(null);
  const rosterScrollRef = useRef(false);

  const [activeIndex, setActiveIndex] = useState(0);
  const [slideDirection, setSlideDirection] = useState(1);
  const [reduceMotion, setReduceMotion] = useState(false);

  const activeMember = BOARD_MEMBERS[activeIndex];
  const variants = slideVariants(reduceMotion);
  activeIndexRef.current = activeIndex;

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setReduceMotion(media.matches);
    syncMotion();
    media.addEventListener("change", syncMotion);
    return () => media.removeEventListener("change", syncMotion);
  }, []);

  const goToMember = useCallback((index: number, direction?: number) => {
    const current = activeIndexRef.current;
    if (index === current || index < 0 || index >= MEMBER_COUNT) return false;

    setSlideDirection(direction ?? (index > current ? 1 : -1));
    setActiveIndex(index);
    return true;
  }, []);

  const stepMember = useCallback(
    (direction: -1 | 1) => {
      const current = activeIndexRef.current;
      const next = current + direction;
      if (next < 0 || next >= MEMBER_COUNT) return false;

      setSlideDirection(direction);
      setActiveIndex(next);
      return true;
    },
    [],
  );

  const isSectionInView = useCallback(() => {
    const section = sectionRef.current;
    if (!section) return false;

    const rect = section.getBoundingClientRect();
    const viewHeight = window.innerHeight;
    return rect.top < viewHeight * 0.55 && rect.bottom > viewHeight * 0.35;
  }, []);

  useEffect(() => {
    const list = rosterListRef.current;
    if (!list) return;

    rosterScrollRef.current = true;
    const activeItem = list.querySelector<HTMLElement>('[data-active="true"]');
    activeItem?.scrollIntoView({
      block: "nearest",
      behavior: reduceMotion ? "auto" : "smooth",
    });

    const timer = window.setTimeout(
      () => {
        rosterScrollRef.current = false;
      },
      reduceMotion ? 0 : 420,
    );

    return () => window.clearTimeout(timer);
  }, [activeIndex, reduceMotion]);

  useEffect(() => {
    const list = rosterListRef.current;
    if (!list) return;

    const items = list.querySelectorAll<HTMLElement>(".management-board-roster-item");
    if (!items.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (rosterScrollRef.current) return;

        let bestIndex = -1;
        let bestRatio = 0;

        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const index = Number((entry.target as HTMLElement).dataset.index);
          if (Number.isNaN(index)) continue;
          if (entry.intersectionRatio > bestRatio) {
            bestRatio = entry.intersectionRatio;
            bestIndex = index;
          }
        }

        if (bestIndex >= 0 && bestRatio >= 0.6) {
          goToMember(bestIndex);
        }
      },
      { root: list, threshold: [0.6, 0.85, 1] },
    );

    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, [goToMember]);

  useEffect(() => {
    if (reduceMotion) return;

    const onWheel = (event: WheelEvent) => {
      if (!isSectionInView()) {
        wheelDeltaRef.current = 0;
        return;
      }

      const index = activeIndexRef.current;
      const goingUp = event.deltaY < 0;
      const goingDown = event.deltaY > 0;

      if ((index === 0 && goingUp) || (index === MEMBER_COUNT - 1 && goingDown)) {
        wheelDeltaRef.current = 0;
        return;
      }

      event.preventDefault();

      if (isAnimatingRef.current) return;

      wheelDeltaRef.current += event.deltaY;
      if (Math.abs(wheelDeltaRef.current) < WHEEL_THRESHOLD) return;

      const direction = wheelDeltaRef.current > 0 ? 1 : -1;
      wheelDeltaRef.current = 0;

      rosterScrollRef.current = true;
      const changed = stepMember(direction as -1 | 1);
      if (changed) {
        isAnimatingRef.current = true;
        window.setTimeout(() => {
          isAnimatingRef.current = false;
          rosterScrollRef.current = false;
        }, TRANSITION_MS);
      } else {
        rosterScrollRef.current = false;
      }
    };

    const onTouchStart = (event: TouchEvent) => {
      if (!isSectionInView()) return;
      touchStartYRef.current = event.touches[0]?.clientY ?? null;
    };

    const onTouchMove = (event: TouchEvent) => {
      if (!isSectionInView() || touchStartYRef.current === null || isAnimatingRef.current) return;

      const currentY = event.touches[0]?.clientY;
      if (currentY === undefined) return;

      const delta = touchStartYRef.current - currentY;
      if (Math.abs(delta) < 48) return;

      const index = activeIndexRef.current;
      const goingDown = delta > 0;
      const goingUp = delta < 0;

      if ((index === 0 && goingUp) || (index === MEMBER_COUNT - 1 && goingDown)) {
        return;
      }

      event.preventDefault();
      touchStartYRef.current = currentY;

      rosterScrollRef.current = true;
      const changed = stepMember(goingDown ? 1 : -1);
      if (changed) {
        isAnimatingRef.current = true;
        window.setTimeout(() => {
          isAnimatingRef.current = false;
          rosterScrollRef.current = false;
        }, TRANSITION_MS);
      } else {
        rosterScrollRef.current = false;
      }
    };

    const onTouchEnd = () => {
      touchStartYRef.current = null;
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("touchend", onTouchEnd, { passive: true });

    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
    };
  }, [isSectionInView, reduceMotion, stepMember]);

  const renderDetailText = (
    kind: "name" | "role" | "bio",
    text: string,
    className: string,
    delay: number,
    stepDuration: number,
  ) => {
    if (reduceMotion) return text;

    return (
      <BlurText
        key={`${kind}-${activeMember.id}`}
        text={text}
        startAnimation
        animateBy="words"
        delay={delay}
        stepDuration={stepDuration}
        className={className}
      />
    );
  };

  const mainStage = (
    <div className="management-board-stage">
      <div className="management-board-portrait-shell">
        <GlareHover
          width="100%"
          height="100%"
          background="transparent"
          borderRadius="20px"
          borderColor="transparent"
          glareColor="#ffffff"
          glareOpacity={0.35}
          glareSize={180}
          transitionDuration={700}
          className="management-board-portrait-glare !grid !h-full !w-full !cursor-default !place-items-stretch !border-0"
        >
          <div className="management-board-portrait" aria-hidden="true">
            <AnimatePresence mode="wait" custom={slideDirection}>
              <motion.div
                key={activeMember.id}
                custom={slideDirection}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: reduceMotion ? 0 : 0.45, ease: SLIDE_EASE }}
                className="management-board-portrait-slide absolute inset-0"
              >
                <Image
                  src={memberImageUrl(activeMember.imageSeed)}
                  alt=""
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  priority={activeIndex === 0}
                />
              </motion.div>
            </AnimatePresence>
            <div className="management-board-portrait-frame" />
          </div>
        </GlareHover>
      </div>

      <AnimatePresence mode="wait" custom={slideDirection}>
        <motion.div
          key={activeMember.id}
          custom={slideDirection}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: reduceMotion ? 0 : 0.45, ease: SLIDE_EASE }}
          className="management-board-detail"
          id="board-member-detail"
          role="tabpanel"
          aria-labelledby={`board-tab-${activeMember.id}`}
        >
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.14em] text-accent">Leadership profile</p>

          <div className="management-board-name" role="heading" aria-level={3}>
            {renderDetailText("name", activeMember.name, "m-0 inline-flex flex-wrap", 45, 0.26)}
          </div>

          <div className="management-board-role">
            {renderDetailText("role", activeMember.role, "m-0 inline-flex flex-wrap", 30, 0.2)}
          </div>

          <div className="management-board-rule" aria-hidden="true" />

          <div className="management-board-bio">
            {renderDetailText("bio", activeMember.bio, "m-0 inline-flex flex-wrap", 22, 0.18)}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );

  return (
    <section
      ref={sectionRef}
      className="management-board bg-bg-light py-16 md:py-24"
      aria-labelledby="board-members-title"
    >
      <div className="container-content">
        <div className="mb-10 md:mb-12">
          <div className="about-section-title">
            <h2
              id="board-members-title"
              className="font-display text-[clamp(1.5rem,3vw,2rem)] font-extrabold uppercase tracking-tight text-bg-dark"
            >
              Board Members
            </h2>
            <span className="about-title-bar" aria-hidden="true" />
          </div>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-text-muted">
            Scroll while viewing this section, or browse the list, to explore each board member.
          </p>
        </div>

        <div className="management-board-layout">
          <nav
            className="management-board-roster"
            role="tablist"
            aria-label="Board members"
            aria-orientation="vertical"
          >
            <p className="management-board-roster-label">Board roster</p>

            <div ref={rosterListRef} className="management-board-roster-list">
              {BOARD_MEMBERS.map((member, index) => {
                const isActive = index === activeIndex;

                return (
                  <button
                    key={member.id}
                    type="button"
                    role="tab"
                    id={`board-tab-${member.id}`}
                    data-index={index}
                    aria-selected={isActive}
                    aria-controls="board-member-detail"
                    tabIndex={isActive ? 0 : -1}
                    className="management-board-roster-item"
                    data-active={isActive ? "true" : undefined}
                    onClick={() => goToMember(index)}
                  >
                    <span className="management-board-roster-thumb">
                      <Image
                        src={memberImageUrl(member.imageSeed)}
                        alt=""
                        fill
                        className="object-cover"
                        sizes="64px"
                      />
                    </span>
                    <span className="management-board-roster-copy">
                      <span className="management-board-roster-name">{member.name}</span>
                      <span className="management-board-roster-role">{member.role}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </nav>

          {reduceMotion ? (
            <div className="management-board-main">{mainStage}</div>
          ) : (
            <AnimatedContent className="management-board-main" distance={48} duration={0.75} threshold={0.15}>
              {mainStage}
            </AnimatedContent>
          )}
        </div>
      </div>
    </section>
  );
}
