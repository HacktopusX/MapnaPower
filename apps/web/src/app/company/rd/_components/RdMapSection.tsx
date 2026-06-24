"use client";

import { HeroMapPanel } from "@/app/_components/HeroMapPanel";
import {
  RD_FACILITY_PLANTS,
  RD_GOTO_SLIDE_EVENT,
  RD_SLIDES,
} from "@/lib/content/company/rd";

function gotoFacilitySlide(index: number) {
  window.dispatchEvent(
    new CustomEvent(RD_GOTO_SLIDE_EVENT, {
      detail: { index },
    }),
  );

  const slider = document.getElementById("rd-facility-slider");
  if (!slider) return;

  const top = slider.offsetTop + index * window.innerHeight;
  window.scrollTo({ top, behavior: "smooth" });
}

export function RdMapSection() {
  return (
    <section className="rd-map-section bg-bg-light py-section" aria-labelledby="rd-map-title">
      <div className="container-content">
        <div className="about-section-title mb-10 md:mb-12">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.14em] text-text-muted">
            National footprint
          </p>
          <h2
            id="rd-map-title"
            className="font-display text-[clamp(1.5rem,3vw,2rem)] font-extrabold uppercase text-bg-dark"
          >
            Facility locations
          </h2>
          <span className="about-title-bar" aria-hidden="true" />
          <p className="mt-5 max-w-2xl text-[15px] leading-[1.85] text-text-muted">
            Select a plant to open its facility dossier in the portfolio showcase below.
          </p>
        </div>

        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(260px,340px)] lg:items-start">
          <div className="rd-map-panel rounded-card border border-bg-dark/10 bg-bg-dark p-4 shadow-lg md:p-6">
            <HeroMapPanel
              points={RD_FACILITY_PLANTS}
              label="Facility footprint"
              fillId="rd-iran-map-fill"
            />
          </div>

          <div className="rd-facility-index">
            <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.12em] text-text-muted">
              Portfolio index
            </p>
            <ul className="space-y-2">
              {RD_SLIDES.map((slide, index) => (
                <li key={slide.id}>
                  <button
                    type="button"
                    className="rd-facility-index__item"
                    onClick={() => gotoFacilitySlide(index)}
                  >
                    <span className="rd-facility-index__code">{slide.shortCode}</span>
                    <span className="rd-facility-index__copy">
                      <span className="rd-facility-index__name">{slide.title}</span>
                      {slide.location && (
                        <span className="rd-facility-index__location">{slide.location}</span>
                      )}
                    </span>
                    <span className="rd-facility-index__arrow" aria-hidden="true">
                      →
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
