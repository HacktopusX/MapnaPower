import Image from "next/image";
import { ScrollReveal } from "@mapna/ui";

export function LeadershipQuote() {
  return (
    <section id="about" className="section-padding bg-white">
      <div className="container-content mx-auto max-w-quote">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <ScrollReveal>
            {/* TODO: replace with real asset */}
            <div className="relative aspect-[4/5] w-full max-w-md overflow-hidden rounded shadow-lg">
              <Image
                src="https://picsum.photos/seed/portrait/480/600"
                alt="Mohammad Owliya, President of MAPNA Group"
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
                Our mission is to develop projects that transcend time and
                geography, improving environmental, social, and economic
                conditions while paving the way for a sustainable future for
                generations to come.
              </blockquote>
              <footer className="mt-8">
                <p className="font-bold text-text-on-light">Mohammad Owliya</p>
                <p className="mt-1 text-sm text-text-muted">
                  President, MAPNA Group
                </p>
              </footer>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
