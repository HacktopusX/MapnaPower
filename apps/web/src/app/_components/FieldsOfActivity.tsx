import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { ScrollReveal } from "@mapna/ui";

const DEFAULT_FIELDS = [
  { label: "Power & Water", href: "#power", imageUrl: "https://picsum.photos/seed/turbine/480/640" },
  {
    label: "Oil, Gas & Petrochemicals",
    href: "#oil-gas",
    imageUrl: "https://picsum.photos/seed/pipeline/480/640",
  },
  { label: "Mobility", href: "#mobility", imageUrl: "https://picsum.photos/seed/railway/480/640" },
  {
    label: "Investment",
    href: "#investment",
    imageUrl: "https://picsum.photos/seed/infrastructure/480/640",
  },
];

const DEFAULT_INTRO =
  "MAPNA plays a leading role in various industrial fields by utilizing its unparalleled engineering potential.";

export type FieldsOfActivityProps = {
  title?: string;
  engineering?: string;
  progress?: string;
  intro?: string;
  cards?: { label: string; href: string; imageUrl: string }[];
};

export function FieldsOfActivity({
  title = "Fields of Activity",
  engineering = "Engineering",
  progress = "Progress",
  intro = DEFAULT_INTRO,
  cards = DEFAULT_FIELDS,
}: FieldsOfActivityProps = {}) {
  const fields = cards;
  return (
    <section id="fields" className="section-padding bg-white">
      <div className="container-content">
        <ScrollReveal>
          <header className="mb-10 flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
            <div className="max-w-xl">
              <h2 className="font-display text-3xl font-extrabold uppercase tracking-tight text-text-on-light [dir=rtl]:normal-case [dir=rtl]:tracking-normal md:text-4xl lg:text-5xl">
                {title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-text-on-light md:text-lg">
                {intro}
              </p>
              <div className="mt-5 h-1 w-16 bg-accent" aria-hidden="true" />
            </div>
            <p className="font-display text-end text-xl font-extrabold uppercase tracking-wide [dir=rtl]:normal-case [dir=rtl]:tracking-normal md:text-2xl">
              <span className="text-text-muted">{engineering} </span>
              <span className="text-accent">{progress}</span>
            </p>
          </header>
        </ScrollReveal>

        <div className="grid grid-cols-1 gap-gutter sm:grid-cols-2 lg:grid-cols-4">
          {fields.map((field, index) => (
            <ScrollReveal key={field.label} delay={index * 80}>
              <Link
                href={field.href}
                className="field-card group relative block aspect-[3/4] overflow-hidden rounded-card sm:aspect-[4/5]"
              >
                {/* TODO: replace with real asset */}
                <Image
                  src={field.imageUrl}
                  alt={field.label}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent"
                  aria-hidden="true"
                />
                <span className="absolute bottom-0 start-0 end-0 px-4 pb-6 text-center text-sm font-extrabold uppercase tracking-wide [dir=rtl]:normal-case [dir=rtl]:tracking-normal text-white md:text-base">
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
