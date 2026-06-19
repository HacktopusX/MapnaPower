export function AboutSubsectionTitle({ title }: { title: string }) {
  return (
    <div className="about-subsection-heading">
      <h3 className="text-sm font-bold uppercase tracking-[0.12em] text-accent">{title}</h3>
      <span className="about-subsection-hatch" aria-hidden="true" />
    </div>
  );
}
