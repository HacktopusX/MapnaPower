import type { RdSlide } from "@/lib/content/company/rd";

export function RdSlideBody({ slide }: { slide: RdSlide }) {
  return (
    <>
      {slide.subtitle && (
        <p className="mb-2 text-xs font-bold uppercase tracking-[0.14em] text-accent">
          {slide.subtitle}
        </p>
      )}

      {slide.location && (
        <p className="mb-5 text-[13px] font-semibold uppercase tracking-[0.08em] text-bg-dark/70">
          {slide.location}
        </p>
      )}

      {slide.bullets && slide.bullets.length > 0 && (
        <ul className="mb-6 space-y-3">
          {slide.bullets.map((bullet) => (
            <li
              key={bullet.slice(0, 48)}
              className="flex gap-3 text-[15px] leading-[1.75] text-text-muted"
            >
              <span
                className="mt-[0.55rem] h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                aria-hidden="true"
              />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>
      )}

      <div className="space-y-4">
        {slide.paragraphs.map((paragraph) => (
          <p key={paragraph.slice(0, 48)} className="text-[15px] leading-[1.85] text-text-muted">
            {paragraph}
          </p>
        ))}
      </div>

      {slide.specs.length > 0 && (
        <div className="mt-8 overflow-hidden rounded-card border border-bg-dark/10 bg-white/90">
          <p className="border-b border-bg-dark/8 px-5 py-3 text-[11px] font-bold uppercase tracking-[0.1em] text-bg-dark">
            Facility specifications
          </p>
          <table className="rd-tech-table w-full text-start text-sm">
            <tbody>
              {slide.specs.map((spec) => (
                <tr key={spec.label}>
                  <th
                    scope="row"
                    className="w-[42%] px-5 py-3.5 text-[11px] font-bold uppercase tracking-[0.08em] text-text-muted"
                  >
                    {spec.label}
                  </th>
                  <td className="px-5 py-3.5 font-medium text-bg-dark">{spec.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
