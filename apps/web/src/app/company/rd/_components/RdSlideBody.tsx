import type { RdSlide } from "@/lib/rdContent";

export function RdSlideBody({ slide }: { slide: RdSlide }) {
  return (
    <>
      {slide.subtitle && (
        <p className="mb-4 text-xs font-bold uppercase tracking-[0.14em] text-accent">
          {slide.subtitle}
        </p>
      )}

      <div className="space-y-5">
        {slide.paragraphs.map((paragraph) => (
          <p key={paragraph.slice(0, 48)} className="text-[15px] leading-[1.85] text-text-muted">
            {paragraph}
          </p>
        ))}
      </div>

      {slide.type === "table" && (
        <div className="mt-8 overflow-hidden rounded-card border border-bg-dark/10 bg-white/90">
          <p className="border-b border-bg-dark/8 px-5 py-3 text-[11px] font-bold uppercase tracking-[0.1em] text-bg-dark">
            {slide.tableCaption}
          </p>
          <table className="rd-tech-table w-full text-left text-sm">
            <thead>
              <tr>
                <th scope="col">Competitive position (CP)</th>
                <th scope="col">Competitive impact (CI)</th>
              </tr>
            </thead>
            <tbody>
              {slide.tableRows.map((row) => (
                <tr key={row.position}>
                  <td>{row.position}</td>
                  <td>{row.impact || "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
