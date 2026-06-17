import Image from "next/image";
import { ScrollReveal } from "@mapna/ui";

const DEFAULTS = {
  quote:
    "Our mission is to develop projects that transcend time and geography, improving environmental, social, and economic conditions while paving the way for a sustainable future for generations to come.",
  name: "Mohammad Owliya",
  title: "President, MAPNA Group",
  imageUrl: "https://picsum.photos/seed/portrait/480/600",
};

export type LeadershipQuoteProps = {
  quote?: string;
  name?: string;
  title?: string;
  imageUrl?: string;
};

export function LeadershipQuote({
  quote = DEFAULTS.quote,
  name = DEFAULTS.name,
  title = DEFAULTS.title,
  imageUrl = DEFAULTS.imageUrl,
}: LeadershipQuoteProps = {}) {
  return (
    <section id="about" className="section-padding bg-white">
      <div className="container-content mx-auto max-w-quote">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <ScrollReveal>
            {/* TODO: replace with real asset */}
            <div className="relative aspect-[4/5] w-full max-w-md overflow-hidden rounded shadow-lg">
              <Image
                src={imageUrl}
                alt={`${name}, ${title}`}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 480px"
              />
            </div>
          </ScrollReveal>

          <ScrollReveal delay={80}>
            <div className="relative border-s-4 border-accent ps-8">
              <span
                className="pointer-events-none absolute -start-2 -top-4 font-display text-8xl leading-none text-accent opacity-20"
                aria-hidden="true"
              >
                &ldquo;
              </span>
              <blockquote className="relative text-2xl font-medium leading-relaxed text-text-on-light">
                {quote}
              </blockquote>
              <footer className="mt-8">
                <p className="font-bold text-text-on-light">{name}</p>
                <p className="mt-1 text-sm text-text-muted">{title}</p>
              </footer>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
