import Image from "next/image";

import { STRUCTURE_DIAGRAM } from "@/lib/structureContent";

function structureImageUrl(seed: string) {
  return `https://picsum.photos/seed/${seed}/1400/900`;
}

export function StructureDiagramSection() {
  return (
    <section className="bg-bg-light py-16 md:py-24" aria-labelledby="structure-diagram-title">
      <div className="container-content">
        <figure className="structure-diagram-figure">
          <div className="structure-diagram-image-wrap">
            <Image
              src={structureImageUrl(STRUCTURE_DIAGRAM.imageSeed)}
              alt={STRUCTURE_DIAGRAM.alt}
              fill
              className="object-contain p-6 md:p-10"
              sizes="(max-width: 1280px) 100vw, 1200px"
              priority
            />
          </div>
          <figcaption className="structure-diagram-caption">
            <span className="awards-gallery-title">{STRUCTURE_DIAGRAM.title}</span>
            <span className="awards-gallery-subtitle">{STRUCTURE_DIAGRAM.caption}</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
