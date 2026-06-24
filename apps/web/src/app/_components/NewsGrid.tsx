import Image from "next/image";
import { ArrowLink, ScrollReveal, SectionHeading } from "@mapna/ui";

import { picsumUrl } from "@/lib/assets/images";

const ARTICLES = [
  {
    title: "Challenges of EV Adoption in Iran",
    tag: "EV",
    date: "March 12, 2024",
    seed: "engineering",
  },
  {
    title: "NIOC and MAPNA Sign New Oil Field Contracts",
    tag: "Oil & Gas",
    date: "February 28, 2024",
    seed: "pipeline",
  },
  {
    title: "MAPNA WIT Joins the Oil and Gas Sector",
    tag: "Innovation",
    date: "February 15, 2024",
    seed: "infrastructure",
  },
];

export function NewsGrid() {
  return (
    <section id="news" className="section-padding bg-bg-light">
      <div className="container-content">
        <ScrollReveal>
          <SectionHeading eyebrow="STAY INFORMED" title="Latest News" />
        </ScrollReveal>

        <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {ARTICLES.map((article, index) => (
            <ScrollReveal key={article.title} delay={index * 80}>
              <article className="group overflow-hidden rounded-card bg-white shadow-sm transition-shadow duration-200 hover:shadow-lg">
                <div className="relative aspect-video overflow-hidden">
                  {/* TODO: replace with real asset */}
                  <Image
                    src={picsumUrl(article.seed, 480, 270)}
                    alt={`Thumbnail for ${article.title}`}
                    fill
                    className="object-cover transition-transform duration-400 group-hover:scale-[1.04]"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <span className="absolute start-3 top-3 rounded-sm bg-accent px-2.5 py-1 text-[11px] font-semibold uppercase text-white">
                    {article.tag}
                  </span>
                </div>
                <div className="p-5">
                  <time className="text-[13px] text-text-muted">{article.date}</time>
                  <h3 className="mt-2 line-clamp-2 text-[17px] font-semibold text-text-on-light">
                    {article.title}
                  </h3>
                  <div className="mt-3">
                    <ArrowLink href="#">Read More</ArrowLink>
                  </div>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a href="#" className="btn-outline">
            View All News
            <span className="arrow" aria-hidden="true">
              →
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
