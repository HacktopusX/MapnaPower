import Image from "next/image";
import { ScrollReveal } from "@mapna/ui";

const NEWS_ITEMS = [
  {
    title:
      "IRI Railways' CEO Highlights Joint Cooperation with MAPNA Group During Visit to MAPNA Locomotive Factory",
    seed: "railway",
  },
  {
    title: "MAPNA Group Receives FAC for Steam Unit of Khorramabad CCPP",
    seed: "powerplant",
  },
  {
    title:
      "Commissioning of Sanitary and Advanced Treatment Sections of Esfahan Steel Co. Wastewater Treatment Plant",
    seed: "infrastructure",
  },
  {
    title: "Khalil Behbahani Appointed as New CEO of MAPNA Group",
    seed: "engineering",
  },
  {
    title: "MAPNA Group Inaugurates 2-Megawatt EV Charging Station in Eastern Tehran",
    seed: "turbine",
  },
];

export function NewsGlassSlider() {
  return (
    <section
      id="news"
      className="relative w-full overflow-hidden py-16 md:py-24"
      aria-label="Latest news"
    >
      {/* TODO: replace with real asset */}
      <Image
        src="https://picsum.photos/seed/powerplant/1920/900"
        alt=""
        fill
        className="object-cover"
        sizes="100vw"
        priority={false}
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-bg-dark/50 backdrop-blur-md"
        aria-hidden="true"
      />

      <div className="container-content relative z-10">
        <ScrollReveal>
          <div className="glass-panel mx-auto max-w-[1400px] p-6 md:p-10">
            <div
              className="news-track flex gap-5 overflow-x-auto pb-2 md:gap-6"
              role="list"
            >
              {NEWS_ITEMS.map((item, index) => (
                <article
                  key={item.title}
                  role="listitem"
                  className="news-card group shrink-0"
                  style={{ animationDelay: `${index * 80}ms` }}
                >
                  <a href="#" className="block focus-visible:outline-offset-4">
                    <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
                      {/* TODO: replace with real asset */}
                      <Image
                        src={`https://picsum.photos/seed/${item.seed}/400/300`}
                        alt=""
                        fill
                        className="object-cover transition-transform duration-400 group-hover:scale-[1.03]"
                        sizes="280px"
                      />
                    </div>
                    <p className="mt-3 line-clamp-4 text-[11px] font-medium uppercase leading-snug tracking-wide text-text-muted transition-colors group-hover:text-text-on-light md:text-xs">
                      {item.title}
                    </p>
                  </a>
                </article>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
