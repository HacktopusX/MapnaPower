type ShareholdersSubpageHeroProps = {
  eyebrow?: string;
  title: string;
  description: string;
};

export function ShareholdersSubpageHero({
  eyebrow = "Investor Relations",
  title,
  description,
}: ShareholdersSubpageHeroProps) {
  return (
    <section className="sh-sub-hero bg-bg-dark" aria-labelledby="sh-sub-hero-title">
      <div className="container-content sh-sub-hero-inner">
        <p className="sh-section-eyebrow-light">{eyebrow}</p>
        <h1
          id="sh-sub-hero-title"
          className="font-display text-[clamp(2rem,5vw,3.25rem)] font-extrabold uppercase text-white"
        >
          {title}
        </h1>
        <p className="sh-sub-hero-desc">{description}</p>
      </div>
    </section>
  );
}
