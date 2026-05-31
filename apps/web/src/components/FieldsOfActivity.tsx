import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "@mapna/ui";

const FIELDS = [
  {
    label: "Power & Water",
    seed: "turbine",
    href: "#power",
  },
  {
    label: "Oil, Gas & Petrochemicals",
    seed: "pipeline",
    href: "#oil-gas",
  },
  {
    label: "Mobility",
    seed: "railway",
    href: "#mobility",
  },
  {
    label: "Investment",
    seed: "infrastructure",
    href: "#investment",
  },
];

const INTRO =
  "MAPNA plays a leading role in various industrial fields by utilizing its unparalleled engineering potential.";

export function FieldsOfActivity() {
  return (
    <section id="fields" className="section-padding bg-white">
      <div className="container-content">
        <ScrollReveal>
          <header className="mb-10 flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
            <div className="max-w-xl">
              <h2 className="font-display text-3xl font-extrabold uppercase tracking-tight text-text-on-light md:text-4xl lg:text-5xl">
                Fields of Activity
              </h2>
              <p className="mt-4 text-base leading-relaxed text-text-on-light md:text-lg">
                {INTRO}
              </p>
              <div className="mt-5 h-1 w-16 bg-accent" aria-hidden="true" />
            </div>
            <p className="font-display text-end text-xl font-extrabold uppercase tracking-wide md:text-2xl">
              <span className="text-text-muted">Engineering </span>
              <span className="text-accent">Progress</span>
            </p>
          </header>
        </ScrollReveal>

        <div className="grid grid-cols-1 gap-gutter sm:grid-cols-2 lg:grid-cols-4">
          {FIELDS.map((field, index) => (
            <ScrollReveal key={field.label} delay={index * 80}>
              <Link
                href={field.href}
                className="field-card group relative block aspect-[3/4] overflow-hidden rounded-card sm:aspect-[4/5]"
              >
                {/* TODO: replace with real asset */}
                <Image
                  src={`https://picsum.photos/seed/${field.seed}/480/640`}
                  alt={field.label}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent"
                  aria-hidden="true"
                />
                <span className="absolute bottom-0 start-0 end-0 px-4 pb-6 text-center text-sm font-extrabold uppercase tracking-wide text-white md:text-base">
                  {field.label}
                </span>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
