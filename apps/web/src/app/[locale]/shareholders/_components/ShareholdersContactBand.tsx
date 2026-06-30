import Link from "next/link";

import { SHAREHOLDERS_CONTACT } from "@/lib/content/shareholders";

export function ShareholdersContactBand() {
  return (
    <section
      id="contact"
      className="sh-contact bg-bg-dark py-section"
      aria-labelledby="sh-contact-title"
    >
      <div className="container-content sh-contact-inner">
        <div className="sh-contact-copy">
          <p className="sh-section-eyebrow-light">Get in touch</p>
          <h2
            id="sh-contact-title"
            className="font-display text-[clamp(1.5rem,3.5vw,2.25rem)] font-extrabold uppercase text-white"
          >
            {SHAREHOLDERS_CONTACT.title}
          </h2>
          <p className="sh-contact-body">{SHAREHOLDERS_CONTACT.body}</p>

          <ul className="sh-contact-details">
            <li>
              <span className="sh-contact-detail-label">Email</span>
              <a href={`mailto:${SHAREHOLDERS_CONTACT.email}`} className="sh-contact-link">
                {SHAREHOLDERS_CONTACT.email}
              </a>
            </li>
            <li>
              <span className="sh-contact-detail-label">Phone</span>
              <a href={`tel:${SHAREHOLDERS_CONTACT.phone.replace(/\s/g, "")}`} className="sh-contact-link">
                {SHAREHOLDERS_CONTACT.phone}
              </a>
            </li>
          </ul>
        </div>

        <div className="sh-contact-action">
          <Link href={SHAREHOLDERS_CONTACT.href} className="btn-primary">
            {SHAREHOLDERS_CONTACT.ctaLabel}
            <span className="arrow" aria-hidden="true">
              →
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
