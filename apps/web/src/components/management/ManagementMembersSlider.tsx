"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

import { BOARD_MEMBERS, memberImageUrl } from "@/lib/managementContent";

export function ManagementMembersSlider() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);

  const updateScrollState = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;

    const { scrollLeft, scrollWidth, clientWidth } = track;
    setCanScrollPrev(scrollLeft > 4);
    setCanScrollNext(scrollLeft + clientWidth < scrollWidth - 4);
  }, []);

  useEffect(() => {
    updateScrollState();
    window.addEventListener("resize", updateScrollState);
    return () => window.removeEventListener("resize", updateScrollState);
  }, [updateScrollState]);

  const scroll = useCallback((direction: "prev" | "next") => {
    const track = trackRef.current;
    if (!track) return;

    const card = track.querySelector<HTMLElement>(".management-member-card");
    const gap = 24;
    const distance = (card?.offsetWidth ?? 240) + gap;

    track.scrollBy({
      left: direction === "next" ? distance : -distance,
      behavior: "smooth",
    });
  }, []);

  return (
    <section className="bg-bg-light py-16 md:py-24" aria-labelledby="board-members-title">
      <div className="container-content">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6 md:mb-12">
          <div className="about-section-title">
            <h2
              id="board-members-title"
              className="font-display text-[clamp(1.5rem,3vw,2rem)] font-extrabold uppercase tracking-tight text-bg-dark"
            >
              Board Members
            </h2>
            <span className="about-title-bar" aria-hidden="true" />
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => scroll("prev")}
              disabled={!canScrollPrev}
              aria-label="Previous board members"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-bg-dark/15 bg-white text-bg-dark transition-colors hover:border-accent hover:text-accent disabled:cursor-not-allowed disabled:opacity-35"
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
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => scroll("next")}
              disabled={!canScrollNext}
              aria-label="Next board members"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-bg-dark/15 bg-white text-bg-dark transition-colors hover:border-accent hover:text-accent disabled:cursor-not-allowed disabled:opacity-35"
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
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        <div
          ref={trackRef}
          className="management-members-track flex gap-6 overflow-x-auto pb-2"
          role="list"
          onScroll={updateScrollState}
        >
          {BOARD_MEMBERS.map((member, index) => (
            <article
              key={member.id}
              role="listitem"
              className="management-member-card group shrink-0"
              style={{ animationDelay: `${index * 60}ms` }}
            >
              <figure className="overflow-hidden rounded-card bg-white shadow-card">
                <div className="relative aspect-[4/5] overflow-hidden">
                  <Image
                    src={memberImageUrl(member.imageSeed)}
                    alt={member.name}
                    fill
                    className="object-cover transition-transform duration-400 group-hover:scale-[1.03]"
                    sizes="240px"
                  />
                </div>
                <figcaption className="border-t border-bg-dark/8 px-5 py-4">
                  <p className="font-display text-sm font-bold uppercase tracking-tight text-bg-dark">
                    {member.name}
                  </p>
                  <p className="mt-1 text-xs font-medium uppercase tracking-wide text-text-muted">
                    {member.role}
                  </p>
                </figcaption>
              </figure>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
