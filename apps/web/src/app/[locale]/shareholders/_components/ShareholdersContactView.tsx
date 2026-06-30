import Link from "next/link";

import { CONTACT_PAGE } from "@/lib/content/shareholders";

import { ShareholdersSidebar } from "./ShareholdersSidebar";
import { ShareholdersSubpageHero } from "./ShareholdersSubpageHero";

export function ShareholdersContactView() {
  return (
    <>
      <ShareholdersSubpageHero title={CONTACT_PAGE.title} description={CONTACT_PAGE.description} />

      <section className="sh-sub-content surface-light py-section">
        <div className="container-content sh-sub-layout">
          <ShareholdersSidebar currentPath={CONTACT_PAGE.path} />

          <div className="sh-sub-main">
            <p className="sh-sub-intro">{CONTACT_PAGE.intro}</p>

            <ul className="sh-contact-cards">
              {CONTACT_PAGE.channels.map((channel) => (
                <li key={channel.label} className="sh-contact-card">
                  <span className="sh-contact-card-label">{channel.label}</span>
                  {"href" in channel ? (
                    <a href={channel.href} className="sh-contact-card-value">
                      {channel.value}
                    </a>
                  ) : (
                    <span className="sh-contact-card-value">{channel.value}</span>
                  )}
                </li>
              ))}
            </ul>

            <p className="sh-sub-back">
              <Link href="/shareholders" className="text-accent hover:underline">
                ← Back to shareholders overview
              </Link>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
