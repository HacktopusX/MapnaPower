import Link from "next/link";

import { SHAREHOLDERS_QUICK_LINKS } from "@/lib/content/shareholders";

export function ShareholdersQuickNav() {
  return (
    <section className="sh-quick-nav bg-bg-dark py-section" aria-labelledby="sh-quick-nav-title">
      <div className="container-content">
        <p className="sh-section-eyebrow-light">Explore</p>
        <h2
          id="sh-quick-nav-title"
          className="mb-10 font-display text-[clamp(1.5rem,3.5vw,2.25rem)] font-extrabold uppercase text-white"
        >
          Investor resources
        </h2>

        <ul className="sh-quick-nav-grid">
          {SHAREHOLDERS_QUICK_LINKS.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="sh-quick-nav-card group">
                <span className="sh-quick-nav-label">{link.label}</span>
                <span className="sh-quick-nav-desc">{link.description}</span>
                <span className="sh-quick-nav-arrow" aria-hidden="true">
                  →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
