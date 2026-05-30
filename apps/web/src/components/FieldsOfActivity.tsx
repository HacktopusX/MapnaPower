import { ArrowLink, ScrollReveal, SectionHeading } from "@mapna/ui";

const SECTORS = [
  {
    name: "Power",
    description:
      "Delivering reliable electricity generation solutions through advanced turbine and power plant engineering.",
    icon: (
      <svg width="48" height="48" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z" />
      </svg>
    ),
  },
  {
    name: "Oil & Gas",
    description:
      "Comprehensive upstream and downstream services for oil and gas infrastructure development.",
    icon: (
      <svg width="48" height="48" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2c1.1 0 2 .9 2 2 0 .74-.4 1.38-1 1.73v2.27h3c.55 0 1 .45 1 1v2c0 .55-.45 1-1 1h-1v7c0 1.1-.9 2-2 2H9c-1.1 0-2-.9-2-2v-7H6c-.55 0-1-.45-1-1v-2c0-.55.45-1 1-1h3V5.73c-.6-.35-1-.99-1-1.73 0-1.1.9-2 2-2z" />
      </svg>
    ),
  },
  {
    name: "Railway",
    description:
      "Designing and implementing modern railway systems and rolling stock for national transport networks.",
    icon: (
      <svg width="48" height="48" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M4 15.5C4 17.43 5.57 19 7.5 19L6 20.5h1.5l1-1h6l1 1H16l-1.5-1.5c1.93 0 3.5-1.57 3.5-3.5V5c0-3.5-3.58-4-8-4s-8 .5-8 4v10.5zM12 4c3.25 0 6 .75 6 2s-2.75 2-6 2-6-.75-6-2 2.75-2 6-2zM7.5 17A1.5 1.5 0 0 1 6 15.5 1.5 1.5 0 0 1 7.5 14 1.5 1.5 0 0 1 9 15.5 1.5 1.5 0 0 1 7.5 17zm9 0A1.5 1.5 0 0 1 15 15.5 1.5 1.5 0 0 1 16.5 14 1.5 1.5 0 0 1 18 15.5 1.5 1.5 0 0 1 16.5 17z" />
      </svg>
    ),
  },
  {
    name: "Water",
    description:
      "Engineering water treatment plants and desalination facilities for sustainable resource management.",
    icon: (
      <svg width="48" height="48" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2c-5.33 4.55-8 8.48-8 11.8 0 4.98 3.8 8.2 8 8.2s8-3.22 8-8.2c0-3.32-2.67-7.25-8-11.8z" />
      </svg>
    ),
  },
  {
    name: "Health",
    description:
      "Advancing healthcare infrastructure through medical equipment and hospital engineering solutions.",
    icon: (
      <svg width="48" height="48" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-1 11h-4v4h-4v-4H6v-4h4V6h4v4h4v4z" />
      </svg>
    ),
  },
  {
    name: "Investment",
    description:
      "Strategic investment in industrial ventures that drive long-term economic growth and innovation.",
    icon: (
      <svg width="48" height="48" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M16 6l2.29 2.29-4.88 4.88-4-4L2 16.59 3.41 18l6-6 4 4 6.3-6.29L22 12V6h-6z" />
      </svg>
    ),
  },
  {
    name: "Electrification",
    description:
      "Pioneering electric mobility and grid electrification solutions for a sustainable energy future.",
    icon: (
      <svg width="48" height="48" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M7 2v2h1v14c0 2.21 1.79 4 4 4s4-1.79 4-4V4h1V2H7zm4 16c-1.1 0-2-.9-2-2h4c0 1.1-.9 2-2 2z" />
      </svg>
    ),
  },
];

export function FieldsOfActivity() {
  return (
    <section id="fields" className="section-padding bg-bg-light">
      <div className="container-content">
        <ScrollReveal>
          <SectionHeading
            eyebrow="WHAT WE DO"
            title="Fields of Activity"
            subtext="MAPNA plays a leading role in various industrial fields by utilizing its unparalleled engineering potential."
          />
        </ScrollReveal>

        <div className="grid grid-cols-1 gap-gutter sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {SECTORS.map((sector, index) => (
            <ScrollReveal key={sector.name} delay={index * 80}>
              <article className="group flex h-full flex-col rounded-card border border-divider bg-bg-dark p-8 transition-all duration-200 hover:-translate-y-1 hover:border-accent hover:shadow-card">
                <div className="mb-6 text-accent">{sector.icon}</div>
                <h3 className="mb-3 text-xl font-bold text-white">{sector.name}</h3>
                <p className="mb-6 flex-1 text-sm leading-relaxed text-text-muted">
                  {sector.description}
                </p>
                <ArrowLink href="#">Learn More</ArrowLink>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
