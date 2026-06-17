import Image from "next/image";

import { AWARD_GALLERY } from "@/lib/awardsContent";

function awardImageUrl(seed: string) {
  return `https://picsum.photos/seed/${seed}/480/360`;
}

export function AwardsGallerySection() {
  return (
    <section className="bg-bg-light py-16 md:py-24" aria-labelledby="awards-gallery-title">
      <div className="container-content">
        <div className="about-section-title mb-12 md:mb-16">
          <h2
            id="awards-gallery-title"
            className="font-display text-[clamp(1.5rem,3vw,2rem)] font-extrabold uppercase tracking-tight text-bg-dark"
          >
            Award gallery
          </h2>
          <span className="about-title-bar" aria-hidden="true" />
        </div>

        <ul className="awards-gallery-grid">
          {AWARD_GALLERY.map((award, index) => (
            <li key={award.id} className="awards-gallery-item">
              <figure className="awards-gallery-figure">
                <div className="awards-gallery-image-wrap">
                  <Image
                    src={awardImageUrl(award.imageSeed)}
                    alt={award.title}
                    fill
                    className="object-contain p-4"
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  />
                </div>
                <figcaption className="awards-gallery-caption">
                  <span className="awards-gallery-index">Fig. {index + 1}</span>
                  <span className="awards-gallery-title">{award.title}</span>
                  <span className="awards-gallery-subtitle">{award.caption}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
